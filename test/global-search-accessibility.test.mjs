import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync(new URL("../src/app/components/StudentGlobalSearch.jsx", import.meta.url), "utf8");

test("global search exposes a labelled modal dialog and restores focus on close", () => {
  assert.match(source, /role="dialog"/);
  assert.match(source, /aria-modal="true"/);
  assert.match(source, /aria-labelledby="target95-global-search-title"/);
  assert.match(source, /previousFocusRef\\.current = document\\.activeElement/);
  assert.match(source, /previous\\.focus\\(\\)/);
});

test("global search traps Tab and Shift+Tab within the modal", () => {
  assert.match(source, /event\\.key !== "Tab"/);
  assert.match(source, /event\\.shiftKey && document\\.activeElement === first/);
  assert.match(source, /!event\\.shiftKey && document\\.activeElement === last/);
  assert.match(source, /last\\.focus\\(\\)/);
  assert.match(source, /first\\.focus\\(\\)/);
});

test("search result links and clear button have visible keyboard focus indicators", () => {
  assert.match(source, /focus-visible:ring-inset focus-visible:ring-blue-600/);
  assert.match(source, /focus-visible:ring-2 focus-visible:ring-blue-600/);
  assert.ok(source.includes("target95-search-result-"));
});

test("Escape closes the dialog and arrow/Enter keyboard navigation remains available", () => {
  assert.match(source, /event\\.key === "Escape"/);
  assert.match(source, /event\\.key === "ArrowDown"/);
  assert.match(source, /event\\.key === "ArrowUp"/);
  assert.match(source, /event\\.key === "Enter" && selectedIndex >= 0/);
});
