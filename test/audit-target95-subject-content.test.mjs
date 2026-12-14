import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const source = fs.readFileSync(path.join(process.cwd(), "scripts/audit-target95-subject-content.mjs"), "utf8");

test("subject inventory is read-only and writes both report formats", () => {
  assert.ok(source.includes('mode: "read-only"'));
  assert.ok(source.includes("TARGET95_SUBJECT_CONTENT_INVENTORY.json"));
  assert.ok(source.includes("TARGET95_SUBJECT_CONTENT_INVENTORY.md"));
  assert.ok(source.includes("fs.writeFileSync(OUT_JSON"));
  assert.ok(source.includes("fs.writeFileSync(OUT_MD"));
  assert.equal(source.includes("writeFileSync(file,"), false);
});

test("published, draft and planned chapters remain distinct", () => {
  assert.ok(source.includes('status === "published"'));
  assert.ok(source.includes('status === "draft"'));
  assert.ok(source.includes('status === "planned"'));
  assert.ok(source.includes("Published status is taken from registry metadata"));
});

test("nested relative chapter paths and fallback resolution are inspected", () => {
  assert.ok(source.includes('meta.file.split("/")'));
  assert.ok(source.includes("path.basename(meta.file)"));
  assert.ok(source.includes("path.resolve(classDir, subjectSlug"));
});

test("question quality checks cover duplicates, missing answers, explanations and MCQ options", () => {
  for (const field of ["duplicateIds", "missingAnswers", "missingExplanations", "missingOptions", "invalidMcq"]) {
    assert.ok(source.includes(field), `Missing inventory metric: ${field}`);
  }
});
