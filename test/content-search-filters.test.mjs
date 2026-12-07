import { test } from "node:test";
import assert from "node:assert/strict";
import {
  matchesNormalizedQuestionFilters,
  normalizeCisceSearchFilters,
} from "../src/lib/content/searchFilters.mjs";

test("normalizes CISCE personalization IDs into canonical catalog filters", () => {
  assert.deepEqual(
    normalizeCisceSearchFilters({ board: "cisce", className: "IX", subject: "java" }),
    { board: "ICSE", className: "ICSE IX", subject: "computer" },
  );
  assert.deepEqual(
    normalizeCisceSearchFilters({ board: "ISC", className: "XI", subject: "Computer Science (Java)" }),
    { board: "ISC", className: "ISC XI", subject: "computer" },
  );
  assert.deepEqual(
    normalizeCisceSearchFilters({ board: "ICSE", className: "ICSE X", subject: "Computer Applications" }),
    { board: "ICSE", className: "ICSE X", subject: "computer" },
  );
});

test("normalizes class labels with optional CLASS prefix and Arabic numerals", () => {
  assert.deepEqual(normalizeCisceSearchFilters({ board: "cisce", className: "Class IX", subject: "java" }), {
    board: "ICSE", className: "ICSE IX", subject: "computer",
  });
  assert.deepEqual(normalizeCisceSearchFilters({ board: "ICSE", className: "Class 9", subject: "java" }), {
    board: "ICSE", className: "ICSE IX", subject: "computer",
  });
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
