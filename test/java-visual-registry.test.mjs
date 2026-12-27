import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import icseJavaVisuals, { getVisualsForChapter } from "../src/app/data/chapter-content/visuals/icseJavaVisualRegistry.js";

const ASSET_DIR = path.join(process.cwd(), "public/visuals/icse-java");

test("every registry entry points to an existing SVG and has accessible text", () => {
  for (const visual of icseJavaVisuals) {
    assert.ok(fs.existsSync(path.join(process.cwd(), "public", visual.path)), `${visual.id}: missing ${visual.path}`);
    assert.ok(visual.title && visual.alt && visual.caption, `${visual.id}: needs title, alt and caption`);
  }
});

test("registry ids are unique and no chapter shows the same image twice", () => {
  assert.equal(new Set(icseJavaVisuals.map((v) => v.id)).size, icseJavaVisuals.length);
  // One image may serve several chapters (e.g. the recursion call stack), but never twice in one.
  const pairs = icseJavaVisuals.map((v) => `${v.chapterSlug}|${v.path}`);
  assert.equal(new Set(pairs).size, pairs.length);
});

test("every SVG in public/visuals/icse-java is registered, so no asset is unreachable", () => {
  const registered = new Set(icseJavaVisuals.map((v) => path.basename(v.path)));
  const orphans = fs.readdirSync(ASSET_DIR).filter((f) => f.endsWith(".svg") && !registered.has(f));
  assert.deepEqual(orphans, []);
});

test("chapter lookup matches the primary slug and every alias slug", () => {
  assert.ok(getVisualsForChapter("loops").some((v) => v.id === "java-while-loop-flow"));
  assert.ok(getVisualsForChapter("iterative-statements").some((v) => v.id === "java-while-loop-flow"));
  assert.ok(getVisualsForChapter("string-handling").some((v) => v.id === "java-string-memory"));
  assert.deepEqual(getVisualsForChapter("no-such-chapter"), []);
  assert.deepEqual(getVisualsForChapter(undefined), []);
});
