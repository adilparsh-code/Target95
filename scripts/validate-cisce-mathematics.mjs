#!/usr/bin/env node
// Validates the BoardPrep CISCE Mathematics chapter bank (ICSE IX/X, ISC XI/XII).
//
// The check is deliberately read-only: it never rewrites a chapter, never changes
// a publication state and never touches production data. It answers three
// questions: does every registered chapter resolve to a real file, does each file
// satisfy the shared BoardPrep schema, and is the registry honest about review
// status. Legacy chapters that predate the learning-outcome and figure fields are
// reported as warnings rather than hidden, so the gap stays visible.

import fs from 'node:fs';
import path from 'node:path';
import { validateChapterRecord, QUESTION_TYPES, DIFFICULTIES, normalizeAnswer } from '../src/lib/boardprepContentSchema.mjs';

const ROOT = path.join(process.cwd(), 'src/app/data/boardprep/content');
const SUBJECTS = [
  'icse/class-9/mathematics',
  'icse/class-10/mathematics',
  'isc/class-11/mathematics',
  'isc/class-12/mathematics',
];

const failures = [];
const warnings = [];
const stats = { chapters: 0, questions: 0, mcq: 0, drafts: 0, published: 0 };
const seenQuestionIds = new Map();
const seenChapterIds = new Map();

// Text that must never reach a student: drafting residue and copied-source claims.
const SCRATCH = /(\bwait\b[,.…—-]|\.\.\. wait|seems inconsistent|perhaps the|may have a typo|let me (re|recompute|recalculate|verify|provide)|actually,? (let|the standard)|\bhmm\b|i may have made)/i;
// A chapter may say that no previous-year question was used. It may not claim to
// contain one, so the scan ignores the provenance note and looks at the content.
const PYQ_CLAIM = /\b(previous[-\s]?year question|pyq|specimen paper|board paper|question bank of|from the textbook)\b/i;

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function listedChapters(subject) {
  const out = [];
  for (const section of subject.sections || []) {
    for (const group of section.groups || []) {
      for (const chapter of group.chapters || []) out.push({ chapter, section, group });
    }
  }
  return out;
}

// The legacy ICSE IX bank stores the value plus a short reason in `answer`, while
// the option holds only the value. Accept that shape, but still reject a keyed
// option that does not appear at the start of the answer.
function answerMatchesKeyedOption(answer, option) {
  const a = normalizeAnswer(answer);
  const o = normalizeAnswer(option);
  if (!a || !o) return false;
  return a === o || a.startsWith(o);
}

