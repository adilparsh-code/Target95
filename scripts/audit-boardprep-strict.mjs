#!/usr/bin/env node
// Strict structural + question-bank report for a chosen set of subject folders.
// Usage: node scripts/audit-boardprep-strict.mjs <relative-subject-dir> [...]
import fs from 'node:fs';
import path from 'node:path';
import { validateChapterRecord } from '../src/lib/boardprepContentSchema.mjs';

const root = path.join(process.cwd(), 'src/app/data/boardprep/content');
const targets = process.argv.slice(2);
let hasFailures = false;

if (targets.length === 0) {
  console.error('Usage: node scripts/audit-boardprep-strict.mjs <relative-subject-dir> [...]');
  process.exit(2);
}

for (const target of targets) {
  const dir = path.resolve(root, target, 'chapters');
  const rootPrefix = root + path.sep;
  if (!dir.startsWith(rootPrefix)) {
    console.error(`Refusing target outside BoardPrep content root: ${target}`);
    hasFailures = true;
    continue;
  }
  if (!fs.existsSync(dir)) {
    console.error(`\n== ${target}: NO chapters dir`);
    hasFailures = true;
    continue;
  }
  console.log(`\n== ${target}`);
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    let data;
    try {
      data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    } catch (error) {
      console.error(`\n${file}: invalid JSON: ${error.message}`);
      hasFailures = true;
      continue;
    }

    const basic = validateChapterRecord(data);
    const strict = validateChapterRecord(data, {
      requireLearningOutcomes: true,
      strictMcq: true,
      expectedQuestions: 22,
    });
    const types = {};
    const keys = [0, 0, 0, 0];
    const seen = new Map();
    const dupPrompts = [];
    for (const q of data.questions || []) {
      types[q.type] = (types[q.type] || 0) + 1;
      if (q.type === 'mcq' && Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < keys.length) {
        keys[q.correctIndex] = (keys[q.correctIndex] || 0) + 1;
      }
      const norm = String(q.prompt || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if (seen.has(norm)) dupPrompts.push(q.id); else seen.set(norm, q.id);
    }
    const failed = basic.length > 0 || strict.length > 0 || dupPrompts.length > 0;
    console.log(
      `${file.padEnd(46)} q=${String((data.questions || []).length).padEnd(3)} types=${JSON.stringify(types).padEnd(52)} keys=${keys.join('/')} basic=${basic.length === 0 ? 'PASS' : 'FAIL(' + basic.length + ')'} strict=${strict.length === 0 ? 'PASS' : 'FAIL(' + strict.length + ')'} dupPrompts=${dupPrompts.length} review=${data.reviewStatus}`
    );
    if (failed) hasFailures = true;
    for (const issue of [...basic, ...strict].slice(0, 12)) console.error('   -', issue.code, issue.message);
    for (const duplicate of dupPrompts) console.error('   - duplicate prompt for question', duplicate);
  }
}

if (hasFailures) process.exitCode = 1;
