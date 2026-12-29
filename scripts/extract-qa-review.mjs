#!/usr/bin/env node
// Read-only extracts for academic review: descriptive answers and ICSE IX structure.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'src/app/data/boardprep/content');
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

const subjectFile = (rel) => read(`${rel}/subject.json`);
const chapters = (rel) => {
  const s = subjectFile(rel);
  const out = [];
  for (const sec of s.sections || []) for (const g of sec.groups || []) for (const ch of g.chapters || []) {
    if (!ch.file) continue;
    out.push({ meta: ch, rec: read(`${rel}/${ch.file}`) });
  }
  return out;
};

// 1. Descriptive answers for review.
let dump = '';
for (const rel of ['isc/class-12/mathematics', 'icse/class-10/mathematics', 'icse/class-9/mathematics']) {
  for (const { rec } of chapters(rel)) {
    for (const q of rec.questions || []) {
      if (!['long', 'analytical', 'hots', 'problem'].includes(q.type)) continue;
      dump += `\n### ${rel} / ${rec.id} / ${q.id} [${q.type}, ${q.difficulty}, ${q.marks}m]\nP: ${q.prompt}\nA: ${q.answer}\nE: ${q.explanation}\n`;
    }
  }
}
fs.writeFileSync('/tmp/descriptive-answers.txt', dump);

// 2. ICSE IX structure: section titles + key points per chapter.
let outline = '';
for (const { meta, rec } of chapters('icse/class-9/mathematics')) {
  outline += `\n## ${meta.slug} | ${rec.title} | q=${(rec.questions || []).length}\n`;
  for (const s of rec.learn || []) outline += `- learn: ${s.title}\n`;
  for (const b of rec.learn || []) {
    for (const blk of b.blocks || []) {
      if (blk.type === 'bullets') for (const item of blk.items || []) outline += `    * ${item}\n`;
    }
  }
  outline += `keyPoints: ${JSON.stringify(rec.keyPoints || [])}\n`;
}
fs.writeFileSync('/tmp/icse9-outline.txt', outline);
console.log('wrote', dump.length, outline.length);
