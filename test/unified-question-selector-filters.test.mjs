import test from "node:test";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import path from "node:path";
import { register } from "node:module";
import { pathToFileURL } from "node:url";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
register(pathToFileURL(path.join(root, "test/helpers/extensionlessLoader.mjs")));

const {
  normalizeCisceSearchFilters,
  matchesNormalizedQuestionFilters,
  matchesNormalizedChapterFilters,
} = await import("../src/lib/content/searchFilters.mjs");

test("CISCE personalization maps board, class and Java subject IDs to catalog metadata", () => {
  const filters = normalizeCisceSearchFilters({
    board: "cisce",
    className: { id: "icse-class-9", label: "IX", title: "ICSE Class 9" },
    subject: "java",
  });

  assert.deepEqual(filters, {
    boards: ["ICSE", "ISC"],
    classNames: ["ICSE IX"],
    subjects: ["Computer Applications", "Computer Science"],
  });
  assert.equal(matchesNormalizedQuestionFilters({
    board: "ICSE", class: "ICSE IX", subject: "Computer Applications",
  }, filters), true);
  assert.equal(matchesNormalizedQuestionFilters({
    board: "ISC", class: "ISC XI", subject: "Computer Science",
  }, filters), false);
});

test("ISC Class XI Java personalization resolves to ISC catalog metadata", () => {
  const filters = normalizeCisceSearchFilters({
    board: "cisce",
    className: { id: "isc-class-11", label: "XI", title: "ISC Class 11" },
    subject: "java",
  });

  assert.deepEqual(filters.classNames, ["ISC XI"]);
  assert.equal(matchesNormalizedQuestionFilters({
    board: "ISC", class: "ISC XI", subject: "Computer Science",
  }, filters), true);
});

test("ICSE Java chapters match canonical syllabus names after ID normalization", () => {
  const filters = normalizeCisceSearchFilters({
    board: "cisce",
    className: { id: "icse-class-9", label: "IX" },
    subject: "java",
  });
  assert.equal(matchesNormalizedChapterFilters({
    board: "ICSE", class: "ICSE IX", subject: "Computer Applications",
  }, filters), true);
});

test("AI subject IDs map to the canonical display-name variants", () => {
  const filters = normalizeCisceSearchFilters({
    board: "cisce",
    className: { id: "isc-class-12", label: "XII" },
    subject: "ai",
  });
  assert.equal(filters.subjects.includes("Artificial Intelligence"), true);
  assert.equal(matchesNormalizedQuestionFilters({
    board: "ISC", class: "ISC XII", subject: "Artificial Intelligence",
  }, filters), true);
});

test("unified selector and ACE component use the normalized filter adapter", async () => {
  const fs = await import("node:fs");
  const selector = fs.readFileSync(path.join(root, "src/lib/content/index.js"), "utf8");
  const search = fs.readFileSync(path.join(root, "src/app/components/StudentGlobalSearch.jsx"), "utf8");
  assert.match(selector, /matchesNormalizedChapterFilters\(chapter, filters\)/);
  assert.match(search, /normalizeCisceSearchFilters\(/);
  assert.match(search, /matchesNormalizedQuestionFilters\(q, cisceFilters\)/);
});

test("CBSE search continues to use its dedicated syllabus-aware question provider", async () => {
  const fs = await import("node:fs");
  const search = fs.readFileSync(path.join(root, "src/app/components/StudentGlobalSearch.jsx"), "utf8");
  assert.match(search, /getCBSEPracticeQuestions\(cbseClassNumber, cbseSubjectCode\)/);
});

test("normalized ICSE Class IX filters preserve the curated Class IX chapter source", () => {
  const selector = readFileSync(path.join(root, "src/lib/content/index.js"), "utf8");
  assert.match(selector, /filters\.className \|\| filters\.classNames\?\.\[0\]/);
  assert.match(selector, /className === "ICSE IX"[\s\S]*?classIXJavaChapters\.map/);
});
