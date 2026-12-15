import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const canonicalOrigin = "https://target95.vercel.app";

test("robots sitemap and generated sitemap share the production canonical origin", () => {
  const robots = fs.readFileSync(new URL("../src/app/robots.js", import.meta.url), "utf8");
  const sitemap = fs.readFileSync(new URL("../src/app/sitemap.js", import.meta.url), "utf8");

  assert.match(robots, new RegExp(canonicalOrigin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(robots, /sitemap:\s*`\$\{siteUrl\}\/sitemap\.xml`/);
  assert.match(sitemap, new RegExp(canonicalOrigin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.doesNotMatch(robots + sitemap, /target95\.web\.app/);
});
