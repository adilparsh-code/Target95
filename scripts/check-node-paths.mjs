import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const chapterPath = resolve(ROOT, 'src/app/data/boardprep/content/icse/class-9/biology/chapters/the-cell.json');

console.log('cwd:', process.cwd());
console.log('__dirname:', __dirname);
console.log('ROOT:', ROOT);
console.log('cwd === ROOT:', process.cwd() === ROOT);
console.log('cwd resolved realpath:', resolve(process.cwd(), '.'));
console.log('__dirname resolved realpath:', resolve(__dirname, '.'));
console.log('ROOT resolved realpath:', resolve(ROOT, '.'));
console.log('');
console.log('stat scripts dir:');
try {
  const s = statSync(resolve(__dirname, '.'));
  console.log('  isFile:', s.isFile());
  console.log('  isDirectory:', s.isDirectory());
  console.log('  size:', s.size);
  console.log('  dev:', s.dev);
  console.log('  ino:', s.ino);
} catch (error) {
  console.log('  stat error:', error.code, error.message);
}
console.log('');
console.log('readdir scripts/ (first 40):');
try {
  for (const name of readdirSync(resolve(__dirname, '.')).slice(0, 40)) {
    console.log('  scripts/', name);
  }
} catch (error) {
  console.log('  readdir error:', error.code, error.message);
}
console.log('');
console.log('readdir workspace root (first 40):');
try {
  for (const name of readdirSync(resolve(__dirname, '..')).slice(0, 40)) {
    console.log('  workspace/', name);
  }
} catch (error) {
  console.log('  readdir error:', error.code, error.message);
}
console.log('');
console.log('readdir /workspace/chats/e416fc825b754c70b52799ac (first 40):');
try {
  for (const name of readdirSync('/workspace/chats/e416fc825b754c70b52799ac').slice(0, 40)) {
    console.log('  /workspace/chats/e416fc825b754c70b52799ac/', name);
  }
} catch (error) {
  console.log('  readdir error:', error.code, error.message);
}
console.log('');
console.log('chapterPath exists from ROOT:', existsSync(chapterPath));
console.log('chapterPath length:', existsSync(chapterPath) ? readFileSync(chapterPath, 'utf8').length : 'missing');
console.log('check node-paths done');
