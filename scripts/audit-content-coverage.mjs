#!/usr/bin/env node
// Evidence-based chapter/question coverage matrix from the canonical catalog.
// Run: npm run audit:content-coverage
// This is an inventory/quality signal, not an academic correctness certification.

import path from "node:path";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

const root = process.cwd();
register(pathToFileURL(path.join(root, "test/helpers/extensionlessLoader.mjs")));

const { getCatalog } = await import(pathToFileURL(path.join(root, "src/lib/content/staticSource.js")));
const { chapters, questions } = getCatalog();

const clean = (value) => String(value ?? "").trim();
const keyOf = (values) => values.map((value) => clean(value) || "Unclassified").join(" | ");
const types = new Set();
const difficulties = new Set();
const chapterRows = [];
const rollups = new Map();

for (const chapter of chapters) {
  const chapterQuestions = questions.filter((question) => {
    const ids = Array.isArray(question.chapterIds) && question.chapterIds.length
      ? question.chapterIds
      : [question.chapterId];
    return ids.includes(chapter.id);
  });

  const typeCounts = {};
  const difficultyCounts = {};
  let missingAnswer = 0;
  let invalidMcq = 0;

  for (const question of chapterQuestions) {
    const type = clean(question.type) || "Unclassified";
    const difficulty = clean(question.difficulty) || "Unclassified";
    types.add(type);
    difficulties.add(difficulty);
    typeCounts[type] = (typeCounts[type] || 0) + 1;
    difficultyCounts[difficulty] = (difficultyCounts[difficulty] || 0) + 1;

    if (!clean(question.answer)) missingAnswer += 1;
    if (type === "mcq") {
      const options = Array.isArray(question.options) ? question.options : [];
      if (!Number.isInteger(question.answerIndex) || question.answerIndex < 0 || question.answerIndex >= options.length) {
        invalidMcq += 1;
      }
    }
  }

  const board = clean(chapter.board) || "Unclassified";
  const className = clean(chapter.class) || "Unclassified";
  const subject = clean(chapter.subject) || "Unclassified";
  const groupKey = keyOf([board, className, subject]);
  const rollup = rollups.get(groupKey) || {
    board,
    className,
    subject,
    chapters: 0,
    questions: 0,
    authored: 0,
    stub: 0,
    missing: 0,
    missingAnswers: 0,
    invalidMcq: 0,
    byType: {},
    byDifficulty: {},
  };

  rollup.chapters += 1;
  rollup.questions += chapterQuestions.length;
  rollup[chapter.contentStatus] = (rollup[chapter.contentStatus] || 0) + 1;
  rollup.missingAnswers += missingAnswer;
  rollup.invalidMcq += invalidMcq;
  for (const [name, count] of Object.entries(typeCounts)) rollup.byType[name] = (rollup.byType[name] || 0) + count;
  for (const [name, count] of Object.entries(difficultyCounts)) rollup.byDifficulty[name] = (rollup.byDifficulty[name] || 0) + count;
  rollups.set(groupKey, rollup);

  chapterRows.push({
    board,
    className,
    subject,
    chapterId: chapter.id,
    chapter: chapter.title,
    contentStatus: chapter.contentStatus,
    catalogQuestionCount: chapter.questionCount,
    computedQuestionCount: chapterQuestions.length,
    missingAnswers: missingAnswer,
    invalidMcq,
    byType: typeCounts,
    byDifficulty: difficultyCounts,
  });
}

const missingCatalogCount = chapterRows.filter((row) => row.catalogQuestionCount !== row.computedQuestionCount).length;
const totalMissingAnswers = chapterRows.reduce((sum, row) => sum + row.missingAnswers, 0);
const totalInvalidMcq = chapterRows.reduce((sum, row) => sum + row.invalidMcq, 0);
const summary = {
  generatedAt: new Date().toISOString(),
  source: "src/lib/content/staticSource.js:getCatalog()",
  totals: {
    chapters: chapters.length,
    questions: questions.length,
    missingCatalogCount,
    missingAnswers: totalMissingAnswers,
    invalidMcq: totalInvalidMcq,
  },
  groups: [...rollups.values()].sort((a, b) => keyOf([a.board, a.className, a.subject]).localeCompare(keyOf([b.board, b.className, b.subject]))),
  chapterRows: chapterRows.sort((a, b) => keyOf([a.board, a.className, a.subject, a.chapter]).localeCompare(keyOf([b.board, b.className, b.subject, b.chapter]))),
};

console.log(JSON.stringify(summary, null, 2));

if (missingCatalogCount > 0 || totalInvalidMcq > 0) {
  console.error("Content coverage audit found catalog-count drift or invalid MCQ answer indexes.");
  process.exitCode = 1;
}
