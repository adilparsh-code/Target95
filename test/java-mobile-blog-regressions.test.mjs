import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Java page title bypasses root template to avoid duplicate brand suffix", async () => {
  const source = await read("../src/app/Java/page.jsx");
  assert.match(source, /title:\s*\{\s*absolute:\s*"Java Practice \| Target95\+"\s*\}/);
});

test("Java progress calculations guard empty totals and non-finite study-time inputs", async () => {
  const source = await read("../src/app/components/JavaChapterCatalog.jsx");
  assert.match(source, /Number\.isFinite\(subject\?\.estimatedStudyTime\)/);
  assert.match(source, /totals\.questions > 0/);
  assert.match(source, /remainingQuestions = Math\.max\(0,/);
  assert.match(source, /total > 0 \?/);
  assert.match(source, /Array\.isArray\(chapter\.questions\)/);
  assert.match(source, /questions > 0 \?/);
});

test("mobile navigation is accessible and scrollable within the viewport", async () => {
  const source = await read("../src/app/components/Navbar.jsx");
  assert.match(source, /aria-controls="target95-mobile-navigation"/);
  assert.match(source, /id="target95-mobile-navigation" role="region" aria-label="Mobile navigation"/);
  assert.match(source, /max-h-\[calc\(100dvh-4\.25rem\)\] overflow-y-auto/);
});

test("blog landing page has a descriptive H1 and ordered H2 section headings", async () => {
  const source = await read("../src/app/blog/page.jsx");
  assert.match(source, /<h1 id="blog-page-title" className="(?!sr-only)[^"]*">/);
  assert.match(source, /Blog & Knowledge Hub: Learn what matters\./);
  assert.match(source, /id="blog-categories-heading"/);
  assert.match(source, /id="blog-latest-heading"/);
  assert.match(source, /id="blog-workflow-heading"/);
});
