#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { QUESTION_TYPES as SHARED_QUESTION_TYPES } from '../src/lib/boardprepContentSchema.mjs';

const ROOT = process.cwd();
const CONTENT_ROOT = path.join(ROOT, 'src/app/data/boardprep/content/icse');
const CLASSES = ['class-9', 'class-10'];
const errors = [];
// 2027 prescribed Literature entries verified against the CISCE English (01) syllabus
// and Appendix I. The author is part of the check so a wrong attribution fails CI.
const PRESCRIBED_LITERATURE = {
  'class-9': {
    'julius-caesar-acts-1-2': 'William Shakespeare',
    'bonku-babus-friend': 'Satyajit Ray',
    'oliver-asks-for-more': 'Charles Dickens',
    'the-model-millionaire': 'Oscar Wilde',
    'the-home-coming': 'Rabindranath Tagore',
    'the-boy-who-broke-the-bank': 'Ruskin Bond',
    'the-night-mail': 'W. H. Auden',
    'skimbleshanks-the-railway-cat': 'T. S. Eliot',
    'i-remember-i-remember': 'Thomas Hood',
    'a-doctors-journal-entry-for-august-6-1945': 'Vikram Seth',
    'a-work-of-artifice': 'Marge Piercy',
  },
  'class-10': {
    'julius-caesar-acts-3-5': 'William Shakespeare',
    'with-the-photographer': 'Stephen Leacock',
    'the-elevator': 'William Sleator',
    'the-girl-who-can': 'Ama Ata Aidoo',
    'the-pedestrian': 'Ray Bradbury',
    'the-last-lesson': 'Alphonse Daudet',
    'haunted-houses': 'H. W. Longfellow',
    'the-glove-and-the-lions': 'Leigh Hunt',
    'when-great-trees-fall': 'Maya Angelou',
    'a-considerable-speck': 'Robert Frost',
    'the-power-of-music': 'Sukumar Ray',
  },
};
const REQUIRED_LANGUAGE_SLUGS = ['integrated-paper-1-mock', 'notice-and-email-writing', 'vocabulary-and-summary-writing'];
const MIN_QUESTION_COUNTS = {
  'class-9': { literature: 7, 'julius-caesar-acts-1-2': 20, 'bonku-babus-friend': 10 },
  'class-10': { literature: 7, 'julius-caesar-acts-3-5': 20 },
};
const FULL_PASSAGE_WORD_BAND = { min: 450, max: 550 };
const QUESTION_TYPES = new Set(SHARED_QUESTION_TYPES);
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

