import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../public/sw.js", import.meta.url), "utf8");

test("service worker does not cache or replay API responses", () => {
  assert.match(source, /if \(pathname\.startsWith\('\/api\/'\)\)/);
  assert.match(source, /event\.respondWith\(fetch\(event\.request\)\)/);
  assert.match(source, /url\.pathname\.startsWith\("\/api\/"\)/);
});