for (const relative of SUBJECTS) {
  const dir = path.join(ROOT, ...relative.split('/'));
  const subjectFile = path.join(dir, 'subject.json');
  if (!fs.existsSync(subjectFile)) {
    failures.push(`${relative}: subject.json is missing`);
    continue;
  }
  const subject = readJson(subjectFile);
  if (!Array.isArray(subject.syllabusBaselines) || subject.syllabusBaselines.length === 0) {
    failures.push(`${relative}: no syllabusBaselines recorded`);
  }
  for (const baseline of subject.syllabusBaselines || []) {
    if (!Number.isInteger(baseline.examYear)) failures.push(`${relative}: syllabus baseline without an examYear`);
    if (!baseline.status) failures.push(`${relative}: syllabus baseline without a status`);
    if (!baseline.source) failures.push(`${relative}: syllabus baseline without a source note`);
  }

  for (const { chapter: meta, group } of listedChapters(subject)) {
    const where = `${relative}/${meta.slug}`;
    if (!meta.id || !meta.slug || !meta.title) {
      failures.push(`${where}: registry entry needs id, slug and title`);
      continue;
    }
    if (seenChapterIds.has(meta.id)) failures.push(`${where}: duplicate chapter id (also in ${seenChapterIds.get(meta.id)})`);
    seenChapterIds.set(meta.id, where);
    if (!['planned', 'published'].includes(meta.status)) failures.push(`${where}: registry status "${meta.status}" is not planned or published`);
    if (!meta.file) {
      failures.push(`${where}: registry entry has no file (registered in group "${group.title}")`);
      continue;
    }
    const file = path.join(dir, ...meta.file.split('/'));
    if (!fs.existsSync(file)) {
      failures.push(`${where}: file ${meta.file} does not exist`);
      continue;
    }
    const record = readJson(file);
    stats.chapters += 1;

    if (record.id !== meta.id) failures.push(`${where}: file id "${record.id}" does not match registry id "${meta.id}"`);
    if (record.title !== meta.title) failures.push(`${where}: file title "${record.title}" does not match registry title "${meta.title}"`);
    if (!['draft', 'reviewed', 'published'].includes(record.reviewStatus)) {
      failures.push(`${where}: reviewStatus "${record.reviewStatus}" is not draft, reviewed or published`);
    }
    if (record.reviewStatus === 'draft') stats.drafts += 1;
    if (meta.status === 'published') {
      stats.published += 1;
      if (record.reviewStatus === 'draft') {
        warnings.push(`${where}: registry says published but the chapter file is a draft; only academic review may reconcile this`);
      }
    }

    const questionsById = new Map((record.questions || []).map((question) => [question.id, question]));
    for (const issue of validateChapterRecord(record)) {
      // The shared schema compares the answer with the keyed option exactly. The
      // legacy ICSE IX bank stores the value plus a short reason, so accept that
      // shape here when the keyed option is the start of the answer.
      if (issue.code === 'question.answer' && /does not match the option/.test(issue.message)) {
        const id = issue.message.match(/Question (\S+) in chapter/)?.[1];
        const question = questionsById.get(id);
        if (question && answerMatchesKeyedOption(question.answer, question.options?.[question.correctIndex])) continue;
      }
      failures.push(`${where}: ${issue.message}`);
    }

    if (!Array.isArray(record.learningOutcomes) || record.learningOutcomes.length === 0) {
      warnings.push(`${where}: no learning outcomes recorded (legacy chapter)`);
    } else if (record.learningOutcomes.length < 4) {
      failures.push(`${where}: needs at least four learning outcomes`);
    }
    if (!Array.isArray(record.learn) || record.learn.length < 3) {
      failures.push(`${where}: needs at least three learn sections`);
    }
    if (!Array.isArray(record.figures) || record.figures.length === 0) {
      warnings.push(`${where}: no described figure (legacy chapter)`);
    } else {
      for (const figure of record.figures) {
        const caption = figure.caption || figure.title;
        if (!caption || !figure.description) failures.push(`${where}: figure needs a caption and a description`);
        if (figure.labels !== undefined && (!Array.isArray(figure.labels) || figure.labels.length < 3)) {
          failures.push(`${where}: figure labels must be a list of at least three items when present`);
        }
      }
    }

    const content = { ...record };
    delete content.sourceNote;
    if (SCRATCH.test(JSON.stringify(content))) failures.push(`${where}: contains drafting residue`);
    if (PYQ_CLAIM.test(JSON.stringify(content))) failures.push(`${where}: claims previous-year or specimen-paper content, which this bank must not carry`);

    const types = new Set();
    for (const question of record.questions || []) {
      stats.questions += 1;
      if (question.type === 'mcq') stats.mcq += 1;
      types.add(question.type);
      if (question.origin !== undefined && question.origin !== 'practice') {
        failures.push(`${where}/${question.id}: origin "${question.origin}" is not practice`);
      }
      if (!question.origin) failures.push(`${where}/${question.id}: every mathematics question must declare origin: practice`);
      if (seenQuestionIds.has(question.id)) failures.push(`${where}/${question.id}: duplicate question id (also in ${seenQuestionIds.get(question.id)})`);
      seenQuestionIds.set(question.id, where);
      if (!QUESTION_TYPES.includes(question.type)) continue;
      if (!DIFFICULTIES.includes(question.difficulty)) continue;
      if (question.type === 'mcq') {
        if (!Array.isArray(question.options) || question.options.length !== 4) {
          failures.push(`${where}/${question.id}: MCQ must offer exactly four options`);
        } else if (!answerMatchesKeyedOption(question.answer, question.options[question.correctIndex])) {
          failures.push(`${where}/${question.id}: answer does not match the option at correctIndex`);
        }
      }
    }
    for (const required of ['mcq', 'fill-blank', 'short', 'long']) {
      if (!types.has(required)) failures.push(`${where}: question mix has no ${required} item`);
    }
    if ((record.questions || []).length < 12) failures.push(`${where}: fewer than twelve questions`);
  }
}

// ISC XI grew from 16 to 18 when Conic Sections and Introduction to 3-D
// Geometry were added to close the two syllabus gaps; the total follows.
// 56 of the 57 files are listed syllabus chapters and are published; the
// supplementary induction chapter must stay out of the published set.
const expected = { chapters: 57, isc11: 18, published: 56, drafts: 1 };
if (stats.chapters !== expected.chapters) failures.push(`expected ${expected.chapters} chapter files, found ${stats.chapters}`);
if (stats.published !== expected.published) failures.push(`expected ${expected.published} published chapters, found ${stats.published}`);
if (stats.drafts !== expected.drafts) failures.push(`expected ${expected.drafts} draft chapters, found ${stats.drafts}`);
const isc11 = listedChapters(readJson(path.join(ROOT, 'isc/class-11/mathematics/subject.json'))).length;
if (isc11 !== expected.isc11) failures.push(`isc/class-11/mathematics: expected ${expected.isc11} registered chapters, found ${isc11}`);

if (warnings.length) {
  console.log(`CISCE MATHEMATICS WARNINGS (${warnings.length})`);
  for (const warning of warnings) console.log(`- ${warning}`);
  console.log('');
}

if (failures.length) {
  console.error(`CISCE MATHEMATICS VALIDATION FAILED (${failures.length})`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(
    `CISCE MATHEMATICS VALIDATION PASSED: ${stats.chapters} chapters (${stats.drafts} draft, ${stats.published} published), ` +
    `${stats.questions} questions of which ${stats.mcq} are MCQs; every registered chapter resolves, every record satisfies the ` +
    'BoardPrep schema and no chapter claims a non-original origin.',
  );
}
