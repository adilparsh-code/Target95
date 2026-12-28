import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const canonicalOrigin = "https://target95.vercel.app";
const oldOrigin = "https://target95.web.app";

test("robots, sitemap, blog links, proxy canonicals and metadata use production origin", () => {
  const paths = [
    "../src/app/robots.js",
    "../src/app/sitemap.js",
    "../src/app/lib/blog.js",
    "../src/proxy.js",
    "../src/app/layout.js",
  ];
  const sources = paths.map((path) => fs.readFileSync(new URL(path, import.meta.url), "utf8"));

  for (const source of sources) {
    assert.ok(source.includes(canonicalOrigin), "expected canonical production origin");
    assert.ok(!source.includes(oldOrigin), "legacy Firebase origin must not remain");
  }

  assert.match(sources[0], /sitemap:\s*["']https:\/\/target95\.vercel\.app\/sitemap\.xml["']/);
  assert.match(sources[2], /BLOG_SITE_URL\s*=\s*["']https:\/\/target95\.vercel\.app["']/);
  assert.match(sources[3], /canonicalOrigin\s*=\s*["']https:\/\/target95\.vercel\.app["']/);
  assert.match(sources[4], /metadataBase:\s*new URL\(["']https:\/\/target95\.vercel\.app["']\)/);
  assert.match(sources[4], /url:\s*["']https:\/\/target95\.vercel\.app["']/);
});
