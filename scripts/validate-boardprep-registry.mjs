import fs from 'node:fs';
import path from 'node:path';
import { getBoards, getSubjects, getSubject } from '../src/lib/boardprepCurriculum.mjs';

// Registry coverage gate. Unlike the migration validator, this gate does not
// filter on status: every chapter registered in a subject.json is enumerated,
// whether it is published, planned, or in any other state. It then walks the
// content tree for chapter JSON files and fails when a file has no registry
// entry, or when a registry entry points at a file that is not on disk.
//
// Registered chapters without a file field are curriculum entries that are not
// yet backed by content. They are reported, but they are not errors: the
// registry is allowed to describe a chapter before its JSON exists.
const root = path.join(process.cwd(), 'src/app/data/boardprep/content');
const META_FILES = new Set(['board.json', 'class.json', 'subject.json']);

const walkJson = (folder) =>
  fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) return walkJson(full);
    return entry.isFile() && entry.name.endsWith('.json') ? [full] : [];
  });

const resolveChapterFile = (subjectDir, file) => {
  const primary = path.join(subjectDir, ...file.split('/'));
  if (fs.existsSync(primary)) return path.normalize(primary);
  // Same flat-layout fallback as getChapter: chapter files may sit in the
  // subject's sibling chapters/ folder when the registry path does not resolve.
  const sibling = path.join(subjectDir, '..', 'chapters', path.basename(file));
  if (fs.existsSync(sibling)) return path.normalize(sibling);
  return null;
};

const registry = [];
for (const board of getBoards()) {
  for (const classInfo of board.classes || []) {
    for (const subject of getSubjects(board.slug, classInfo.slug)) {
      const subjectData = getSubject(board.slug, classInfo.slug, subject.slug);
      const subjectDir = path.join(root, board.slug, classInfo.slug, subject.slug);
      const chapters = (subjectData?.sections || [])
        .flatMap((section) => section.groups || [])
        .flatMap((group) => group.chapters || []);
      for (const chapter of chapters)
        registry.push({
          location: `${board.slug}/${classInfo.slug}/${subject.slug}`,
          subjectDir,
          chapter,
        });
    }
  }
}

const errors = [];
const referenced = new Map();
const byStatus = new Map();
const withoutFile = [];

for (const { location, subjectDir, chapter } of registry) {
  const status = chapter.status || '(missing)';
  byStatus.set(status, (byStatus.get(status) || 0) + 1);

  const file = typeof chapter.file === 'string' ? chapter.file.trim() : '';
  if (!file) {
    withoutFile.push({ location, slug: chapter.slug });
    continue;
  }

  const resolved = resolveChapterFile(subjectDir, file);
  if (!resolved) {
    errors.push(`missing chapter file: ${location}/${chapter.slug} -> ${file}`);
    continue;
  }
  if (!referenced.has(resolved)) referenced.set(resolved, []);
  referenced.get(resolved).push({ location, slug: chapter.slug, status });
}

// Every JSON in the content tree other than the board/class/subject manifests
// is chapter content. Chapters are not always under a chapters/ folder (some
// subjects nest them in grammar/, prose/, poetry/ and similar folders), so
// location alone cannot classify a file; the manifest names are the only
// non-chapter JSON files this tree is allowed to contain.
const chapterFiles = walkJson(root).filter((file) => !META_FILES.has(path.basename(file)));
const orphaned = chapterFiles.filter((file) => !referenced.has(path.normalize(file)));
for (const file of orphaned)
  errors.push(`orphan chapter file: ${path.relative(root, file)} (no registry chapter references it)`);

const statusSummary = [...byStatus.entries()]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([status, count]) => `${status} ${count}`)
  .join(', ');

const fileBacked = registry.length - withoutFile.length;
console.log('BoardPrep registry coverage');
console.log(`registry chapter entries: ${registry.length} (${statusSummary})`);
console.log(`content-backed: ${fileBacked}; no content file: ${withoutFile.length}`);

const planned = registry.filter(({ chapter }) => chapter.status === 'planned');
if (planned.length) {
  console.log(`planned chapters (${planned.length}):`);
  for (const { location, subjectDir, chapter } of planned) {
    const file = typeof chapter.file === 'string' ? chapter.file.trim() : '';
    const resolved = file ? resolveChapterFile(subjectDir, file) : null;
    const marker = !file ? '[no-file]' : resolved ? '[content]' : '[missing]';
    const content = file ? `file ${chapter.file}` : 'no content file';
    console.log(`  ${marker} ${location}/${chapter.slug} (${content})`);
  }
}

console.log(`chapter files on disk: ${chapterFiles.length}; referenced: ${referenced.size}; orphaned: ${orphaned.length}`);

if (errors.length) {
  console.error('\nRegistry coverage errors:');
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('BoardPrep registry coverage valid');
