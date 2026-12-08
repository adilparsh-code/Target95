import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("lowercase Java route trees are removed to avoid case-only App Router collisions", () => {
  const proxy = read("src/proxy.js");
  assert.match(proxy, /pathname !== "\/java" && !pathname\.startsWith\("\/java\/"\)/);
  assert.match(read("next.config.mjs"), /skipMiddlewareUrlNormalize: true/);
  assert.match(proxy, /url\.pathname = `\/Java\${pathname\.slice\("\/java"\.length\)}`/);
  assert.match(proxy, /NextResponse\.redirect\(url, 308\)/);
  assert.doesNotMatch(proxy, /\bpermanentRedirect\s*\(/);
});

test("legacy Java aliases redirect only when the first segment is exactly lowercase java", () => {
  const proxy = read("src/proxy.js");
  assert.match(proxy, /pathname !== "\/java" && !pathname\.startsWith\("\/java\/"\)/);
  // The path matcher intentionally does not lower-case arbitrary URLs.
  assert.doesNotMatch(proxy, /pathname\.toLowerCase\(\)/);
});

test("legacy Java redirects preserve chapter, question path and query string", () => {
  const proxy = read("src/proxy.js");
  assert.match(proxy, /request\.nextUrl\.clone\(\)/);
  assert.match(proxy, /url\.pathname = `\/Java\${pathname\.slice\("\/java"\.length\)}`/);
  assert.doesNotMatch(proxy, /url\.search = ""/);
  assert.doesNotMatch(proxy, /url\.searchParams\.delete/);
});

test("canonical uppercase Java route sources remain real page implementations", () => {
  const chapter = read("src/app/Java/[chapter]/page.jsx");
  const question = read("src/app/Java/[chapter]/question/[id]/page.jsx");
  const index = read("src/app/Java/page.jsx");
  assert.match(chapter, /export default async function ChapterPage/);
  assert.match(question, /export default async function QuestionPage/);
  assert.match(index, /export default async function JavaPage/);
});

test("proxy handles legacy alias before protected paths and canonical metadata", () => {
  const proxy = read("src/proxy.js");
  assert.ok(proxy.indexOf("redirectLegacyJavaPath(request, pathname)") < proxy.indexOf("const session"));
  assert.ok(proxy.indexOf("redirectLegacyJavaPath(request, pathname)") < proxy.indexOf("response.headers.set(\"Link\""));
});
