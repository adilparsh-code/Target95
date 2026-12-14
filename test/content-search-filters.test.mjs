import { test } from "node:test";
import assert from "node:assert/strict";
import {
  matchesNormalizedQuestionFilters,
  normalizeCisceSearchFilters,
} from "../src/lib/content/searchFilters.mjs";

const expected = (boards, className, subjects) => ({
  boards,
  classNames: [className],
  subjects,
});

test("normalizes CISCE Java personalization IDs according to selected class", () => {
  assert.deepEqual(normalizeCisceSearchFilters({ board: "cisce", className: { id: "icse-class-9", label: "IX" }, subject: "java" }),
    expected(["ICSE", "ISC"], "ICSE IX", ["Computer Applications"]));
  assert.deepEqual(normalizeCisceSearchFilters({ board: "cisce", className: { id: "icse-class-10", label: "X" }, subject: "java" }),
    expected(["ICSE", "ISC"], "ICSE X", ["Computer Applications"]));
  assert.deepEqual(normalizeCisceSearchFilters({ board: "cisce", className: { id: "isc-class-11", label: "XI" }, subject: "java" }),
    expected(["ICSE", "ISC"], "ISC XI", ["Computer Science"]));
  assert.deepEqual(normalizeCisceSearchFilters({ board: "cisce", className: { id: "isc-class-12", label: "XII" }, subject: "java" }),
    expected(["ICSE", "ISC"], "ISC XII", ["Computer Science"]));
});

test("normalizes explicit ICSE and ISC Java personalization IDs", () => {
  assert.deepEqual(normalizeCisceSearchFilters({ board: "ICSE", className: { id: "icse-class-9", label: "IX" }, subject: "java" }),
    expected(["ICSE"], "ICSE IX", ["Computer Applications"]));
  assert.deepEqual(normalizeCisceSearchFilters({ board: "ISC", className: { id: "isc-class-11", label: "XI" }, subject: "java" }),
    expected(["ISC"], "ISC XI", ["Computer Science"]));
});

test("matches Java question records only for selected board, class and canonical subject", () => {
  for (const [board, className, subject, id] of [
    ["ICSE", "IX", "Computer Applications", "icse-class-9"],
    ["ICSE", "X", "Computer Applications", "icse-class-10"],
    ["ISC", "XI", "Computer Science", "isc-class-11"],
    ["ISC", "XII", "Computer Science", "isc-class-12"],
  ]) {
    const filters = normalizeCisceSearchFilters({ board: "cisce", className: { id, label: className }, subject: "java" });
    assert.equal(matchesNormalizedQuestionFilters({ board, class: `${board} ${className}`, subject }, filters), true,
      `${board} ${className} should match Java personalization`);
    assert.equal(matchesNormalizedQuestionFilters({ board, class: `${board} ${className}`, subject: "Mathematics" }, filters), false,
      `${board} ${className} must exclude unrelated subjects`);
  }
});

test("normalizes AI IDs without mixing the selected board's subject aliases", () => {
  assert.deepEqual(normalizeCisceSearchFilters({ board: "ISC", className: { id: "isc-class-12", label: "XII" }, subject: "ai" }),
    expected(["ISC"], "ISC XII", ["Artificial Intelligence", "ISC AI 883", "Robotics & AI"]));
  assert.deepEqual(normalizeCisceSearchFilters({ board: "ICSE", className: { id: "icse-class-10", label: "X" }, subject: "ai" }),
    expected(["ICSE"], "ICSE X", ["Artificial Intelligence", "ISC AI 883", "Robotics & AI"]));
});

test("missing metadata never matches an active academic filter", () => {
  const filters = normalizeCisceSearchFilters({ board: "ISC", className: { id: "isc-class-11" }, subject: "java" });
  assert.equal(matchesNormalizedQuestionFilters({ board: "ISC", class: "ISC XI" }, filters), false);
  assert.equal(matchesNormalizedQuestionFilters({ board: "ISC", class: "ISC XI", subject: "Computer Science" }, filters), true);
});
