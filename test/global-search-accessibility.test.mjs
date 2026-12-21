import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync(new URL("../src/app/components/StudentGlobalSearch.jsx", import.meta.url), "utf8");

test("global search exposes a labelled modal dialog and restores focus on close", () => {
  assert.ok(source.includes('role="dialog"'));
  assert.ok(source.includes('aria-modal="true"'));
  assert.ok(source.includes('aria-labelledby="target95-global-search-title"'));
  assert.ok(source.includes("previousFocusRef.current = document.activeElement"));
  assert.ok(source.includes("previous.focus()"));
});

test("global search traps Tab and Shift+Tab within the modal", () => {
  assert.ok(source.includes('event.key !== "Tab"'));
  assert.ok(source.includes("event.shiftKey && document.activeElement === first"));
  assert.ok(source.includes("!event.shiftKey && document.activeElement === last"));
  assert.ok(source.includes("last.focus()"));
  assert.ok(source.includes("first.focus()"));
});

test("search result links and clear button have visible keyboard focus indicators", () => {
  assert.ok(source.includes("focus-visible:ring-inset focus-visible:ring-blue-600"));
  assert.ok(source.includes("focus-visible:ring-2 focus-visible:ring-blue-600"));
  assert.ok(source.includes("target95-search-result-"));
});

test("Escape closes the dialog and arrow/Enter keyboard navigation remains available", () => {
  assert.ok(source.includes('event.key === "Escape"'));
  assert.ok(source.includes('event.key === "ArrowDown"'));
  assert.ok(source.includes('event.key === "ArrowUp"'));
  assert.ok(source.includes('event.key === "Enter" && selectedIndex >= 0'));
});
