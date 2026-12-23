#!/usr/bin/env node
// Read-only quality audit for the four published CISCE Mathematics classes.
//
// This complements validate-cisce-mathematics.mjs. That validator checks the
// schema and registry. This audit checks editorial residue, review workflow,
// notation and duplicated practice across the whole Mathematics bank.
//
// It never writes a content file and never changes a publication status.

import fs from 'node:fs';
import path from 'node:path';
import { splitMathText } from '../src/lib/mathText.mjs';
import { getAllChapterMetadata, getChapterRecord, getSubject } from '../src/lib/boardprepCurriculum.mjs';

const SUBJECTS = [
  ['icse', 'class-9'],
  ['icse', 'class-10'],
  ['isc', 'class-11'],
  ['isc', 'class-12'],
];

const EXPECTED = {
  publishedChapters: 56,
  publishedQuestions: 1160,
  supplementaryChapters: 1,
};

const RESIDUE = [
  [/\.\.\.\s*more directly/i, 'unfinished proof'],
  [/retained deliberately/i, 'editorial note in a student answer'],
  [/the log of a √/i, 'broken logarithm explanation'],
  [/square √/i, 'broken square-root explanation'],
  [/repeated √/i, 'wrong repeated-root answer'],
  [/\bunder square root\b/i, 'verbal square-root notation'],
  [/\bwhich is right here\b/i, 'conversational editorial note'],
];

const LATEX = /(\$[^$]+\$|\\frac|\\sqrt|\\\(|\\\[)/;
const REVIEW_LIMIT = /External subject-expert sign-off has not been recorded/i;

function unclosedRadical(value) {
  for (let index = 0; index < value.length; index += 1) {
    if (value[index] !== '√' || value[index + 1] !== '(') continue;
    let depth = 0;
    for (let cursor = index + 1; cursor < value.length; cursor += 1) {
      if (value[cursor] === '(') depth += 1;
      else if (value[cursor] === ')') {
        depth -= 1;
        if (depth === 0) break;
      }
    }
    if (depth !== 0) return true;
  }
  return false;
}

const errors = [];
const warnings = [];
const stats = {
  registeredChapters: 0,
  publishedChapters: 0,
  publishedQuestions: 0,
  publishedMcqs: 0,
  supplementaryChapters: 0,
  caretSegments: 0,
};
const seenQuestions = new Map();
const seenPrompts = new Map();
const seenChapterIds = new Map();

const key = (value) => String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

for (const [board, classSlug] of SUBJECTS) {
  const subject = getSubject(board, classSlug, 'mathematics');
  if (!subject) {
    errors.push(`${board}/${classSlug}/mathematics: subject.json missing`);
    continue;
  }

  for (const meta of getAllChapterMetadata(board, classSlug, 'mathematics')) {
    stats.registeredChapters += 1;
    const where = `${board}/${classSlug}/mathematics/${meta.slug}`;
    if (seenChapterIds.has(meta.id)) errors.push(`${where}: duplicate chapter id ${meta.id}`);
    else seenChapterIds.set(meta.id, where);

    if (meta.syllabusStatus === 'supplementary') {
      stats.supplementaryChapters += 1;
      if (meta.status !== 'planned') errors.push(`${where}: supplementary chapter must stay planned`);
    }

    if (meta.status !== 'published') continue;
    stats.publishedChapters += 1;

    const chapter = getChapterRecord(board, classSlug, 'mathematics', meta.slug);
    if (!chapter) {
      errors.push(`${where}: published chapter has no readable file`);
      continue;
    }

    if (chapter.reviewStatus !== 'reviewed') {
      errors.push(`${where}: published chapter must be reviewed, found ${chapter.reviewStatus}`);
    }
    if (!REVIEW_LIMIT.test(chapter.reviewNote || '')) {
      errors.push(`${where}: reviewNote must state that external expert sign-off is not recorded`);
    }
    if (/expert[- ]approved|approved by (a |an )?subject expert/i.test(JSON.stringify(chapter))) {
      errors.push(`${where}: content claims an external expert approval that is not recorded`);
    }

    const text = JSON.stringify(chapter);
    for (const [pattern, label] of RESIDUE) {
      if (pattern.test(text)) errors.push(`${where}: ${label} (${pattern})`);
    }
    if (LATEX.test(text)) errors.push(`${where}: contains an unsupported LaTeX delimiter`);

    const pieces = [];
    const collect = (value) => {
      if (typeof value === 'string') pieces.push(value);
      else if (Array.isArray(value)) value.forEach(collect);
      else if (value && typeof value === 'object') Object.values(value).forEach(collect);
    };
    collect(chapter);
    for (const piece of pieces) {
      if (unclosedRadical(piece)) errors.push(`${where}: unclosed square-root parenthesis in "${piece.slice(0, 80)}"`);
      const segments = splitMathText(piece);
      stats.caretSegments += segments.filter((segment) => segment.type === 'sup').length;
      const left = segments.filter((segment) => segment.type === 'text').map((segment) => segment.value).join('');
      if (/\^[^\s]/.test(left)) {
        errors.push(`${where}: unparsed caret notation in "${piece.slice(0, 80)}"`);
      }
    }

    for (const question of chapter.questions || []) {
      stats.publishedQuestions += 1;
      if (question.type === 'mcq') stats.publishedMcqs += 1;
      if (seenQuestions.has(question.id)) {
        errors.push(`${where}/${question.id}: duplicate question id (also ${seenQuestions.get(question.id)})`);
      } else {
        seenQuestions.set(question.id, where);
      }

      const promptKey = key(question.prompt);
      if (promptKey.length >= 12) {
        if (seenPrompts.has(promptKey)) {
          warnings.push(`${where}/${question.id}: duplicate prompt (also ${seenPrompts.get(promptKey)})`);
        } else {
          seenPrompts.set(promptKey, `${where}/${question.id}`);
        }
      }

      if (question.type === 'mcq') {
        if (!Array.isArray(question.options) || question.options.length !== 4) {
          errors.push(`${where}/${question.id}: MCQ must have four options`);
        } else if (question.correctIndex < 0 || question.correctIndex >= question.options.length) {
          errors.push(`${where}/${question.id}: correctIndex is outside the options`);
        } else if (key(question.answer) !== key(question.options[question.correctIndex])) {
          errors.push(`${where}/${question.id}: answer does not match the keyed option`);
        }
      }
    }
  }
}

if (stats.publishedChapters !== EXPECTED.publishedChapters) {
  errors.push(`published chapters: expected ${EXPECTED.publishedChapters}, found ${stats.publishedChapters}`);
}
if (stats.publishedQuestions !== EXPECTED.publishedQuestions) {
  errors.push(`published questions: expected ${EXPECTED.publishedQuestions}, found ${stats.publishedQuestions}`);
}
if (stats.supplementaryChapters !== EXPECTED.supplementaryChapters) {
  errors.push(`supplementary chapters: expected ${EXPECTED.supplementaryChapters}, found ${stats.supplementaryChapters}`);
}

console.log('CISCE MATHEMATICS AUDIT');
console.log(JSON.stringify(stats, null, 2));
if (warnings.length) {
  console.log(`\nWARNINGS (${warnings.length})`);
  for (const warning of warnings) console.log(`- ${warning}`);
}
if (errors.length) {
  console.error(`\nERRORS (${errors.length})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('\nAudit passed: publication, review limits, notation and MCQ keys are consistent.');
}
