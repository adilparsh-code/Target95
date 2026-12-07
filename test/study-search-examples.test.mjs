import { test, before } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { register } from "node:module";
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";

let studyCenter;

before(async () => {
  register(pathToFileURL(path.join(process.cwd(), "test/helpers/extensionlessLoader.mjs")));
  studyCenter = await import("../src/lib/studyCenter.js");
});

test("searchStudyContent does not throw for chapters whose examples are grouped by level", () => {
  const grouped = studyCenter.getStudyChapters().filter((chapter) => chapter.studyData?.examples && !Array.isArray(chapter.studyData.examples));
  assert.ok(grouped.length > 0, "fixture: at least one chapter groups examples by level");
  for (const term of ["polymorphism", "loop", "array", "x", "zzzz-no-match"]) {
    assert.doesNotThrow(() => studyCenter.searchStudyContent(term, {}), term);
  }
  assert.ok(studyCenter.searchStudyContent("loop", {}).chapters.length > 0);
});

test("student consumers read chapters and questions through the unified content API", () => {
  const search = readFileSync(new URL("../src/app/components/StudentGlobalSearch.jsx", import.meta.url), "utf8");
  const chapter = readFileSync(new URL("../src/app/components/study/StudyChapter.jsx", import.meta.url), "utf8");
  assert.match(search, /searchStudyChapters\(term, cisceFilters\)/);
  assert.match(search, /getQuestions\(\{\}\)/);
  assert.match(search, /matchesNormalizedQuestionFilters\(q, cisceFilters\)/);
  assert.doesNotMatch(search, /practiceQuestions|searchStudyContent|getStudyChapters|resolveStudyChapter/);
  assert.match(chapter, /getStudyChapterList\(\{ className \}\)/);
  assert.match(chapter, /getChapterMetadata\(slug\)/);
  assert.doesNotMatch(chapter, /getStudyChapters|resolveStudyChapter|classIXJavaChapters/);
});

test("Java chapter navigation recognises canonical and legacy study slugs", () => {
  const chapter = readFileSync(new URL("../src/app/components/study/StudyChapter.jsx", import.meta.url), "utf8");
  const layout = readFileSync(new URL("../src/app/components/ChapterLayout.jsx", import.meta.url), "utf8");
  assert.match(chapter, /c\.slug === slug \|\| c\.routeSlug === slug \|\| c\.canonicalSlug === slug/);
  assert.match(layout, /prevChapter\.routeSlug \|\| prevChapter\.canonicalSlug \|\| prevChapter\.slug/);
  assert.match(layout, /nextChapter\.routeSlug \|\| nextChapter\.canonicalSlug \|\| nextChapter\.slug/);
});


test("unified study chapter selectors preserve board, class and subject filters", () => {
  const source = readFileSync(new URL("../src/lib/content/index.js", import.meta.url), "utf8");
  const search = readFileSync(new URL("../src/app/components/StudentGlobalSearch.jsx", import.meta.url), "utf8");
  assert.match(source, /export function getStudyChapterList\(filters = \{\}\)/);
  assert.match(source, /matchesNormalizedChapterFilters\(chapter, filters\)/);
  assert.match(source, /getStudyChapterList\(filters\)/);
  assert.match(search, /getStudyChapterList\(cisceFilters\)/);
  assert.match(search, /searchStudyChapters\(term, cisceFilters\)/);
  assert.doesNotMatch(search, /questionBoard|questionClass|questionSubject/);
});

test("PR117 CISCE search class labels normalize to canonical filters", async () => {
  const { normalizeCisceSearchFilters } = await import("../src/lib/content/searchFilters.mjs");
  assert.deepEqual(normalizeCisceSearchFilters({ board: "cisce", className: "Class IX", subject: "java" }).classNames, ["ICSE IX"]);
  assert.deepEqual(normalizeCisceSearchFilters({ board: "ICSE", className: "Class 9", subject: "java" }).classNames, ["ICSE IX"]);
});
