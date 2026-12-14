import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const scriptPath = path.join(root, "scripts/audit-target95-subject-content.mjs");
const source = fs.readFileSync(scriptPath, "utf8");

test("subject inventory is read-only and writes both report formats", () => {
  assert.ok(source.includes('mode: "read-only"'));
  assert.ok(source.includes("TARGET95_SUBJECT_CONTENT_INVENTORY.json"));
  assert.ok(source.includes("TARGET95_SUBJECT_CONTENT_INVENTORY.md"));
  assert.ok(source.includes("fs.writeFileSync(OUT_JSON"));
  assert.ok(source.includes("fs.writeFileSync(OUT_MD"));
  assert.equal(source.includes("writeFileSync(file,"), false);
});

test("published, draft and planned chapters remain distinct", () => {
  for (const status of ["published", "draft", "planned"]) {
    assert.ok(source.includes(`status === "${status}"`));
  }
  assert.ok(source.includes('meta?.status === "published"'));
  assert.ok(source.includes("registry metadata"));
});

test("nested chapter paths are constrained and symlinks are not followed", () => {
  assert.ok(source.includes("function safeResolve"));
  assert.ok(source.includes('part === ".."'));
  assert.ok(source.includes("entry.isSymbolicLink()"));
  assert.ok(source.includes("resolved-fallback"));
  assert.ok(source.includes("String.fromCharCode(92)"));
});

test("question quality checks cover duplicates, missing answers, explanations and MCQ options", () => {
  for (const field of ["duplicateIds", "missingAnswers", "missingExplanations", "missingOptions", "invalidMcq"]) {
    assert.ok(source.includes(field), `Missing inventory metric: ${field}`);
  }
});

test("empty subjects are classified separately from populated registries", () => {
  assert.ok(source.includes("empty-baseline-pending"));
  assert.ok(source.includes("populated"));
  assert.ok(source.includes("emptyRegistrySubjects"));
});

test("inventory script parses and generates reports successfully", () => {
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { cwd: root, encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr || syntax.stdout);

  const result = spawnSync(process.execPath, [scriptPath], { cwd: root, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);

  const jsonPath = path.join(root, "docs/audits/TARGET95_SUBJECT_CONTENT_INVENTORY.json");
  const markdownPath = path.join(root, "docs/audits/TARGET95_SUBJECT_CONTENT_INVENTORY.md");
  assert.ok(fs.existsSync(jsonPath), "JSON inventory report should be generated");
  assert.ok(fs.existsSync(markdownPath), "Markdown inventory report should be generated");
  const report = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  assert.ok(Array.isArray(report.boardPrep?.subjects));
  assert.ok(report.boardPrep?.totals);
  assert.ok(Array.isArray(report.legacyAdapters));

  const practical = report.legacyAdapters.find(adapter => adapter.id === "ICSE_PRACTICAL_REGISTRY");
  assert.ok(practical, "ICSE practical registry adapter should be present");
  assert.equal(practical.counts.classIXLabRows, 15);
  assert.equal(practical.counts.classXLabRows, 15);
  assert.equal(practical.counts.labRows, 30);
  assert.equal(practical.counts.fullyAuthoredPracticalRows, 0);
  assert.equal(practical.counts.placeholderFields.programStatement, 30);
  assert.equal(practical.counts.placeholderFields.solution, 30);
  assert.equal(practical.counts.placeholderFields.expectedOutput, 30);
  assert.equal(practical.counts.canonicalSyllabusProjectRecords, 3);
});
