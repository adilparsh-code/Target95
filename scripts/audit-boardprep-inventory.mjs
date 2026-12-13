#!/usr/bin/env node
// Read-only inventory of the BoardPrep content tree.
// Counts what is registered, what has a backing file, what is published and what
// the question bank actually contains. Never writes to the content tree.
import fs from 'node:fs';
import path from 'node:path';
import { validateChapterRecord, countQuestionsByType } from '../src/lib/boardprepContentSchema.mjs';

const root = path.join(process.cwd(), 'src/app/data/boardprep/content');
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const exists = (file) => fs.existsSync(file);
const dirs = (folder) => (exists(folder) ? fs.readdirSync(folder, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : []);

function chaptersOf(subject) {
  return (subject?.sections || []).flatMap((section) =>
    (section.groups || []).flatMap((group) => group.chapters || []));
}

const report = { generatedAt: new Date().toISOString(), boards: [] };

for (const boardSlug of dirs(root)) {
  const boardFile = path.join(root, boardSlug, 'board.json');
  if (!exists(boardFile)) continue;
  const board = readJson(boardFile);
  const boardReport = { board: boardSlug, name: board.name, classes: [] };
  for (const classInfo of board.classes || []) {
    const classDir = path.join(root, boardSlug, classInfo.slug);
    const classFile = path.join(classDir, 'class.json');
    const classData = exists(classFile) ? readJson(classFile) : { subjects: [] };
    const classReport = { class: classInfo.slug, label: classInfo.label, subjects: [] };

    for (const entry of classData.subjects || []) {
      const subjectDir = path.join(classDir, entry.slug);
      const subjectFile = path.join(subjectDir, 'subject.json');
      const subject = exists(subjectFile) ? readJson(subjectFile) : null;
      const chapters = chaptersOf(subject);
      const registeredFiles = new Set();
      const problems = [];
      let published = 0; let draft = 0; let planned = 0; let other = 0;
      let missingFile = 0;
      const statusMix = {};
      const chaptersOut = [];

      for (const chapter of chapters) {
        const rel = chapter.file ? path.join(subjectDir, ...chapter.file.split('/')) : null;
        const present = rel ? exists(rel) : false;
        if (rel) registeredFiles.add(path.resolve(rel));
        if (!chapter.file) { problems.push({ code: 'chapter.no-file', chapter: chapter.slug, detail: 'No file path in registry.' }); }
        else if (!present) { missingFile += 1; problems.push({ code: 'chapter.missing-file', chapter: chapter.slug, detail: chapter.file }); }
        statusMix[chapter.status || 'unset'] = (statusMix[chapter.status || 'unset'] || 0) + 1;
        if (chapter.status === 'published') published += 1;
        else if (chapter.status === 'draft') draft += 1;
        else if (chapter.status === 'planned') planned += 1;
        else other += 1;

        const row = {
          slug: chapter.slug,
          title: chapter.title,
          status: chapter.status || null,
          syllabusStatus: chapter.syllabusStatus || null,
          file: chapter.file || null,
          fileExists: present,
          questions: 0,
          types: {},
          schemaIssues: 0,
          schemaIssueCodes: [],
          learningOutcomes: false,
          assessment: false,
          reviewStatus: null,
        };

        if (present) {
          try {
            const data = readJson(rel);
            row.questions = Array.isArray(data.questions) ? data.questions.length : 0;
            row.types = countQuestionsByType(data);
            row.learningOutcomes = Array.isArray(data.learningOutcomes) && data.learningOutcomes.length > 0;
            row.assessment = Boolean(data.assessment);
            row.reviewStatus = data.reviewStatus || null;
            const issues = validateChapterRecord(data, { strictMcq: false });
            row.schemaIssues = issues.length;
            row.schemaIssueCodes = [...new Set(issues.map((i) => i.code))].slice(0, 8);
            if (issues.length) problems.push({ code: 'chapter.schema', chapter: chapter.slug, detail: `${issues.length} issue(s): ${row.schemaIssueCodes.join(', ')}` });
          } catch (error) {
            row.parseError = String(error.message);
            problems.push({ code: 'chapter.parse-error', chapter: chapter.slug, detail: String(error.message) });
          }
        }
        chaptersOut.push(row);
      }

      // Files on disk that no registry entry points at.
      const chaptersDir = path.join(subjectDir, 'chapters');
      const orphanFiles = [];
      const walk = (dir) => {
        if (!exists(dir)) return;
        for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, item.name);
          if (item.isDirectory()) walk(full);
          else if (item.name.endsWith('.json') && item.name !== 'subject.json' && !registeredFiles.has(path.resolve(full))) orphanFiles.push(path.relative(subjectDir, full));
        }
      };
      walk(subjectDir);

      const questions = chaptersOut.reduce((sum, c) => sum + c.questions, 0);
      const mcq = chaptersOut.reduce((sum, c) => sum + (c.types.mcq || 0), 0);
      classReport.subjects.push({
        subject: entry.slug,
        title: entry.title,
        subjectJsonExists: Boolean(subject),
        syllabusBaselines: subject?.syllabusBaselines || [],
        registeredChapters: chapters.length,
        published,
        draft,
        planned,
        other,
        statusMix,
        missingFile,
        chaptersWithContent: chaptersOut.filter((c) => c.fileExists).length,
        questions,
        mcqs: mcq,
        chaptersWithOutcomes: chaptersOut.filter((c) => c.learningOutcomes).length,
        chaptersWithAssessment: chaptersOut.filter((c) => c.assessment).length,
        chaptersWithSchemaIssues: chaptersOut.filter((c) => c.schemaIssues > 0).length,
        orphanFiles,
        problems,
        chapters: chaptersOut,
      });
    }
    boardReport.classes.push(classReport);
  }
  report.boards.push(boardReport);
}

