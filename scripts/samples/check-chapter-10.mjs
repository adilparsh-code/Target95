import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..', '..');
const slug = 'economic-importance-of-bacteria-and-fungi';
const chapterPath = join(ROOT, 'src/app/data/boardprep/content/icse/class-9/biology/chapters', `${slug}.json`);

console.log('chapter 10 pre-flight probe:');
console.log('  ROOT:', ROOT);
console.log('  chapterPath:', chapterPath);
console.log('  chapterPath exists:', existsSync(chapterPath));
if (existsSync(chapterPath)) {
  const text = readFileSync(chapterPath, 'utf8');
  const parsed = JSON.parse(text);
  console.log('  chapterPath length:', text.length);
  console.log('  id:', parsed.id);
  console.log('  title:', parsed.title);
  console.log('  questions:', parsed.questions?.length);
  console.log('  first question:', parsed.questions?.[0]?.id);
} else {
  console.log('  chapterPath NOT present yet — expected before authoring economic-importance-of-bacteria-and-fungi.json');
}
console.log('chapter 10 pre-flight probe complete');
