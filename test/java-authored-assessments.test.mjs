import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "src/app/data/javaCurriculum.js");
const source = fs.readFileSync(ROOT, "utf8");

test("generic Java assessment generation is explicitly marked as non-authored scaffolding", () => {
  assert.match(source, /Topic-generated prompts are scaffolding, not authored assessment content/);
  assert.match(source, /export const isAuthoredJavaAssessment = \(question\) =>/);
});

test("generated assessment templates remain covered by the authored-question filter", () => {
  for (const template of [
    "most accurate about",
    "Trace a short Java snippet demonstrating",
    "small Java program that applies",
    "relevant Java example",
    "Apply .* correctly",
    "Use the chapter's worked example",
  ]) {
    assert.ok(source.includes(template), `filter must cover: ${template}`);
  }
  assert.match(source, /getAuthoredJavaQuestions = \(chapter\) =>[\s\S]*filter\(isAuthoredJavaAssessment\)/);
});

test("student-facing curriculum and compatibility export apply the authored-only filter", () => {
  const curriculum = fs.readFileSync(path.join(process.cwd(), "src/lib/curriculum.js"), "utf8");
  assert.match(curriculum, /getAuthoredJavaQuestions/);
  assert.match(curriculum, /export const javaLearningQuestions = javaQuestions\.filter/);
  assert.match(curriculum, /const questions = realQuestions\?\.length[\s\S]*\? realQuestions[\s\S]*: getAuthoredJavaQuestions\(chapter\)/);
});
