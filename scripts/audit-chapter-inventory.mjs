import fs from "node:fs";
import path from "node:path";
import { register } from "node:module";
import { pathToFileURL } from "node:url";

register(pathToFileURL(path.join(process.cwd(), "test/helpers/extensionlessLoader.mjs")));
const studyCenter = await import("../src/lib/studyCenter.js");

const ROOT = "src/app/data/boardprep/content";
const BOARDS = ["icse", "isc"]; // CBSE exists in the tree but is out of scope for this inventory.
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const exists = (p) => fs.existsSync(p);

const out = [];
const push = (line = "") => out.push(line);

const rows = [];
const subjectRows = [];
const publishedMissingFile = [];
const plannedUnauthored = [];
const pending = [];

for (const board of BOARDS) {
  const boardJson = read(path.join(ROOT, board, "board.json"));
  for (const classInfo of boardJson.classes || []) {
    const classDir = path.join(ROOT, board, classInfo.slug);
    const classJson = read(path.join(classDir, "class.json"));
    for (const subjectMeta of classJson.subjects || []) {
      const subjectDir = path.join(classDir, subjectMeta.slug);
      const subjectPath = path.join(subjectDir, "subject.json");
      if (!exists(subjectPath)) {
        publishedMissingFile.push(`${board}/${classInfo.slug}/${subjectMeta.slug}: subject.json missing`);
        continue;
      }
      const subject = read(subjectPath);
      const chapters = (subject.sections || []).flatMap((section) =>
        (section.groups || []).flatMap((group) =>
          (group.chapters || []).map((chapter) => ({ ...chapter, section: section.title }))
        )
      );
      const baselines = subject.syllabusBaselines || [];
      const baselineStatus = baselines.length ? baselines.map((b) => `${b.status} (${b.examYear})`).join(", ") : "none";
      const published = chapters.filter((c) => c.status === "published");
      const planned = chapters.filter((c) => c.status === "planned");

      subjectRows.push({
        board, boardName: boardJson.name, classSlug: classInfo.slug, classLabel: classInfo.label,
        subject: subjectMeta.slug, subjectTitle: subjectMeta.title || subject.title,
        declared: chapters.length, published: published.length, planned: planned.length, baselineStatus,
        baselineNote: baselines.map((b) => b.note).join(" ") || "",
        baselineSource: baselines.map((b) => b.source).join(" ") || "",
      });

      if (chapters.length === 0) {
        pending.push({
          label: `${boardJson.name} ${classInfo.label} — ${subjectMeta.title}`,
          baselineStatus,
          note: baselines.map((b) => b.note).join(" ") || "no syllabus baseline recorded",
        });
      }

      for (const chapter of chapters) {
        let fileOk = null;
        let questions = null;
        if (chapter.file) {
          const filePath = path.join(subjectDir, ...chapter.file.split("/"));
          fileOk = exists(filePath);
          if (fileOk) {
            const record = read(filePath);
            questions = Array.isArray(record.questions) ? record.questions.length : 0;
          } else {
            publishedMissingFile.push(
              `${board}/${classInfo.slug}/${subjectMeta.slug}/${chapter.slug}: declared file ${chapter.file} is absent (status: ${chapter.status})`
            );
          }
        } else if (chapter.status === "published") {
          publishedMissingFile.push(`${board}/${classInfo.slug}/${subjectMeta.slug}/${chapter.slug}: published with no file`);
        } else {
          plannedUnauthored.push(`${boardJson.name} ${classInfo.label} — ${subjectMeta.title}: ${chapter.title}`);
        }
        rows.push({
          board, boardName: boardJson.name, classSlug: classInfo.slug, classLabel: classInfo.label,
          subject: subjectMeta.slug, subjectTitle: subjectMeta.title,
          title: chapter.title, slug: chapter.slug, status: chapter.status || "unknown",
          unit: chapter.syllabusUnit || chapter.section || "", file: chapter.file || "", fileOk, questions,
        });
      }
    }
  }
}

const published = rows.filter((r) => r.status === "published");
const planned = rows.filter((r) => r.status === "planned");
const publishedQuestions = published.reduce((sum, r) => sum + (r.questions || 0), 0);

const studyChapters = studyCenter.getStudyChapters();
const studyByClass = studyChapters.reduce((acc, chapter) => {
  acc[chapter.class] = acc[chapter.class] || [];
  acc[chapter.class].push(chapter);
  return acc;
}, {});

