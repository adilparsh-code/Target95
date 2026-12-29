import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPublishedChapters } from '../../src/lib/boardprepCurriculum.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..', '..');

console.log('cwd:', process.cwd());
console.log('__dirname:', __dirname);
console.log('ROOT:', ROOT);
console.log('cwd matches ROOT:', process.cwd() === ROOT);

const chapterPath = resolve(ROOT, 'src/app/data/boardprep/content/icse/class-9/biology/chapters/the-cell.json');
console.log('chapterPath:', chapterPath);
console.log('chapterPath exists:', existsSync(chapterPath));
console.log('chapterPath length:', readFileSync(chapterPath, 'utf8').length);

const registry = getPublishedChapters('icse', 'class-9', 'biology');
console.log('registry size:', registry.length);
console.log('the-cell meta:', registry.find((m) => m.slug === 'the-cell'));

const recovered = JSON.parse(readFileSync(chapterPath, 'utf8'));
console.log('recovered title:', recovered.title);
console.log('recovered questions:', recovered.questions.length);
console.log('recovered first question:', recovered.questions[0].id, recovered.questions[0].prompt.slice(0, 60));

console.log('sample explicit loader probe complete');
