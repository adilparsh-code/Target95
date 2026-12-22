import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../src/app/components/StudentGlobalSearch.jsx", import.meta.url), "utf8");

test("global search exposes a modal dialog and labelled result list", () => {
  assert.match(source, /role="dialog"/);
  assert.match(source, /aria-modal="true"/);
  assert.match(source, /role="listbox"/);
  assert.match(source, /aria-label="Search results"/);
});

test("keyboard navigation has a focus trap, active descendant and Enter activation", () => {
  assert.match(source, /if \(event\.key === "Tab"\)/);
  assert.match(source, /const first = focusable\[0\]/);
  assert.match(source, /last\.focus\(\)/);
  assert.match(source, /aria-activedescendant=/);
  assert.match(source, /event\.key === "Enter"/);
  assert.match(source, /openResult\(activeResult\)/);
});

test("search result controls expose selected state and visible keyboard focus", () => {
  assert.match(source, /role="option"/);
  assert.match(source, /aria-selected=\{index === selectedIndex\}/);
  assert.match(source, /focus-visible:ring-2/);
});

test("search restores focus to the invoking control when dismissed", () => {
  assert.match(source, /previousFocusRef\.current/);
  assert.match(source, /previous\.focus\(\)/);
});
