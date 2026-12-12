#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CONTENT_ROOT = path.join(ROOT, 'src/app/data/boardprep/content/icse');
const CLASSES = ['class-9', 'class-10'];
const errors = [];
const seenChapterIds = new Map();
const seenQuestionIds = new Map();
const totals = { classes: 0, registryChapters: 0, uniqueContentFiles: 0, questions: 0, languageLessons: 0, literatureLessons: 0 };

function fail(message) { errors.push(message); }
function walk(value, callback) {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) return value.forEach((item) => walk(item, callback));
  callback(value);
  for (const child of Object.values(value)) walk(child, callback);
}
function flatten(subject) {
  const rows = [];
  for (const section of subject.sections || []) {
    for (const group of section.groups || []) {
      for (const chapter of group.chapters || []) rows.push({ chapter, section: section.slug });
    }
  }
  return rows;
}

for (const classSlug of CLASSES) {
  const subjectPath = path.join(CONTENT_ROOT, classSlug, 'english', 'subject.json');
  if (!fs.existsSync(subjectPath)) { fail(`Missing English subject registry: ${subjectPath}`); continue; }
  totals.classes += 1;
  let subject;
  try { subject = JSON.parse(fs.readFileSync(subjectPath, 'utf8')); }
  catch (error) { fail(`Invalid JSON in ${subjectPath}: ${error.message}`); continue; }
  if (subject.board !== 'icse' || subject.classSlug !== classSlug || subject.subjectSlug !== 'english') {
    fail(`Incorrect registry identity in ${subjectPath}`);
  }

  const entries = flatten(subject);
  const ids = new Set();
  const slugs = new Set();
  const paths = new Set();
  const literature = entries.filter(({ section }) => section === 'literature');
  const language = entries.filter(({ section }) => section === 'language');
  totals.languageLessons += language.length;
  totals.literatureLessons += literature.length;
  const expectedLiterature = 11;
  if (literature.length !== expectedLiterature) fail(`${classSlug}: expected ${expectedLiterature} Literature entries, found ${literature.length}`);
  if (!language.some(({ chapter }) => chapter.slug === 'integrated-paper-1-mock')) {
    fail(`${classSlug}: missing integrated Paper 1 mock registry entry`);
  }

  for (const { chapter, section } of entries) {
    totals.registryChapters += 1;
    if (!chapter.id || !chapter.slug || !chapter.file) {
      fail(`${classSlug}: registry entry is missing id, slug or file (${chapter.title || 'untitled'})`);
      continue;
    }
    if (ids.has(chapter.id)) fail(`${classSlug}: duplicate registry chapter id ${chapter.id}`);
    ids.add(chapter.id);
    if (slugs.has(chapter.slug)) fail(`${classSlug}: duplicate registry chapter slug ${chapter.slug}`);
    slugs.add(chapter.slug);
    if (chapter.status !== 'draft' && !(classSlug === 'class-9' && chapter.slug === 'julius-caesar-acts-1-2' && section === 'literature')) {
      fail(`${classSlug}/${chapter.slug}: unreviewed English content must remain draft`);
    }
    if (!Array.isArray(chapter.examYears) || !chapter.examYears.includes(2027)) {
      fail(`${classSlug}/${chapter.slug}: expected explicit 2027 scope metadata`);
    }

    const filePath = path.resolve(path.dirname(subjectPath), chapter.file);
    if (!filePath.startsWith(path.dirname(subjectPath) + path.sep)) {
      fail(`${classSlug}/${chapter.slug}: chapter path escapes the English content directory`);
      continue;
    }
    if (!fs.existsSync(filePath)) { fail(`${classSlug}/${chapter.slug}: missing chapter file ${chapter.file}`); continue; }
    const relative = path.relative(ROOT, filePath);
    if (paths.has(relative)) continue; // integrated mock intentionally shares its host lesson file
    paths.add(relative);
    let lesson;
    try { lesson = JSON.parse(fs.readFileSync(filePath, 'utf8')); }
    catch (error) { fail(`${relative}: invalid JSON: ${error.message}`); continue; }
    if (lesson.id !== chapter.id) fail(`${relative}: lesson id ${lesson.id} does not match registry id ${chapter.id}`);
    if (lesson.reviewStatus !== 'draft') fail(`${relative}: unreviewed lesson must have reviewStatus=draft`);
    if (seenChapterIds.has(lesson.id)) fail(`Duplicate lesson id ${lesson.id}: ${seenChapterIds.get(lesson.id)} and ${relative}`);
    else seenChapterIds.set(lesson.id, relative);

    const questions = Array.isArray(lesson.questions) ? lesson.questions : [];
    totals.questions += questions.length;
    if (questions.length < 1) fail(`${relative}: lesson has no practice questions`);
    const questionIds = new Set();
    for (const question of questions) {
      if (!question.id) { fail(`${relative}: question without an id`); continue; }
      if (questionIds.has(question.id)) fail(`${relative}: duplicate local question id ${question.id}`);
      questionIds.add(question.id);
      if (seenQuestionIds.has(question.id)) fail(`Duplicate question id ${question.id}: ${seenQuestionIds.get(question.id)} and ${relative}`);
      else seenQuestionIds.set(question.id, relative);
      if (typeof question.prompt !== 'string' || !question.prompt.trim()) fail(`${relative}/${question.id}: missing prompt`);
      if (typeof question.answer !== 'string' || !question.answer.trim()) fail(`${relative}/${question.id}: missing answer`);
      if (typeof question.explanation !== 'string' || !question.explanation.trim()) fail(`${relative}/${question.id}: missing explanation`);
      if (Array.isArray(question.options)) {
        if (!Number.isInteger(question.correctIndex) || question.correctIndex < 0 || question.correctIndex >= question.options.length) {
          fail(`${relative}/${question.id}: correctIndex is outside the options array`);
        }
      }
    }
    walk(lesson, (value) => {
      if (value.type === 'placeholder' || value.status === 'coming-soon') fail(`${relative}: placeholder content detected`);
    });
  }
  totals.uniqueContentFiles += paths.size;
}

if (errors.length) {
  console.error('ICSE English content validation failed:\n' + errors.map((item) => `- ${item}`).join('\n'));
  process.exit(1);
}
console.log(`ICSE English content valid: ${JSON.stringify(totals)}`);