push("# Target95 — ISC / ICSE chapter inventory");
push("");
push("Read model: the verified BoardPrep content tree (`src/app/data/boardprep/content`), which is the");
push("single source of truth for board → class → subject → chapter metadata, plus the Java study");
push("registry exposed by `getStudyChapters()`. Every row below is read from a registry entry; nothing");
push("is inferred. `published` means the registry marks the chapter `published` — the read model");
push("(`getPublishedChapters`) filters planned chapters out of the UI.");
push("");
push("## Status vocabulary");
push("");
push("| Status | Meaning |");
push("| --- | --- |");
push("| Published | `status: \"published\"`; chapter file present and its question bank is reachable. |");
push("| Planned | `status: \"planned\"`; registered for the syllabus but deliberately not rendered. |");
push("| Planned, unauthored | Planned chapter with no `file` field: the syllabus slot exists, the content does not. |");
push("| Missing | A published chapter whose file is absent, or a declared file that cannot be resolved. |");
push("| Pending syllabus | The subject declares no chapters because no official syllabus structure is verified. |");
push("");
push("## Headline counts");
push("");
push(`- Boards in scope: 2 (ICSE, ISC). CBSE also exists in the tree and is out of scope here.`);
push(`- Subjects with a registry: ${subjectRows.length}`);
push(`- Chapters declared: ${rows.length} — ${published.length} published, ${planned.length} planned (${plannedUnauthored.length} of the planned are unauthored syllabus slots)`);
push(`- Questions inside published chapters: ${publishedQuestions}`);
push(`- Published chapters with a missing file: ${publishedMissingFile.length}`);
push(`- Subjects declaring zero chapters (pending syllabus): ${pending.length}`);
push(`- Java study-registry chapters (ICSE Computer Applications, served by the study route): ${studyChapters.length}`);
push("");
push("## Subject-level inventory");
push("");
for (const board of BOARDS) {
  const boardName = subjectRows.find((s) => s.board === board)?.boardName || board;
  for (const classSlug of [...new Set(subjectRows.filter((s) => s.board === board).map((s) => s.classSlug))]) {
    const classLabel = subjectRows.find((s) => s.board === board && s.classSlug === classSlug).classLabel;
    push(`### ${boardName} — ${classLabel}`);
    push("");
    push("| Subject | Declared | Published | Planned | Syllabus baseline |");
    push("| --- | --- | --- | --- | --- |");
    for (const subject of subjectRows.filter((s) => s.board === board && s.classSlug === classSlug)) {
      push(`| ${subject.subjectTitle} | ${subject.declared} | ${subject.published} | ${subject.planned} | ${subject.baselineStatus} |`);
    }
    push("");
  }
}
push("## Chapter-level inventory");
push("");
for (const board of BOARDS) {
  const boardName = rows.find((r) => r.board === board)?.boardName || board;
  push(`### ${boardName}`);
  push("");
  for (const classSlug of [...new Set(rows.filter((r) => r.board === board).map((r) => r.classSlug))]) {
    const classLabel = rows.find((r) => r.board === board && r.classSlug === classSlug).classLabel;
    push(`#### ${classLabel}`);
    push("");
    for (const subject of [...new Set(rows.filter((r) => r.board === board && r.classSlug === classSlug).map((r) => r.subject))]) {
      const list = rows.filter((r) => r.board === board && r.classSlug === classSlug && r.subject === subject);
      push(`**${list[0].subjectTitle}**`);
      push("");
      push("| Chapter | Slug | Status | Questions | Content file |");
      push("| --- | --- | --- | --- | --- |");
      for (const chapter of list.sort((a, b) => (a.unit || "").localeCompare(b.unit || "") || a.title.localeCompare(b.title))) {
        const fileState = chapter.fileOk === true ? "present" : chapter.fileOk === false ? "**missing**" : "not authored";
        push(`| ${chapter.title} | \`${chapter.slug}\` | ${chapter.status} | ${chapter.questions ?? "—"} | ${fileState} |`);
      }
      push("");
    }
  }
}
push("## Java study registry (ICSE Computer Applications)");
push("");
push("These chapters are served by `/study/[slug]` from the Java curriculum (`getStudyChapters()`),");
push("not from the BoardPrep tree. They are the product's core computer-science content.");
push("");
push("| Class | Chapter | Slug | Question bank entries |");
push("| --- | --- | --- | --- |");
for (const [classLabel, list] of Object.entries(studyByClass)) {
  for (const chapter of list) {
    push(`| ${classLabel} | ${chapter.title} | \`${chapter.slug}\` | ${chapter.questions ?? "—"} |`);
  }
}
push("");
push("## Planned syllabus slots without authored content");
push("");
push(`Count: ${plannedUnauthored.length}. These are registered chapter slots with no \`file\` field;`);
push("the syllabus position is known, the chapter JSON is not written yet.");
push("");
for (const entry of plannedUnauthored) push(`- ${entry}`);
push("");
push("## Pending-syllabus subjects");
push("");
push("No official syllabus structure has been verified for these subjects, so they list zero chapters.");
push("Their chapter lists must not be inferred or back-filled from memory.");
push("");
push("| Subject | Syllabus baseline | Recorded note |");
push("| --- | --- | --- |");
for (const entry of pending) push(`| ${entry.label} | ${entry.baselineStatus} | ${entry.note.replace(/\|/g, "/")} |`);
push("");
push("## Missing / inconsistent registry entries");
push("");
if (!publishedMissingFile.length) push("_None._ All declared files resolve._");
else for (const entry of publishedMissingFile) push(`- ${entry}`);
push("");

const target = "docs/audits/TARGET95_CHAPTER_INVENTORY.md";
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, `${out.join("\n")}\n`);
console.log(
  `wrote ${target}: ${rows.length} chapters (${published.length} published / ${planned.length} planned), ` +
  `${subjectRows.length} subjects, ${pending.length} pending, ${publishedMissingFile.length} missing, ` +
  `${plannedUnauthored.length} unauthored planned, ${studyChapters.length} study chapters`
);
