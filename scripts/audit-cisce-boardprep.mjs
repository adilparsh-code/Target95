#!/usr/bin/env node
// Read-only completeness check for the CISCE BoardPrep content (ICSE IX-X and
// ISC XI-XII). It walks every registered subject and chapter, reports schema
// errors and every known content gap, and never writes to the repository.
//
// Usage: node scripts/audit-cisce-boardprep.mjs

import fs from 'node:fs';
import path from 'node:path';
import { validateChapterRecord, normalizeAnswer } from '../src/lib/boardprepContentSchema.mjs';

const ROOT = path.join(process.cwd(), 'src/app/data/boardprep/content');
const VISUALS = path.join(process.cwd(), 'public/visuals');
const BOARDS = ['icse', 'isc', 'cbse'];
const MIN_QUESTIONS = 12;

const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const full = path.join(dir, entry.name);
  return entry.isDirectory() ? walk(full) : [full];
});

const schemaErrors = [];
const gap = {
  pendingBaseline: [],
  lowQuestions: [],
  draftChapters: [],
  unlinkedFigures: [],
  chaptersWithoutFigures: [],
  chaptersWithoutLearningOutcomes: [],
  missingFigureFiles: [],
  figuresWithoutCaption: [],
  figuresWithoutDescription: [],
  duplicateIds: [],
  duplicatePrompts: [],
  mcqAnswerMismatch: [],
  shortExplanations: [],
  missingExplanations: [],
  nonPracticeOrigin: [],
  plannedChapters: [],
  redirects: [],
  titleDifferences: [],
};
const totals = { subjects: 0, published: 0, planned: 0, questions: 0, figures: 0, linkedFigures: 0 };
const usedVisuals = new Set();
const seenIds = new Map();
const questionTypeTotals = {};
const reviewTotals = {};
const baselineTotals = {};

function subsections(subject) {
  return (subject.sections || []).flatMap((section) => (section.groups || []).flatMap((group) => (group.chapters || []).map((chapter) => ({ section, group, chapter }))));
}