const totals = { subjects: 0, subjectsWithData: 0, registered: 0, published: 0, draft: 0, planned: 0, withContent: 0, questions: 0, mcqs: 0, missingFiles: 0, schemaBad: 0, orphans: 0 };
for (const board of report.boards) for (const cls of board.classes) for (const s of cls.subjects) {
  totals.subjects += 1;
  if (s.subjectJsonExists && s.registeredChapters) totals.subjectsWithData += 1;
  totals.registered += s.registeredChapters;
  totals.published += s.published;
  totals.draft += s.draft;
  totals.planned += s.planned;
  totals.withContent += s.chaptersWithContent;
  totals.questions += s.questions;
  totals.mcqs += s.mcqs;
  totals.missingFiles += s.missingFile;
  totals.schemaBad += s.chaptersWithSchemaIssues;
  totals.orphans += s.orphanFiles.length;
}
report.totals = totals;

const artifactsDir = path.join(process.cwd(), 'artifacts');
// The script must work from a clean checkout where no generated output folder exists.
fs.mkdirSync(artifactsDir, { recursive: true });
fs.writeFileSync(path.join(artifactsDir, 'boardprep-inventory.json'), JSON.stringify(report, null, 2));

const scope = new Set(['icse', 'isc']);
const rows = [];
for (const board of report.boards.filter((b) => scope.has(b.board))) for (const cls of board.classes) for (const s of cls.subjects) {
  rows.push(`| ${board.board.toUpperCase()} | ${cls.label} | ${s.title} | ${s.subjectJsonExists ? 'yes' : 'NO'} | ${s.registeredChapters} | ${s.published} | ${s.draft} | ${s.planned} | ${s.questions} | ${s.mcqs} | ${s.missingFile} | ${s.chaptersWithSchemaIssues} | ${s.orphanFiles.length} |`);
}
console.log(JSON.stringify(totals, null, 2));
console.log('\n| Board | Class | Subject | subject.json | Registered | Published | Draft | Planned | Questions | MCQs | Missing files | Schema failing | Orphan files |');
console.log('|---|---|---|---|---|---|---|---|---|---|---|---|---|');
console.log(rows.join('\n'));
