import { getPublishedChapters } from '../../src/lib/boardprepCurriculum.mjs';
import { validateChapterRecord } from '../../src/lib/boardprepContentSchema.mjs';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..', '..');
const slug = 'the-cell';
const chapterFile = resolve(ROOT, 'src/app/data/boardprep/content/icse/class-9/biology/chapters', `${slug}.json`);

console.log('dirname:', __dirname);
console.log('ROOT:', ROOT);
console.log('resolved path:', chapterFile);
console.log('file exists:', existsSync(chapterFile));

const recovered = JSON.parse(readFileSync(chapterFile, 'utf8'));

const registry = getPublishedChapters('icse', 'class-9', 'biology');
const meta = registry.find((m) => m.slug === slug);

const issues = validateChapterRecord(recovered, {
  expectedQuestions: 12,
  requireLearningOutcomes: true,
  requireAssessment: true,
  strictMcq: true,
});

console.log('recovered the-cell');
console.log('  registry entry present:', !!meta);
console.log('  registry status:', meta?.status ?? 'missing');
console.log('  schema issues:', issues.length);
if (issues.length) {
  issues.forEach((i) => console.log(`    [${i.level}] ${i.code}: ${i.message}`));
}
console.log('  questions:', recovered.questions.length);
console.log('  first question id:', recovered.questions[0]?.id);
console.log('  first question prompt:', recovered.questions[0]?.prompt);
console.log('  first question answer:', recovered.questions[0]?.answer);
console.log('recovered check complete');
