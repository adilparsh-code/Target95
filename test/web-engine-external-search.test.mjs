import test from "node:test";
import assert from "node:assert/strict";
import { createExternalSearchAdapter, EXTERNAL_SEARCH_LIMITS } from "../src/lib/web-engine/externalSearch.mjs";

function response(payload, { status = 200, contentType = "application/json" } = {}) {
  return new Response(JSON.stringify(payload), { status, headers: { "content-type": contentType } });
}

test("provider request sends only query and bounded result count with server-only bearer key", async () => {
  let captured;
  const search = createExternalSearchAdapter({
    endpoint: "https://search.example.test/v1/search",
    apiKey: "test-secret",
    provider: "test-provider",
    fetchImpl: async (url, options) => {
      captured = { url, options, body: JSON.parse(options.body) };
      return response({ results: [{ title: "Java", url: "https://example.org/java", snippet: "Guide", score: 0.8 }] });
    },
    now: () => new Date("2026-11-30T00:00:00.000Z"),
  });
  const result = await search("  Java   basics ");
  assert.deepEqual(captured.body, { query: "Java basics", limit: EXTERNAL_SEARCH_LIMITS.resultCount });
  assert.equal(captured.options.headers.Authorization, "Bearer test-secret");
  assert.equal(captured.options.redirect, "error");
  assert.equal(captured.options.cache, "no-store");
  assert.deepEqual(result.results[0].citation, {
    label: "example.org",
    url: "https://example.org/java",
    retrievedAt: "2026-11-30T00:00:00.000Z",
  });
  assert.equal(JSON.stringify(result).includes("test-secret"), false);
});

test("rejects non-HTTPS or credential-bearing provider endpoints", () => {
  assert.throws(() => createExternalSearchAdapter({ endpoint: "http://search.example.test", apiKey: "x" }), /HTTPS/);
  assert.throws(() => createExternalSearchAdapter({ endpoint: "https://user:pass@example.test", apiKey: "x" }), /HTTPS/);
});

test("returns provider_unconfigured without making a network request", async () => {
  let calls = 0;
  const search = createExternalSearchAdapter({
    endpoint: "https://search.example.test",
    apiKey: "",
    fetchImpl: async () => { calls += 1; return response({ results: [] }); },
  });
  assert.deepEqual(await search("Java"), { ok: false, status: "provider_unconfigured", results: [] });
  assert.equal(calls, 0);
});

test("validates and normalises provider result URLs, snippets, domains and limits", async () => {
  const rows = Array.from({ length: 20 }, (_, index) => ({
    title: ` Result ${index} `,
    url: index === 0 ? "javascript:alert(1)" : `https://example.org/${index}`,
    snippet: "safe  snippet",
    domain: "attacker.example",
  }));
  const search = createExternalSearchAdapter({
    endpoint: "https://search.example.test",
    apiKey: "x",
    fetchImpl: async () => response({ results: rows }),
  });
  const result = await search("topic");
  assert.equal(result.ok, true);
  assert.equal(result.results.length, EXTERNAL_SEARCH_LIMITS.resultCount);
  assert.equal(result.results[0].domain, "example.org");
  assert.equal(result.results.some((item) => item.url.startsWith("javascript:")), false);
  assert.equal(result.results[0].snippet, "safe snippet");
});

test("handles upstream failure and invalid content types without leaking provider details", async () => {
  const failed = createExternalSearchAdapter({
    endpoint: "https://search.example.test", apiKey: "x",
    fetchImpl: async () => new Response("private vendor error", { status: 502 }),
  });
  assert.deepEqual(await failed("topic"), { ok: false, status: "provider_unavailable", results: [] });

  const invalid = createExternalSearchAdapter({
    endpoint: "https://search.example.test", apiKey: "x",
    fetchImpl: async () => response({}, { contentType: "text/html" }),
  });
  assert.deepEqual(await invalid("topic"), { ok: false, status: "provider_unavailable", results: [] });
});

test("fails closed on oversized and malformed upstream payloads", async () => {
  const huge = createExternalSearchAdapter({
    endpoint: "https://search.example.test", apiKey: "x", maxResponseBytes: 20,
    fetchImpl: async () => response({ results: [{ title: "a".repeat(100), url: "https://example.org" }] }),
  });
  assert.equal((await huge("topic")).status, "provider_unavailable");
  const malformed = createExternalSearchAdapter({
    endpoint: "https://search.example.test", apiKey: "x",
    fetchImpl: async () => new Response("{", { headers: { "content-type": "application/json" } }),
  });
  assert.equal((await malformed("topic")).status, "provider_unavailable");
});

test("enforces query bound and aborts slow provider requests", async () => {
  const invalid = createExternalSearchAdapter({
    endpoint: "https://search.example.test", apiKey: "x",
    fetchImpl: async () => { throw new Error("must not run"); },
  });
  assert.equal((await invalid("x".repeat(241))).status, "invalid_query");

  const slow = createExternalSearchAdapter({
    endpoint: "https://search.example.test", apiKey: "x", timeoutMs: 5,
    fetchImpl: (_url, options) => new Promise((_resolve, reject) => {
      options.signal.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")), { once: true });
    }),
  });
  assert.equal((await slow("topic")).status, "provider_timeout");
});
