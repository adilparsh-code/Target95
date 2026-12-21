import test from "node:test";
import assert from "node:assert/strict";
import { parseAITutorRequest } from "../src/lib/aiTutorRequest.mjs";

test("accepts a bounded question and optional textual context", () => {
  const result = parseAITutorRequest({
    question: "  Explain inheritance.  ",
    subject: "Computer Science",
    chapter: "OOP",
    difficulty: "Medium",
    questionType: "Short answer",
  });
  assert.equal(result.ok, true);
  assert.equal(result.value.question, "Explain inheritance.");
  assert.equal(result.value.chapter, "OOP");
});

test("rejects missing, non-object and non-text questions", () => {
  for (const body of [null, [], "question", {}, { question: { text: "hi" } }]) {
    assert.equal(parseAITutorRequest(body).ok, false);
  }
});

test("rejects overlong input instead of silently truncating it", () => {
  const result = parseAITutorRequest({ question: "x".repeat(2001) });
  assert.equal(result.ok, false);
  assert.match(result.error, /too long/i);
});

test("rejects non-text and overlong context fields", () => {
  assert.equal(parseAITutorRequest({ question: "Explain loops", subject: ["CS"] }).ok, false);
  assert.equal(parseAITutorRequest({ question: "Explain loops", chapter: "x".repeat(121) }).ok, false);
});
