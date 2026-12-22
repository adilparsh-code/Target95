import test from "node:test";
import assert from "node:assert/strict";
import { createBlogGenerateHandler } from "../src/app/lib/blog-generate-handler.mjs";

const request = (body = {}, { validJson = true } = {}) => new Request("https://target95.invalid/api/blog/generate", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: validJson ? JSON.stringify(body) : "{",
});

function setup(overrides = {}) {
  const calls = { claims: [], pipeline: [] };
  const handler = createBlogGenerateHandler({
    isAuthorized: () => true,
    claimTopicForGeneration: async (input) => {
      calls.claims.push(input);
      return { id: input.topicId, title: "Java loops", category: "school-coding" };
    },
    runPipelineForTopic: async (topic) => {
      calls.pipeline.push(topic);
      return { ok: true, articleId: "article-123", status: "review" };
    },
    ...overrides,
  });
  return { handler, calls };
}

test("rejects unauthorized cron requests before parsing or claiming", async () => {
  const { handler, calls } = setup({ isAuthorized: () => false });
  const response = await handler(request({ topicId: "topic-1" }));
  assert.equal(response.status, 401);
  assert.deepEqual(calls.claims, []);
});

test("rejects malformed JSON and missing or oversized topic IDs", async () => {
  const { handler, calls } = setup();
  assert.equal((await handler(request({}, { validJson: false }))).status, 400);
  assert.equal((await handler(request({}))).status, 400);
  assert.equal((await handler(request({ topicId: "x".repeat(129) }))).status, 400);
  assert.deepEqual(calls.claims, []);
});

test("atomically claims the requested topic and returns a human-review draft", async () => {
  const { handler, calls } = setup();
  const response = await handler(request({ topicId: "topic-1", title: "untrusted client title" }));
  const payload = await response.json();
  assert.equal(response.status, 200);
  assert.deepEqual(calls.claims, [{ topicId: "topic-1" }]);
  assert.equal(calls.pipeline.length, 1);
  assert.equal(calls.pipeline[0].id, "topic-1");
  assert.deepEqual(payload, {
    ok: true,
    articleId: "article-123",
    status: "review",
    needsHumanReview: true,
    message: "Draft generated. Human editorial review is required before publication.",
  });
});

test("maps a missing topic to 404 and an already-claimed topic to 409", async () => {
  const missing = setup({ claimTopicForGeneration: async () => { throw new Error("Topic not found"); } });
  assert.equal((await missing.handler(request({ topicId: "missing" }))).status, 404);

  const claimed = setup({ claimTopicForGeneration: async () => { throw new Error('Topic is already "generating"'); } });
  assert.equal((await claimed.handler(request({ topicId: "busy" }))).status, 409);
});

test("does not expose provider errors when the pipeline fails", async () => {
  const { handler } = setup({
    runPipelineForTopic: async () => ({ ok: false, stage: "generate", error: "secret provider response" }),
  });
  const response = await handler(request({ topicId: "topic-1" }));
  const payload = await response.json();
  assert.equal(response.status, 502);
  assert.equal(payload.stage, "generate");
  assert.doesNotMatch(JSON.stringify(payload), /secret provider response/);
});
