import { test } from "node:test";
import assert from "node:assert/strict";
import {
  matchesNormalizedQuestionFilters,
  normalizeCisceSearchFilters,
} from "../src/lib/content/searchFilters.mjs";

test("normalizes CISCE personalization IDs into canonical catalog filters", () => {
  const icse = normalizeCisceSearchFilters({ board: "cisce", className: "IX", subject: "java" });
  assert.deepEqual(
    { board: icse.board, className: icse.className, subject: icse.subject },
    { board: "ICSE", className: "ICSE IX", subject: "computer" },
  );
  const isc = normalizeCisceSearchFilters({ board: "ISC", className: "XI", subject: "Computer Science (Java)" });
  assert.deepEqual(
    { board: isc.board, className: isc.className, subject: isc.subject },
    { board: "ISC", className: "ISC XI", subject: "computer" },
  );
  const icseX = normalizeCisceSearchFilters({ board: "ICSE", className: "ICSE X", subject: "Computer Applications" });
  assert.deepEqual(
    { board: icseX.board, className: icseX.className, subject: icseX.subject },
    { board: "ICSE", className: "ICSE X", subject: "computer" },
  );
});

test("normalizes class labels with optional CLASS prefix and Arabic numerals", () => {
  const classIX = normalizeCisceSearchFilters({ board: "cisce", className: "Class IX", subject: "java" });
  assert.deepEqual(
    { board: classIX.board, className: classIX.className, subject: classIX.subject },
    { board: "ICSE", className: "ICSE IX", subject: "computer" },
  );
  const class9 = normalizeCisceSearchFilters({ board: "ICSE", className: "Class 9", subject: "java" });
  assert.deepEqual(
    { board: class9.board, className: class9.className, subject: class9.subject },
    { board: "ICSE", className: "ICSE IX", subject: "computer" },
  );
});

test("matches questions using the same normalized board/class/subject vocabulary", () => {
  const filters = normalizeCisceSearchFilters({ board: "cisce", className: "IX", subject: "java" });
  assert.equal(matchesNormalizedQuestionFilters({
    board: "ICSE", class: "ICSE IX", subject: "Computer Applications",
  }, filters), true);
  assert.equal(matchesNormalizedQuestionFilters({
    board: "ISC", class: "ISC XI", subject: "Computer Science (Java)",
  }, filters), false);
  assert.equal(matchesNormalizedQuestionFilters({
    board: "ICSE", class: "ICSE X", subject: "Computer Applications",
  }, filters), false);
});

test("does not treat missing metadata as a match for active personalization filters", () => {
  const filters = normalizeCisceSearchFilters({ board: "cisce", className: "IX", subject: "java" });
  assert.equal(matchesNormalizedQuestionFilters({ board: null, class: null, subject: "" }, filters), false);
  assert.equal(matchesNormalizedQuestionFilters({ board: "ICSE", class: "ICSE IX", subject: "" }, filters), false);
});
