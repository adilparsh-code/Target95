import { getChapter, getPublishedChapters } from '../src/lib/boardprepCurriculum.mjs';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const outDir = join(root, 'artifacts', 'samples');
mkdirSync(outDir, { recursive: true });

const board = 'icse';
const classSlug = 'class-9';
const subjectSlug = 'biology';
const chapterSlug = 'the-cell';

const meta = getPublishedChapters(board, classSlug, subjectSlug).find((m) => m.slug === chapterSlug);

const result = {
  board,
  classSlug,
  subjectSlug,
  chapterSlug,
  registryFound: !!meta,
  chapterResolved: false,
  chapterQuestionCount: 0,
  errors: [],
};

if (!meta) {
  result.errors.push('No published registry entry for the-cell');
} else {
  const chapter = getChapter(board, classSlug, subjectSlug, chapterSlug);
  if (!chapter) {
    result.errors.push('getChapter returned null for the-cell');
  } else {
    result.chapterResolved = true;
    result.chapterQuestionCount = (chapter.questions || []).length;
    result.expectedId = meta.id;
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

console.log(`Sample resolution for icse/class-9/biology/the-cell:`);
console.log(JSON.stringify(result, null, 2));
