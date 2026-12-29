import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..', '..');
const outDir = join(ROOT, 'artifacts', 'samples');
mkdirSync(outDir, { recursive: true });

const board = 'icse';
const classSlug = 'class-9';
const subjectSlug = 'biology';
const chapterSlug = 'the-cell';

const chapterPath = join(ROOT, 'src/app/data/boardprep/content/icse/class-9/biology/chapters', `${chapterSlug}.json`);
const subjectPath = join(ROOT, 'src/app/data/boardprep/content/icse/class-9/biology/subject.json');
const curriculumPath = resolve(ROOT, 'src/lib/boardprepCurriculum.mjs');

console.log('check-cell-path probe paths:');
console.log('  chapterPath:', chapterPath);
console.log('  chapterPath exists:', existsSync(chapterPath));
console.log('  chapterPath length:', existsSync(chapterPath) ? readFileSync(chapterPath, 'utf8').length : null);
console.log('  subjectPath:', subjectPath);
console.log('  subjectPath exists:', existsSync(subjectPath));
console.log('  curriculumPath:', curriculumPath);
console.log('  curriculumPath exists:', existsSync(curriculumPath));
console.log('');

const subjectText = existsSync(subjectPath) ? readFileSync(subjectPath, 'utf8') : null;
let directRegistryMeta = null;
let directPublishedCount = 0;
if (subjectText) {
  const subject = JSON.parse(subjectText);
  for (const section of subject.sections || []) {
    for (const group of section.groups || []) {
      for (const chapter of group.chapters || []) {
        directPublishedCount += 1;
        if (chapter.slug === chapterSlug) {
          directRegistryMeta = chapter;
        }
      }
    }
  }
}
console.log('direct subject.json registry probe:');
console.log('  subject.json readable:', !!subjectText);
console.log('  chapters found in subject.json:', directPublishedCount);
console.log('  the-cell found in subject.json:', !!directRegistryMeta);
console.log('  the-cell entry:', directRegistryMeta);
console.log('');

try {
  const { getPublishedChapters, getChapter } = await import(curriculumPath);
  const curriculumMeta = getPublishedChapters(board, classSlug, subjectSlug).find((m) => m.slug === chapterSlug);
  console.log('curriculum import probe:');
  console.log('  getPublishedChapters loaded:', typeof getPublishedChapters === 'function');
  console.log('  getChapter loaded:', typeof getChapter === 'function');
  console.log('  curriculum published chapters returned for the-cell:', curriculumMeta ? 'found' : 'none');
  console.log('  curriculum meta:', curriculumMeta);

  const result = {
    board,
    classSlug,
    subjectSlug,
    chapterSlug,
    registryFoundInSubjectJson: !!directRegistryMeta,
    registryFoundByCurriculum: !!curriculumMeta,
    chapterPath,
    chapterPathExists: existsSync(chapterPath),
    chapterFileLength: existsSync(chapterPath) ? readFileSync(chapterPath, 'utf8').length : null,
    subjectPath,
    curriculumPath,
    curriculumPathExists: existsSync(curriculumPath),
    chapterResolved: false,
    chapterQuestionCount: 0,
    errors: [],
  };

  if (!curriculumMeta) {
    result.errors.push('No published registry entry for the-cell via curriculum layer');
    if (directRegistryMeta) {
      result.errors.push('Note: the-cell is present in subject.json but not yet published there');
    }
  } else {
    const chapter = getChapter(board, classSlug, subjectSlug, chapterSlug);
    if (!chapter) {
      result.errors.push('getChapter returned null for the-cell');
    } else {
      result.chapterResolved = true;
      result.chapterQuestionCount = (chapter.questions || []).length;
      result.expectedId = curriculumMeta.id;
      result.chapterId = chapter.id;
      result.chapterTitle = chapter.title;
      result.chapterFirstQuestionId = chapter.questions?.[0]?.id;
    }
  }

  writeFileSync(
    join(outDir, 'icse-class-9-biology-the-cell-resolution.json'),
    JSON.stringify(result, null, 2) + '\n',
    'utf8',
  );

  if (result.errors.length) {
    console.error(result.errors.join('\n'));
    process.exit(1);
  }

  console.log('');
  console.log('Sample resolution for icse/class-9/biology/the-cell:');
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.log('curriculum import probe error:', error && (error.code || error.message));
  process.exit(1);
}
