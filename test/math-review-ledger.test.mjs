import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { getAllChapterMetadata, getChapterRecord, getSubject } from "../src/lib/boardprepCurriculum.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEDGER_PATH = path.join(ROOT, "docs/audits/cisce-mathematics-question-verification-ledger.csv");
const REVIEWED_CONTENT_SHA = "4432ae02f24e0294762a8b916d301db8512246cb";
const SUBJECTS = [
  ["icse", "class-9", "ICSE", "IX"],
  ["icse", "class-10", "ICSE", "X"],
  ["isc", "class-11", "ISC", "XI"],
  ["isc", "class-12", "ISC", "XII"],
];

function parseCsvLine(line) {
  const fields = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') {
      if (quoted && line[index + 1] === '"') {
        value += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      fields.push(value);
      value = "";
    } else {
      value += character;
    }
  }
  fields.push(value);
  return fields;
}

function loadLedger() {
  const lines = fs.readFileSync(LEDGER_PATH, "utf8").trimEnd().split(/\r?\n/);
  const header = parseCsvLine(lines.shift());
  const rows = lines.map(parseCsvLine);
  return { header, rows };
}

function publishedQuestions() {
  const map = new Map();
  for (const [board, classSlug] of SUBJECTS) {
    const subject = getSubject(board, classSlug, "mathematics");
    assert.ok(subject, `Missing Mathematics subject for ${board}/${classSlug}`);
    for (const meta of getAllChapterMetadata(board, classSlug, "mathematics")) {
      if (meta.status !== "published") continue;
      const chapter = getChapterRecord(board, classSlug, "mathematics", meta.slug);
      assert.ok(chapter, `Missing published chapter ${board}/${classSlug}/${meta.slug}`);
      for (const question of chapter.questions || []) {
        assert.ok(question.id, `Question without ID in ${meta.slug}`);
        assert.ok(!map.has(question.id), `Duplicate published question ID: ${question.id}`);
        map.set(question.id, { board: board.toUpperCase(), class: classSlug.replace("class-", "").replace("9", "IX").replace("10", "X").replace("11", "XI").replace("12", "XII") });
      }
    }
  }
  return map;
}

test("Mathematics review ledger exactly covers all 1,160 published questions", () => {
  const { header, rows } = loadLedger();
  const expectedHeader = ["board", "class", "chapter", "question_id", "type", "difficulty", "marks", "status", "prior_ai_review", "reviewed_commit", "reviewer", "notes"];
  assert.deepEqual(header, expectedHeader);
  const published = publishedQuestions();
  const ledger = new Map();
  for (const row of rows) {
    assert.equal(row.length, expectedHeader.length, `Malformed ledger row for ${row[3]}`);
    const [board, className, , questionId, , , , status, , reviewedCommit, reviewer] = row;
    assert.ok(!ledger.has(questionId), `Duplicate ledger ID: ${questionId}`);
    assert.ok(published.has(questionId), `Unknown/unpublished ledger ID: ${questionId}`);
    assert.equal(board, published.get(questionId).board);
    assert.equal(className, published.get(questionId).class);
    assert.ok(["recomputed-pass", "needs-review"].includes(status), `Invalid status for ${questionId}`);
    if (status === "recomputed-pass") {
      assert.equal(reviewedCommit, REVIEWED_CONTENT_SHA, `Wrong reviewed content SHA for ${questionId}`);
      assert.match(reviewer, /Internal AI-assisted review/);
      assert.doesNotMatch(reviewer, /external|qualified teacher approval/i);
    } else {
      assert.equal(reviewedCommit, "");
      assert.equal(reviewer, "");
    }
    ledger.set(questionId, status);
  }
  assert.equal(published.size, 1160);
  assert.equal(ledger.size, published.size);
  for (const id of published.keys()) assert.ok(ledger.has(id), `Missing ledger record: ${id}`);
});

test("Mathematics ledger preserves conservative per-class review counts", () => {
  const { rows } = loadLedger();
  const counts = new Map();
  for (const row of rows) {
    const key = `${row[0]} ${row[1]} ${row[7]}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const expected = {
    "ICSE IX recomputed-pass": 170,
    "ICSE IX needs-review": 202,
    "ICSE X recomputed-pass": 396,
    "ISC XI needs-review": 238,
    "ISC XII needs-review": 154,
  };
  assert.deepEqual(Object.fromEntries([...counts].sort()), Object.fromEntries(Object.entries(expected).sort()));
});
