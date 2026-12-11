#!/usr/bin/env node
// Strict structural + question-bank report for a chosen set of subject folders.
// Usage: node scripts/audit-boardprep-strict.mjs <relative-subject-dir> [...]
import fs from 'node:fs';
import path from 'node:path';
import { validateChapterRecord } from '../src/lib/boardprepContentSchema.mjs';

const root = path.join(process.cwd(), 'src/app/data/boardprep/content');
const targets = process.argv.slice(2);
let hasFailures = false;

for (const target of targets) {
  const dir = path.join(root, target, 'chapters');
  if (!fs.existsSync(dir)) { console.log(`\n== ${target}: NO chapters dir`); continue; }
  console.log(`\n== ${target}`);
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    const basic = validateChapterRecord(data);
    const strict = validateChapterRecord(data, { requireLearningOutcomes: true, strictMcq: true, expectedQuestions: 22 });
    const types = {};
    const keys = [0, 0, 0, 0];
    const seen = new Map();
    const dupPrompts = [];
    for (const q of data.questions || []) {
      types[q.type] = (types[q.type] || 0) + 1;
      if (q.type === 'mcq') keys[q.correctIndex] = (keys[q.correctIndex] || 0) + 1;
      const norm = String(q.prompt || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if (seen.has(norm)) dupPrompts.push(q.id); else seen.set(norm, q.id);
    }
    console.log(
      `${file.padEnd(46)} q=${String((data.questions || []).length).padEnd(3)} types=${JSON.stringify(types).padEnd(52)} keys=${keys.join('/')} basic=${basic.length === 0 ? 'PASS' : 'FAIL(' + basic.length + ')'} strict=${strict.length === 0 ? 'PASS' : 'FAIL(' + strict.length + ')'} dupPrompts=${dupPrompts.length} review=${data.reviewStatus}`
    );
    if (basic.length || strict.length) hasFailures = true;
    if (basic.length) for (const issue of basic.slice(0, 6)) console.log('   -', issue.code, issue.message);
  }
}

if (hasFailures) process.exitCode = 1;
