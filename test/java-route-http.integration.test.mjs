import { test } from "node:test";
import assert from "node:assert/strict";

const baseUrl = process.env.TARGET95_PREVIEW_URL;
const describe = (name, fn) => test(name, { skip: !baseUrl }, fn);

async function request(path) {
  const response = await fetch(new URL(path, baseUrl), {
    redirect: "manual",
    headers: { "user-agent": "Target95-Route-Regression/1.0" },
  });
  return response;
}

describe("Java route HTTP regression", async (t) => {
  await t.test("canonical uppercase chapter serves 200 without redirect", async () => {
    const response = await request("/Java/arrays");
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("location"), null);
    const html = await response.text();
    assert.match(html, /Arrays \| Target95\+/);
  });

  await t.test("lowercase chapter permanently redirects to uppercase", async () => {
    const response = await request("/java/arrays");
    assert.equal(response.status, 308);
    assert.equal(new URL(response.headers.get("location"), baseUrl).pathname, "/Java/arrays");
  });

  await t.test("redirect preserves query string", async () => {
    const response = await request("/java/arrays?class=IX&src=qa");
    assert.equal(response.status, 308);
    const location = new URL(response.headers.get("location"), baseUrl);
    assert.equal(location.pathname + location.search, "/Java/arrays?class=IX&src=qa");
  });

  await t.test("lowercase nested question deep link redirects preserving suffix and query", async () => {
    const response = await request("/java/arrays/question/CH07-Q-001?from=chapter");
    assert.equal(response.status, 308);
    const location = new URL(response.headers.get("location"), baseUrl);
    assert.equal(location.pathname + location.search, "/Java/arrays/question/CH07-Q-001?from=chapter");
  });

  await t.test("uppercase deep link is not redirected", async () => {
    const response = await request("/Java/arrays/question/CH07-Q-001");
    assert.notEqual(response.status, 308);
  });

  await t.test("following legacy redirect reaches canonical page without a loop", async () => {
    let current = "/java/arrays?mode=follow";
    const seen = new Set();
    let response;
    for (let hop = 0; hop < 5; hop += 1) {
      assert.ok(!seen.has(current), `redirect loop detected at ${current}`);
      seen.add(current);
      response = await request(current);
      if (![301, 302, 303, 307, 308].includes(response.status)) break;
      const location = response.headers.get("location");
      assert.ok(location, "redirect response must include Location");
      current = new URL(location, baseUrl).pathname + new URL(location, baseUrl).search;
    }
    assert.ok(response, "request must complete");
    assert.equal(response.status, 200);
    assert.equal(current, "/Java/arrays?mode=follow");
    assert.ok(seen.size <= 5);
  });
});
