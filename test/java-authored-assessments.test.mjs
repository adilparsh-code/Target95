import test from "node:test";
import assert from "node:assert/strict";
import {
  javaChapters,
  isAuthoredJavaAssessment,
  getAuthoredJavaQuestions,
} from "../src/app/data/javaCurriculum.js";

test("generic chapter-generated Java assessment scaffolding is never classified as authored", () => {
  const generated = javaChapters.flatMap((chapter) => chapter.questions);
  assert.ok(generated.length > 0);
  assert.equal(generated.filter(isAuthoredJavaAssessment).length, 0);
});

test("authored assessment helper safely rejects non-question values", () => {
  for (const value of [null, undefined, "", 0, [], {}]) {
    assert.equal(isAuthoredJavaAssessment(value), false);
  }
});

test("authored question helper returns only vetted question objects", () => {
  for (const chapter of javaChapters) {
    const questions = getAuthoredJavaQuestions(chapter);
    assert.ok(Array.isArray(questions));
    assert.ok(questions.every(isAuthoredJavaAssessment));
  }
});
