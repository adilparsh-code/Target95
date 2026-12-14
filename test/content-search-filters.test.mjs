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

test("normalizes CISCE Java personalization IDs for ICSE IX and ICSE X", () => {
  const icseJavaSubjects = ["Computer Applications", "Computer Science"];
  assert.deepEqual(normalizeCisceSearchFilters({ board: "cisce", className: { id: "icse-class-9", label: "IX" }, subject: "java" }),
    expected(["ICSE", "ISC"], "ICSE IX", icseJavaSubjects));
  assert.deepEqual(normalizeCisceSearchFilters({ board: "cisce", className: { id: "icse-class-10", label: "X" }, subject: "java" }),
    expected(["ICSE", "ISC"], "ICSE X", icseJavaSubjects));
});

test("normalizes ISC Java personalization IDs for XI and XII", () => {
  assert.deepEqual(normalizeCisceSearchFilters({ board: "ISC", className: { id: "isc-class-11", label: "XI" }, subject: "java" }),
    expected(["ISC"], "ISC XI", ["Computer Science"]));
  assert.deepEqual(normalizeCisceSearchFilters({ board: "ISC", className: { id: "isc-class-12", label: "XII" }, subject: "java" }),
    expected(["ISC"], "ISC XII", ["Computer Science"]));
});

test("matches Java question records using each board's canonical subject metadata", () => {
  for (const [board, className, subject, id] of [
    ["ICSE", "IX", "Computer Applications", "icse-class-9"],
    ["ICSE", "X", "Computer Applications", "icse-class-10"],
    ["ISC", "XI", "Computer Science", "isc-class-11"],
    ["ISC", "XII", "Computer Science", "isc-class-12"],
  ]) {
    const filters = normalizeCisceSearchFilters({ board, className: { id, label: className }, subject: "java" });
    assert.equal(matchesNormalizedQuestionFilters({ board, class: `${board} ${className}`, subject }, filters), true,
      `${board} ${className} should match Java personalization`);
    assert.equal(matchesNormalizedQuestionFilters({ board, class: `${board} ${className}`, subject: "Mathematics" }, filters), false,
      `${board} ${className} must exclude unrelated subjects`);
  }
});

test("normalizes AI personalization IDs to distinct subject metadata variants", () => {
  assert.deepEqual(normalizeCisceSearchFilters({ board: "ISC", className: "XII", subject: "ai" }),
    expected(["ISC"], "XII", ["Artificial Intelligence", "ISC AI 883", "Robotics & AI"]));
  assert.deepEqual(normalizeCisceSearchFilters({ board: "ICSE", className: "X", subject: "ai" }),
    expected(["ICSE"], "X", ["Artificial Intelligence", "ISC AI 883", "Robotics & AI"]));
});

test("missing metadata does not match an active academic filter", () => {
  const filters = normalizeCisceSearchFilters({ board: "ISC", className: "XI", subject: "java" });
  assert.equal(matchesNormalizedQuestionFilters({ board: "ISC", class: "ISC XI" }, filters), false);
  assert.equal(matchesNormalizedQuestionFilters({ board: "ISC", class: "ISC XI", subject: "Computer Science" }, filters), true);
});
