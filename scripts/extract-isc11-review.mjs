#!/usr/bin/env node
// Read-only compact dump of ISC XI Mathematics chapters for academic review.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'src/app/data/boardprep/content/isc/class-11/mathematics');
const subject = JSON.parse(fs.readFileSync(path.join(ROOT, 'subject.json'), 'utf8'));
const only = process.argv.slice(2);
let out = '';
for (const sec of subject.sections) for (const g of sec.groups) for (const ch of g.chapters) {
  if (only.length && !only.includes(ch.slug)) continue;
  const rec = JSON.parse(fs.readFileSync(path.join(ROOT, ch.file), 'utf8'));
  out += `\n\n######## ${ch.slug} :: ${rec.title}\n`;
  for (const s of rec.learn || []) {
    out += `\n== ${s.title}\n`;
    for (const b of s.blocks || []) {
      if (b.type === 'bullets') for (const i of b.items) out += `* ${i}\n`;
      else if (b.type === 'table') out += `TABLE ${b.caption}: ${JSON.stringify(b.rows)}\n`;
      else if (b.type === 'examples') for (const e of b.items) out += `EX: ${e.text} || ${e.note}\n`;
      else if (b.type === 'terms') for (const t of b.items) out += `T: ${t.term} = ${t.meaning}\n`;
    }
  }
  out += `\nKEY: ${JSON.stringify(rec.keyPoints)}\n`;
  for (const q of rec.questions || []) {
    out += `\n[${q.id}] ${q.type}/${q.difficulty}/${q.marks}m\nQ: ${q.prompt}\n`;
    if (q.options) out += `O: ${JSON.stringify(q.options)} key=${q.correctIndex}\n`;
    out += `A: ${q.answer}\nE: ${q.explanation}\n`;
  }
}
fs.writeFileSync('artifacts/qa/isc11-review.txt', out);
console.log(out.length);
