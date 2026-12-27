import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const disclaimer = readFileSync(new URL("../src/app/disclaimer/page.jsx", import.meta.url), "utf8");
const intellectualProperty = readFileSync(new URL("../src/app/intellectual-property/page.jsx", import.meta.url), "utf8");
const footer = readFileSync(new URL("../src/app/components/Footer.jsx", import.meta.url), "utf8");

test("disclaimer route exists and states independent-board status and no outcome guarantee", () => {
  assert.match(disclaimer, /not affiliated with, endorsed by, sponsored by, or officially associated/i);
  assert.match(disclaimer, /does not guarantee/i);
  assert.match(disclaimer, /href="\/contact"/);
});

test("intellectual property route exists without claiming trademark registration", () => {
  assert.match(intellectualProperty, /Intellectual Property &amp; Brand Protection/);
  assert.match(intellectualProperty, /does not represent that the TARGET95 name or logo is registered/i);
  assert.match(intellectualProperty, /href="\/copyright"/);
});

test("footer exposes both legal routes", () => {
  assert.match(footer, /href: "\/disclaimer"/);
  assert.match(footer, /href: "\/intellectual-property"/);
});
