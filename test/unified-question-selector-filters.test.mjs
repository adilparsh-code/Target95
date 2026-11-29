import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const selector = fs.readFileSync(path.join(root, "src/lib/content/index.js"), "utf8");
const globalSearch = fs.readFileSync(path.join(root, "src/app/components/StudentGlobalSearch.jsx"), "utf8");

test("unified question selector owns board, class and subject filtering", () => {
  assert.match(selector, /function matchesQuestionFilters\(question, \{ board = null, className = null, subject = null \} = \{\}\)/);
  assert.match(selector, /matchesQuestionFilters\(question, filters\)/);
  assert.match(selector, /getQuestions\(\{ chapter, type, difficulty, board, className, subject \} = \{\}\)/);
});

test("ACE passes CISCE academic filters into the unified question selector", () => {
  assert.match(globalSearch, /getQuestions\(\{ board: activeBoard, className: cisceFilters\.className, subject: cisceFilters.subject \}\)/);
});

test("CBSE search continues to use its dedicated syllabus-aware question provider", () => {
  assert.match(globalSearch, /getCBSEPracticeQuestions\(cbseClassNumber, cbseSubjectCode\)/);
});
