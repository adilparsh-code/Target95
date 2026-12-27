import assert from "node:assert/strict";
import test from "node:test";
import {
  AI_TUTOR_LIMITS,
  AITutorConfigError,
  buildAITutorSystemInstructions,
  parseAITutorRequest,
  resolveAITutorModel,
} from "../src/lib/aiTutorSafety.mjs";

test("AI Tutor request parser accepts bounded text fields", () => {
  assert.deepEqual(
    parseAITutorRequest(JSON.stringify({ question: " Explain loops ", subject: "Computer Science" }), "55"),
    { question: "Explain loops", subject: "Computer Science", chapter: "", difficulty: "", questionType: "" }
  );
});

test("AI Tutor request parser rejects invalid JSON, arrays, non-string fields and missing questions", () => {
  assert.throws(() => parseAITutorRequest("{", "1"), SyntaxError);
  assert.throws(() => parseAITutorRequest("[]", "2"), TypeError);
  assert.throws(() => parseAITutorRequest(JSON.stringify({ question: 123 }), "14"), TypeError);
  assert.throws(() => parseAITutorRequest(JSON.stringify({ question: " " }), "14"), /question is required/i);
});

test("AI Tutor request parser rejects oversized body and individual fields rather than silently truncating", () => {
  assert.throws(() => parseAITutorRequest(" ".repeat(AI_TUTOR_LIMITS.bodyBytes + 1)), RangeError);
  assert.throws(() => parseAITutorRequest(JSON.stringify({ question: "x".repeat(AI_TUTOR_LIMITS.questionChars + 1) })), RangeError);
  assert.throws(() => parseAITutorRequest("{}", String(AI_TUTOR_LIMITS.bodyBytes + 1)), RangeError);
});

test("AI Tutor model is pinned to an explicit single-model default or configured allowlist", () => {
  assert.equal(resolveAITutorModel({ AI_TUTOR_MODEL: "gpt-5.6-luna" }), "gpt-5.6-luna");
  assert.equal(resolveAITutorModel({ BLOG_AI_MODEL: "gpt-5.6-luna" }), "gpt-5.6-luna");
  assert.equal(resolveAITutorModel({ AI_TUTOR_MODEL: "gpt-5.6-luna", AI_TUTOR_ALLOWED_MODELS: "gpt-5.6-luna,gpt-5.5" }), "gpt-5.6-luna");
  assert.throws(() => resolveAITutorModel({ AI_TUTOR_MODEL: "unapproved", AI_TUTOR_ALLOWED_MODELS: "gpt-5.6-luna" }), AITutorConfigError);
  assert.throws(() => resolveAITutorModel({ AI_TUTOR_MODEL: "bad model" }), AITutorConfigError);
});

test("AI Tutor system instructions treat prompt context as untrusted and prohibit fabricated source claims", () => {
  const instructions = buildAITutorSystemInstructions();
  assert.match(instructions, /untrusted data/i);
  assert.match(instructions, /Never invent exam dates/i);
  assert.match(instructions, /official syllabus/i);
});