const CLASS_X_AI_REVIEW_PATH = path.join(CONTENT_ROOT, 'class-10', 'english', 'ai-review.json');
let classXAiReview = null;
try {
  classXAiReview = JSON.parse(fs.readFileSync(CLASS_X_AI_REVIEW_PATH, 'utf8'));
} catch (error) {
  fail(`Missing or invalid Class X AI review manifest: ${error.message}`);
}
const aiApprovedModuleIds = new Set(classXAiReview?.approvedModuleIds || []);
if (
  classXAiReview?.status !== 'approved_for_controlled_preview'
  || classXAiReview?.releaseScope !== 'controlled_preview_only'
  || classXAiReview?.reviewer?.id !== 'gpt-6'
  || classXAiReview?.reviewer?.credentialedICSEEnglishTeacher !== false
  || classXAiReview?.humanTeacherSignoff !== false
  || classXAiReview?.productionReleaseApproved !== false
) {
  fail('Class X AI review manifest must explicitly identify AI-only controlled-Preview approval and no human/Production sign-off.');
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
  if (classSlug === 'class-10') {
    const registeredIds = new Set(entries.map(({ chapter }) => chapter.id));
    const missingApproval = [...registeredIds].filter((id) => !aiApprovedModuleIds.has(id));
    const unregisteredApproval = [...aiApprovedModuleIds].filter((id) => !registeredIds.has(id));
    if (aiApprovedModuleIds.size !== entries.length || missingApproval.length || unregisteredApproval.length) {
      fail(`class-10: AI review manifest must exactly cover all registered modules (missing: ${missingApproval.join(', ') || 'none'}; unregistered: ${unregisteredApproval.join(', ') || 'none'}).`);
    }
    const moduleReviewIds = new Set((classXAiReview?.moduleReviews || []).map((item) => item.id));
    if (!Array.isArray(classXAiReview?.moduleReviews) || moduleReviewIds.size !== entries.length
      || [...registeredIds].some((id) => !moduleReviewIds.has(id))) {
      fail('class-10: AI review manifest must contain one unique chapter-level review record per module.');
    }
  }
  const ids = new Set();
  const slugs = new Set();
  const paths = new Set();
  const literature = entries.filter(({ section }) => section === 'literature');
  const language = entries.filter(({ section }) => section === 'language');
  totals.languageLessons += language.length;
  totals.literatureLessons += literature.length;
  const expectedLiterature = 11;
  if (literature.length !== expectedLiterature) fail(`${classSlug}: expected ${expectedLiterature} Literature entries, found ${literature.length}`);
  for (const slug of REQUIRED_LANGUAGE_SLUGS) {
    if (!language.some(({ chapter }) => chapter.slug === slug)) fail(`${classSlug}: missing required Language module ${slug}`);
  }
  const prescribed = PRESCRIBED_LITERATURE[classSlug];
  for (const { chapter } of literature) {
    const expectedAuthor = prescribed[chapter.slug];
    if (!expectedAuthor) fail(`${classSlug}: Literature entry ${chapter.slug} is not in the verified 2027 list`);
    else if (chapter.author !== expectedAuthor) fail(`${classSlug}/${chapter.slug}: author ${chapter.author} does not match verified author ${expectedAuthor}`);
  }
  for (const slug of Object.keys(prescribed)) {
    if (!literature.some(({ chapter }) => chapter.slug === slug)) fail(`${classSlug}: prescribed 2027 Literature entry ${slug} is not registered`);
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
    const aiApprovedForPreview = classSlug === 'class-10' && aiApprovedModuleIds.has(chapter.id);
    const expectedStatus = aiApprovedForPreview ? 'published' : 'draft';
    if (chapter.status !== expectedStatus) {
      fail(`${classSlug}/${chapter.slug}: expected status ${expectedStatus} under the current academic review gate`);
    }
    if (typeof chapter.blurb !== 'string' || chapter.blurb.length < 40 || !/[.!?]$/.test(chapter.blurb)) {
      fail(`${classSlug}/${chapter.slug}: registry blurb is missing, truncated or incomplete`);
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
    if (paths.has(relative)) { fail(`${classSlug}/${chapter.slug}: shares the chapter file ${chapter.file} with another registry entry`); continue; }
    paths.add(relative);
    let lesson;
    try { lesson = JSON.parse(fs.readFileSync(filePath, 'utf8')); }
    catch (error) { fail(`${relative}: invalid JSON: ${error.message}`); continue; }
    if (lesson.id !== chapter.id) fail(`${relative}: lesson id ${lesson.id} does not match registry id ${chapter.id}`);
    if (chapter.status !== lesson.reviewStatus) fail(`${relative}: registry status ${chapter.status} does not match lesson reviewStatus ${lesson.reviewStatus}`);
    if (aiApprovedForPreview) {
      const review = lesson.aiReview;
      if (
        review?.reviewerId !== classXAiReview?.reviewer?.id
        || review?.reviewDate !== classXAiReview?.reviewDate
        || review?.decision !== 'approved_for_controlled_preview'
        || review?.humanTeacherSignoff !== false
      ) {
        fail(`${relative}: published Class X lesson is missing matching AI-only controlled-Preview review metadata`);
      }
    } else if (lesson.reviewStatus !== 'draft') {
      fail(`${relative}: unreviewed English lesson must have reviewStatus=draft`);
    }
    if (section === 'language' && (!Array.isArray(lesson.vocabulary) || lesson.vocabulary.length < 4)) {
      fail(`${relative}: language lesson needs at least four vocabulary entries`);
    }
    if (!Array.isArray(lesson.learn) || lesson.learn.length < 2) {
      fail(`${relative}: lesson has fewer than two learning sections`);
    }
    if (!Array.isArray(lesson.learningOutcomes) || lesson.learningOutcomes.length < 3) {
      fail(`${relative}: lesson needs at least three learning outcomes`);
    }
    if (seenChapterIds.has(lesson.id)) fail(`Duplicate lesson id ${lesson.id}: ${seenChapterIds.get(lesson.id)} and ${relative}`);
    else seenChapterIds.set(lesson.id, relative);

    const questions = Array.isArray(lesson.questions) ? lesson.questions : [];
    totals.questions += questions.length;
    if (questions.length < 1) fail(`${relative}: lesson has no practice questions`);
    if (section === 'literature') {
      const minimum = Math.max(
        MIN_QUESTION_COUNTS[classSlug].literature,
        MIN_QUESTION_COUNTS[classSlug][chapter.slug] || 0,
      );
      if (questions.length < minimum) {
        fail(`${relative}: literature question bank has ${questions.length}; minimum is ${minimum} for this chapter`);
      }
      if (!Array.isArray(lesson.examFocus) || lesson.examFocus.length < 3) {
        fail(`${relative}: literature lesson needs at least three exam-focus prompts`);
      }
    }
    if (chapter.slug === 'integrated-paper-1-mock') {
      const passageText = (lesson.learn || []).flatMap((part) => part.blocks || [])
        .filter((block) => block.type === 'paragraph')
        .map((block) => block.text)
        .find((text) => typeof text === 'string' && text.startsWith('Original unseen prose passage'));
      if (passageText) {
        const passageBody = passageText.replace(/^[^\r\n]*(?:\r?\n)+/, '');
        const wordCount = passageBody.trim().split(/\s+/).filter(Boolean).length;
        if (wordCount < FULL_PASSAGE_WORD_BAND.min || wordCount > FULL_PASSAGE_WORD_BAND.max) {
          fail(`${relative}: unseen mock passage has ${wordCount} words; expected ${FULL_PASSAGE_WORD_BAND.min}-${FULL_PASSAGE_WORD_BAND.max}`);
        }
      }
      const timeLabel = (lesson.overview?.facts || []).find((fact) => fact.label === 'Suggested time')?.value || '';
      if (!/2 hours/i.test(timeLabel)) fail(`${relative}: full Paper 1 mock must state a two-hour practice sitting`);
    }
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
      if (typeof question.type !== 'string' || !QUESTION_TYPES.has(question.type)) {
        fail(`${relative}/${question.id}: question type ${JSON.stringify(question.type)} is not a supported value`);
      }
      if (!Number.isInteger(question.marks) || question.marks < 1 || question.marks > 20) {
        fail(`${relative}/${question.id}: marks must be an integer between 1 and 20`);
      }
      if (typeof question.prompt !== 'string' || question.prompt.length < 8) fail(`${relative}/${question.id}: prompt is too short to be a question`);
      if (Array.isArray(question.options)) {
        if (!Number.isInteger(question.correctIndex) || question.correctIndex < 0 || question.correctIndex >= question.options.length) {
          fail(`${relative}/${question.id}: correctIndex is outside the options array`);
        } else if (question.answer !== question.options[question.correctIndex]) {
          fail(`${relative}/${question.id}: answer does not match the option at correctIndex`);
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
