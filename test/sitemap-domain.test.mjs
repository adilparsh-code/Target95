import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const canonicalOrigin = "https://target95.vercel.app";
const originPattern = /https:\/\/target95\.vercel\.app/;

test("robots, sitemap, proxy canonicals and metadata share the production canonical origin", () => {
  const robots = fs.readFileSync(new URL("../src/app/robots.js", import.meta.url), "utf8");
  const sitemap = fs.readFileSync(new URL("../src/app/sitemap.js", import.meta.url), "utf8");
  const proxy = fs.readFileSync(new URL("../src/proxy.js", import.meta.url), "utf8");
  const layout = fs.readFileSync(new URL("../src/app/layout.js", import.meta.url), "utf8");

  for (const source of [robots, sitemap, proxy, layout]) {
    assert.match(source, originPattern);
    assert.doesNotMatch(source, /target95\.web\.app/);
  }

  assert.match(robots, /sitemap:\s*`\$\{siteUrl\}\/sitemap\.xml`/);
  assert.match(proxy, /canonicalOrigin\s*=\s*"https:\/\/target95\.vercel\.app"/);
  assert.match(layout, /metadataBase:\s*new URL\(canonicalOrigin\)/);
  assert.match(layout, /url:\s*canonicalOrigin/);
});