for (const board of BOARDS) {
  const classDirs = fs.readdirSync(path.join(ROOT, board), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  for (const classSlug of classDirs) {
    const classFile = path.join(ROOT, board, classSlug, 'class.json');
    if (!fs.existsSync(classFile)) continue;
    const classData = read(classFile);
    for (const listed of classData.subjects || []) {
      const subjectDir = path.join(ROOT, board, classSlug, listed.slug);
      const subjectFile = path.join(subjectDir, 'subject.json');
      if (!fs.existsSync(subjectFile)) { schemaErrors.push(`${board}/${classSlug}/${listed.slug}: subject.json missing`); continue; }
      const subject = read(subjectFile);
      const where = `${board}/${classSlug}/${listed.slug}`;
      totals.subjects += 1;

      const baseline = (subject.syllabusBaselines || [])[0];
      const bstatus = baseline?.status || 'missing';
      const byear = baseline?.examYear || 'missing';
      baselineTotals[`${byear}/${bstatus}`] = (baselineTotals[`${byear}/${bstatus}`] || 0) + 1;
      if (!baseline?.examYear || !baseline?.status || !baseline?.source) schemaErrors.push(`${where}: incomplete syllabus baseline`);
      if (baseline && !/official|verified/i.test(baseline.status)) gap.pendingBaseline.push(`${where} (${byear}/${bstatus})`);

      if (subject.redirectTo) {
        const target = (classData.subjects || []).find((item) => item.slug === subject.redirectTo);
        const targetSubject = target ? read(path.join(ROOT, board, classSlug, target.slug, 'subject.json')) : null;
        if (!target || !targetSubject) schemaErrors.push(`${where}: redirect target missing`);
        else if (targetSubject.redirectTo) schemaErrors.push(`${where}: redirect chain`);
        gap.redirects.push(`${where} -> ${subject.redirectTo}`);
      }

      const subjectPrompts = new Map();
      for (const { chapter: meta } of subsections(subject)) {
        if (!meta.id || !meta.slug || !meta.title) { schemaErrors.push(`${where}: registry chapter needs id, slug and title`); continue; }
        if (!['planned', 'published'].includes(meta.status)) schemaErrors.push(`${where}/${meta.slug}: bad registry status ${meta.status}`);
        if (meta.status !== 'published') {
          totals.planned += 1;
          gap.plannedChapters.push(`${where}/${meta.slug} (${meta.syllabusStatus || 'no syllabusStatus'}${meta.file ? ', file' : ''})`);
          continue;
        }
        totals.published += 1;
        if (!meta.file) { schemaErrors.push(`${where}/${meta.slug}: published chapter has no file`); continue; }
        const file = path.join(subjectDir, ...meta.file.split('/'));
        if (!fs.existsSync(file)) { schemaErrors.push(`${where}/${meta.slug}: chapter file missing (${meta.file})`); continue; }
        const chapter = read(file);
        if (chapter.id !== meta.id) schemaErrors.push(`${where}/${meta.slug}: id mismatch (${chapter.id} vs ${meta.id})`);
        if (chapter.title !== meta.title) gap.titleDifferences.push(`${where}/${meta.slug}: registry "${meta.title}" / chapter heading "${chapter.title}"`);

        for (const issue of validateChapterRecord(chapter)) schemaErrors.push(`${where}/${meta.slug}: ${issue.message}`);
        reviewTotals[chapter.reviewStatus || 'missing'] = (reviewTotals[chapter.reviewStatus || 'missing'] || 0) + 1;
        if (chapter.reviewStatus === 'draft') gap.draftChapters.push(`${where}/${meta.slug}`);

        const questions = chapter.questions || [];
        totals.questions += questions.length;
        if (questions.length < MIN_QUESTIONS) gap.lowQuestions.push(`${where}/${meta.slug}: ${questions.length}`);
        if (!Array.isArray(chapter.learningOutcomes) || chapter.learningOutcomes.length === 0) gap.chaptersWithoutLearningOutcomes.push(`${where}/${meta.slug}`);

        for (const question of questions) {
          questionTypeTotals[question.type] = (questionTypeTotals[question.type] || 0) + 1;
          if (seenIds.has(question.id)) gap.duplicateIds.push(`${question.id}: ${seenIds.get(question.id)} and ${where}/${meta.slug}`);
          else seenIds.set(question.id, `${where}/${meta.slug}`);
          const key = String(question.prompt || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
          if (key.length >= 12) {
            if (subjectPrompts.has(key)) gap.duplicatePrompts.push(`${where}: ${question.id} duplicates ${subjectPrompts.get(key)}`);
            else subjectPrompts.set(key, question.id);
          }
          if (!question.explanation || String(question.explanation).trim().length === 0) gap.missingExplanations.push(`${where}/${question.id}`);
          else if (String(question.explanation).trim().length < 20) gap.shortExplanations.push(`${where}/${question.id}`);
          if (question.type === 'mcq') {
            const keyed = question.options?.[question.correctIndex];
            if (keyed === undefined || normalizeAnswer(question.answer) !== normalizeAnswer(keyed)) gap.mcqAnswerMismatch.push(`${where}/${question.id}`);
            if (!Array.isArray(question.options) || question.options.length !== 4) gap.mcqAnswerMismatch.push(`${where}/${question.id}: ${question.options?.length || 0} options`);
          }
          if (['mathematics', 'physics'].includes(listed.slug) && question.origin !== 'practice') gap.nonPracticeOrigin.push(`${where}/${question.id}`);
        }

        const figures = chapter.figures || [];
        if (!figures.length) gap.chaptersWithoutFigures.push(`${where}/${meta.slug}`);
        for (let index = 0; index < figures.length; index += 1) {
          const figure = figures[index];
          totals.figures += 1;
          if (!figure.caption && !figure.title) gap.figuresWithoutCaption.push(`${where}/${meta.slug}#${index}`);
          if (!figure.description) gap.figuresWithoutDescription.push(`${where}/${meta.slug}#${index}`);
          if (figure.src) {
            totals.linkedFigures += 1;
            const asset = path.join(process.cwd(), 'public', figure.src.replace(/^\//, ''));
            usedVisuals.add(path.resolve(asset));
            if (!fs.existsSync(asset)) gap.missingFigureFiles.push(`${where}/${meta.slug}#${index}: ${figure.src}`);
          } else {
            gap.unlinkedFigures.push(`${where}/${meta.slug}#${index}: ${figure.caption || figure.title || '(no caption)'}`);
          }
        }
      }
    }
  }
}

// Visual files shipped but never referenced by any chapter figure.
const visualFiles = fs.existsSync(VISUALS) ? walk(VISUALS).filter((file) => file.endsWith('.svg')) : [];
const unreferencedVisuals = visualFiles.filter((file) => !usedVisuals.has(path.resolve(file)));

const registeredFiles = new Set();
for (const board of BOARDS) {
  for (const subjectFile of walk(path.join(ROOT, board)).filter((file) => file.endsWith('subject.json'))) {
    const dir = path.dirname(subjectFile);
    const subject = read(subjectFile);
    for (const { chapter: meta } of subsections(subject)) if (meta.file) registeredFiles.add(path.resolve(dir, ...meta.file.split('/')));
  }
}
const unregisteredFiles = BOARDS.flatMap((board) => walk(path.join(ROOT, board)))
  .filter((file) => file.endsWith('.json') && !['board.json', 'class.json', 'subject.json'].includes(path.basename(file)))
  .filter((file) => !registeredFiles.has(path.resolve(file)));

console.log('=== BoardPrep completeness audit (ICSE, ISC, CBSE) ===');
console.log(`Subjects: ${totals.subjects} | Published chapters: ${totals.published} | Planned: ${totals.planned} | Questions: ${totals.questions}`);
console.log(`Figures: ${totals.figures} (linked ${totals.linkedFigures}, unlinked ${totals.figures - totals.linkedFigures}) | Chapters without figures: ${gap.chaptersWithoutFigures.length}`);
console.log(`Question mix: ${JSON.stringify(questionTypeTotals)}`);
console.log(`Review states: ${JSON.stringify(reviewTotals)}`);
console.log(`Baselines: ${JSON.stringify(baselineTotals)}`);
console.log(`SVG files: ${visualFiles.length}, referenced: ${usedVisuals.size}, unreferenced: ${unreferencedVisuals.length}`);
console.log(`Registered chapter files in tree: ${unregisteredFiles.length} unregistered outside registries`);

const sections = [
  ['Schema or registry errors', schemaErrors],
  ['Pending baselines', gap.pendingBaseline],
  ['Published chapters below 12 questions', gap.lowQuestions],
  ['Chapters with reviewStatus draft', gap.draftChapters],
  ['Figure entries without src', gap.unlinkedFigures],
  ['Figure src paths missing on disk', gap.missingFigureFiles],
  ['Figures without caption/title', gap.figuresWithoutCaption],
  ['Figures without description', gap.figuresWithoutDescription],
  ['Chapters without learning outcomes', gap.chaptersWithoutLearningOutcomes],
  ['Chapters without figures', gap.chaptersWithoutFigures],
  ['Wording differences between registry title and chapter heading', gap.titleDifferences],
  ['Duplicate question ids', gap.duplicateIds],
  ['Duplicate prompts within a subject', gap.duplicatePrompts],
  ['MCQ answer/key or option-count problems', gap.mcqAnswerMismatch],
  ['Missing explanations', gap.missingExplanations],
  ['Short explanations (<20 chars)', gap.shortExplanations],
  ['Non-practice origin in mathematics/physics', gap.nonPracticeOrigin],
  ['Planned chapters', gap.plannedChapters],
  ['Redirects', gap.redirects],
  ['Unreferenced SVG files', unreferencedVisuals.map((file) => path.relative(process.cwd(), file))],
  ['Unregistered chapter files', unregisteredFiles.map((file) => path.relative(ROOT, file))],
];
for (const [title, list] of sections) {
  if (!list.length) continue;
  console.log(`\n--- ${title} (${list.length}) ---`);
  for (const line of list) console.log(`- ${line}`);
}

const errorCount = schemaErrors.length;
console.log(`\nSummary: ${errorCount} schema/registry errors; gaps listed above.`);
process.exitCode = errorCount ? 1 : 0;
