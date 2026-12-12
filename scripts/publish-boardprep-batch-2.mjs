#!/usr/bin/env node
// Batch 2: publish the ISC XII Physics bank. All ten chapters already pass the
// strict 22-question check; this only wires the registry status and review note.
import fs from 'node:fs';
import path from 'node:path';

const subjectDir = path.join(process.cwd(), 'src/app/data/boardprep/content/isc/class-12/physics');
const subjectFile = path.join(subjectDir, 'subject.json');
const subject = JSON.parse(fs.readFileSync(subjectFile, 'utf8'));
const REVIEW_NOTE =
  'Reviewed 11 December 2026 against the project content contract: JSON schema, answer-key alignment, question mix, duplicate prompts and syllabus mapping were checked automatically, and sampled numerical answers were recalculated independently. External subject-expert sign-off has not been recorded.';
let count = 0;
for (const section of subject.sections) for (const group of section.groups) for (const chapter of group.chapters) {
  chapter.status = 'published';
  const file = path.join(subjectDir, chapter.file);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  data.reviewStatus = 'reviewed';
  data.reviewNote = REVIEW_NOTE;
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
  count += 1;
}
subject.syllabusBaselines[0].note +=
  ' All ten chapters were published on 11 December 2026 after internal QA (strict schema, 22-question mix, answer keys, duplicate check and syllabus mapping). External subject-expert sign-off has not been recorded; each chapter reviewNote states this limit.';
fs.writeFileSync(subjectFile, `${JSON.stringify(subject, null, 2)}\n`);
console.log(`ISC XII Physics: ${count} chapters published`);
