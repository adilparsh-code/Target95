#!/usr/bin/env node
// Read-only QA inventory for the CISCE Mathematics bank.
// Prints: unregistered chapter files, per-chapter content stats, ICSE IX field gaps.

import fs from 'node:fs';
import path from 'node:path';
import { getBoards, getSubjects, getAllChapterMetadata } from '../src/lib/boardprepCurriculum.mjs';

const ROOT = path.join(process.cwd(), 'src/app/data/boardprep/content');
const META = new Set(['board.json', 'class.json', 'subject.json']);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const chapterFiles = walk(ROOT).filter((f) => f.endsWith('.json') && !META.has(path.basename(f)));
const referenced = new Set();

for (const board of getBoards()) {
  for (const classInfo of board.classes || []) {
    for (const subject of getSubjects(board.slug, classInfo.slug)) {
      for (const meta of getAllChapterMetadata(board.slug, classInfo.slug, subject.slug)) {
        if (!meta.file) continue;
        referenced.add(path.resolve(ROOT, board.slug, classInfo.slug, subject.slug, ...meta.file.split('/')));
      }
    }
  }
}

const unregistered = chapterFiles.filter((f) => !referenced.has(path.resolve(f)));
console.log(`UNREGISTERED (${unregistered.length})`);
for (const file of unregistered) {
  const rec = JSON.parse(fs.readFileSync(file, 'utf8'));
  console.log(`- ${path.relative(ROOT, file)} | id=${rec.id} | title=${rec.title} | reviewStatus=${rec.reviewStatus} | type=${rec.kind ?? rec.type ?? '?'} | questions=${(rec.questions || []).length}`);
}

function subjectChapterFiles(rel) {
  const dir = path.join(ROOT, ...rel.split('/'));
  const subject = JSON.parse(fs.readFileSync(path.join(dir, 'subject.json'), 'utf8'));
  const out = [];
  for (const section of subject.sections || []) for (const group of section.groups || []) for (const ch of group.chapters || []) {
    out.push({ meta: ch, section: section.title, group: group.title });
  }
  return { dir, subject, out };
}

for (const rel of ['isc/class-11/mathematics', 'isc/class-12/mathematics', 'icse/class-9/mathematics', 'icse/class-10/mathematics']) {
  const { dir, subject, out } = subjectChapterFiles(rel);
  const baseline = (subject.syllabusBaselines || []).map((b) => `${b.examYear}:${b.status}`).join(',');
  console.log(`\nSUBJECT ${rel} baseline=${baseline} chapters=${out.length}`);
  for (const { meta } of out) {
    if (!meta.file) { console.log(`- ${meta.slug} | NO FILE | status=${meta.status}`); continue; }
    let rec;
    try { rec = JSON.parse(fs.readFileSync(path.join(dir, ...meta.file.split('/')), 'utf8')); } catch (e) { console.log(`- ${meta.slug} | UNREADABLE ${e.message}`); continue; }
    const q = rec.questions || [];
    const byType = q.reduce((acc, x) => { acc[x.type] = (acc[x.type] || 0) + 1; return acc; }, {});
    console.log(`- ${meta.slug} | reg=${meta.status}/${meta.syllabusStatus ?? '-'} | file=${rec.reviewStatus} | outcomes=${(rec.learningOutcomes || []).length} | learn=${(rec.learn || []).length} | figures=${(rec.figures || []).length} | vocab=${(rec.vocabulary || []).length} | q=${JSON.stringify(byType)}`);
  }
}
