import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const source = fs.readFileSync(path.join(process.cwd(), "scripts/audit-target95-subject-content.mjs"), "utf8");

test("subject inventory is read-only and writes both reproducible report formats", () => {
  assert.match(source, /mode: "read-only"/);
  assert.match(source, /TARGET95_SUBJECT_CONTENT_INVENTORY\.json/);
  assert.match(source, /TARGET95_SUBJECT_CONTENT_INVENTORY\.md/);
  assert.match(source, /fs\.writeFileSync\(OUT_JSON/);\n  assert.match(source, /fs\.writeFileSync\(OUT_MD/);\n  assert.doesNotMatch(source, /writeFileSync\(file[,)]/);
});

test("published, draft and planned chapters remain distinct", () => {
  assert.match(source, /status === "published"/);
  assert.match(source, /status === "draft"/);
  assert.match(source, /status === "planned"/);
  assert.match(source, /published != merely registered|Published status is taken from registry metadata/);
});

test("nested relative chapter paths and fallback resolution are inspected", () => {
  assert.match(source, /meta\.file\.split\("\/"\)/);
  assert.match(source, /path\.basename\(meta\.file\)/);
  assert.match(source, /path\.resolve\(classDir, subjectSlug/);
});

test("question quality checks cover duplicates, missing answers, explanations and MCQ options", () => {
  for (const field of ["duplicateIds", "missingAnswers", "missingExplanations", "missingOptions", "invalidMcq"]) {
    assert.match(source, new RegExp(field));
  }
});
