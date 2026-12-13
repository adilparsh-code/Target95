#!/usr/bin/env node
/**
 * Read-only source inventory for Target95 academic content.
 * It reports observed structures and evidence gaps; it does not certify syllabus
 * completeness or mutate/publish content.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BOARDPREP_ROOT = path.join(ROOT, "src/app/data/boardprep/content");
const OUT_JSON = path.join(ROOT, "docs/audits/TARGET95_SUBJECT_CONTENT_INVENTORY.json");
const OUT_MD = path.join(ROOT, "docs/audits/TARGET95_SUBJECT_CONTENT_INVENTORY.md");
const PLACEHOLDER = /^(?:tbd|tbc|todo|to do|n\/a|na|none|xxx+|placeholder|lorem ipsum|\.\.\.|-)$/i;

const exists = (file) => fs.existsSync(file);
const readJson = (file) => {
  try { return { value: JSON.parse(fs.readFileSync(file, "utf8")), error: null }; }
  catch (error) { return { value: null, error: error.message }; }
};
const clean = (value) => typeof value === "string" ? value.trim() : "";
const isPlaceholder = (value) => typeof value !== "string" || !clean(value) || PLACEHOLDER.test(clean(value));
const walk = (dir) => {
  if (!exists(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
};
const relative = (file) => path.relative(ROOT, file).split(path.sep).join("/");
const countBlocks = (chapter) => (chapter?.learn || []).reduce((sum, section) => sum + (Array.isArray(section.blocks) ? section.blocks.length : 0), 0);
const questionSummary = (questions = []) => {
  const byType = {};
  let missingAnswers = 0, missingExplanations = 0, missingOptions = 0, invalidMcq = 0;
  const ids = new Map();
  for (const question of questions) {
    const type = clean(question?.type) || "unclassified";
    byType[type] = (byType[type] || 0) + 1;
    if (isPlaceholder(question?.answer) && isPlaceholder(question?.correctAnswer) && isPlaceholder(question?.solution)) missingAnswers++;
    if (isPlaceholder(question?.explanation)) missingExplanations++;
    if (type.toLowerCase() === "mcq") {
      if (!Array.isArray(question?.options) || question.options.length < 2) missingOptions++;
      const idx = question?.answerIndex;
      const hasIndex = Number.isInteger(idx) && idx >= 0 && idx < (question?.options?.length || 0);
      const hasKey = Number.isInteger(question?.correctOptionIndex) && question.correctOptionIndex >= 0 && question.correctOptionIndex < (question?.options?.length || 0);
      if (!hasIndex && !hasKey && isPlaceholder(question?.answer)) invalidMcq++;
    }
    const id = clean(question?.id);
    if (id) ids.set(id, (ids.get(id) || 0) + 1);
  }
  return { total: questions.length, byType, missingAnswers, missingExplanations, missingOptions, invalidMcq, duplicateIds: [...ids].filter(([, n]) => n > 1).map(([id, count]) => ({ id, count })) };
};

const boardPrep = [];
const missingFiles = [];
const unverified = [];
for (const boardDir of walk(BOARDPREP_ROOT).filter((file) => path.basename(file) === "board.json")) {
  const { value: board, error } = readJson(boardDir);
  if (error || !board) { unverified.push({ path: relative(boardDir), reason: error || "Invalid board registry" }); continue; }
  const boardSlug = clean(board.slug) || path.basename(path.dirname(boardDir));
  for (const classInfo of board.classes || []) {
    const classSlug = clean(classInfo.slug);
    if (!classSlug) { unverified.push({ path: relative(boardDir), reason: "Class entry has no slug" }); continue; }
    const classDir = path.join(path.dirname(boardDir), classSlug);
    const classFile = path.join(classDir, "class.json");
    const classRead = readJson(classFile);
    if (classRead.error || !classRead.value) {
      unverified.push({ path: relative(classFile), reason: classRead.error || "Class manifest absent" });
      continue;
    }
    for (const subjectMeta of classRead.value.subjects || []) {
      const subjectSlug = clean(subjectMeta.slug);
      if (!subjectSlug) continue;
      const subjectFile = path.join(classDir, subjectSlug, "subject.json");
      const subjectRead = readJson(subjectFile);
      if (subjectRead.error || !subjectRead.value) {
        missingFiles.push({ board: boardSlug, classSlug, subject: subjectSlug, path: relative(subjectFile), severity: "high" });
        continue;
      }
      const subject = subjectRead.value;
      const chapters = (subject.sections || []).flatMap(section => section.groups || []).flatMap(group => group.chapters || []);
      const seen = new Set();
      const chapterRows = [];
      for (const meta of chapters) {
        const key = meta.id || meta.slug || meta.file;
        if (key && seen.has(key)) continue;
        if (key) seen.add(key);
        const file = meta.file ? path.resolve(classDir, subjectSlug, ...meta.file.split("/")) : null;
        const safe = file && file.startsWith(path.resolve(classDir, subjectSlug) + path.sep);
        let content = null, resolution = null;
        if (safe && exists(file)) {
          const loaded = readJson(file);
          content = loaded.value;
          resolution = relative(file);
          if (loaded.error) unverified.push({ path: relative(file), reason: loaded.error });
        } else if (meta.file) {
          const fallback = path.join(classDir, subjectSlug, "chapters", path.basename(meta.file));
          if (exists(fallback)) {
            const loaded = readJson(fallback);
            content = loaded.value;
            resolution = relative(fallback);
          } else missingFiles.push({ board: boardSlug, classSlug, subject: subjectSlug, chapter: meta.slug || meta.id, path: relative(file || fallback), severity: meta.status === "published" ? "high" : "medium" });
        } else {
          missingFiles.push({ board: boardSlug, classSlug, subject: subjectSlug, chapter: meta.slug || meta.id, path: relative(subjectFile), reason: "No backing file declared", severity: meta.status === "published" ? "high" : "medium" });
        }
        const questions = Array.isArray(content?.questions) ? content.questions : [];
        const learningSections = Array.isArray(content?.learn) ? content.learn : [];
        const status = clean(meta.status) || "unclassified";
        chapterRows.push({
          id: meta.id || content?.id || null,
          slug: meta.slug || null,
          title: meta.title || content?.title || null,
          status,
          syllabusStatus: meta.syllabusStatus || null,
          declaredFile: meta.file || null,
          resolvedFile: resolution,
          filePresent: Boolean(content),
          lessonSections: learningSections.length,
          lessonBlocks: countBlocks(content),
          questions: questionSummary(questions),
          practicals: Array.isArray(content?.practicals) ? content.practicals.length : 0,
          projects: Array.isArray(content?.projects) ? content.projects.length : 0,
        });
      }
      boardPrep.push({
        board: boardSlug, classSlug, classLabel: classInfo.label || classSlug,
        subject: subjectSlug, subjectTitle: subject.title || subjectSlug,
        registryPath: relative(subjectFile),
        syllabusBaselines: (subject.syllabusBaselines || []).map(b => ({ examYear: b.examYear || null, status: b.status || "unclassified", source: b.source || null })),
        chapterCounts: {
          registered: chapterRows.length,
          published: chapterRows.filter(c => c.status === "published").length,
          draft: chapterRows.filter(c => c.status === "draft").length,
          planned: chapterRows.filter(c => c.status === "planned").length,
          withFiles: chapterRows.filter(c => c.filePresent).length,
          withoutFiles: chapterRows.filter(c => !c.filePresent).length,
        },
        chapters: chapterRows,
      });
    }
  }
}

const sourceFiles = walk(path.join(ROOT, "src/app/data"));
const legacyCandidates = sourceFiles.filter(file => /(?:javaChapters|javaCurriculum|icseSyllabus|iscSyllabus|iscClassXIContent|iscXIIJavaPythonContent|iscXIIJavaQuestionPack|iscXIPracticalPack|iscArtificialIntelligence|icseRoboticsAI|cbse.*(?:curriculum|subject|question|practice|mock|project)|practicals|projects)/i.test(path.basename(file)));
const legacyEvidence = [];
for (const file of legacyCandidates) {
  const ext = path.extname(file).toLowerCase();
  if (![".js", ".mjs", ".json", ".ts"].includes(ext)) continue;
  const stat = fs.statSync(file);
  legacyEvidence.push({ path: relative(file), bytes: stat.size, kind: ext.slice(1), extraction: ext === ".json" ? "json-file-detected" : "source-module-detected", counts: null, note: "Module requires domain-specific safe adapter; not executed by this inventory pass." });
}
const report = {
  generatedAt: new Date().toISOString(),
  mode: "read-only",
  methodology: "Filesystem traversal + BoardPrep board/class/subject registries + referenced chapter JSON; legacy JS sources are inventoried by path/size but not dynamically executed.",
  evidenceLimitations: [
    "Syllabus expected/mapped/partial/missing topic counts are not inferred without a retained structured official syllabus baseline.",
    "Non-BoardPrep Java/ISC/AI/CBSE legacy JS modules are inventoried but not evaluated because they may contain executable imports or application side effects.",
    "Practical/project registries are identified as source files; full completeness requires dedicated schema adapters and manual academic review.",
    "Published status is taken from registry metadata and kept distinct from file presence and authored content."
  ],
  boardPrep: {
    subjects: boardPrep,
    totals: {
      subjects: boardPrep.length,
      registeredChapters: boardPrep.reduce((s,x)=>s+x.chapterCounts.registered,0),
      publishedChapters: boardPrep.reduce((s,x)=>s+x.chapterCounts.published,0),
      chaptersWithFiles: boardPrep.reduce((s,x)=>s+x.chapterCounts.withFiles,0),
      chaptersWithoutFiles: boardPrep.reduce((s,x)=>s+x.chapterCounts.withoutFiles,0),
      questions: boardPrep.reduce((s,x)=>s+x.chapters.reduce((q,c)=>q+c.questions.total,0),0)
    }
  },
  legacySources: legacyEvidence,
  missingFiles,
  unverified
};
fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
fs.writeFileSync(OUT_JSON, JSON.stringify(report, null, 2) + "\n");
const rows = boardPrep.map(x => `| ${x.board} | ${x.classLabel} | ${x.subjectTitle} | ${x.chapterCounts.registered} | ${x.chapterCounts.published} | ${x.chapterCounts.withFiles} | ${x.chapterCounts.withoutFiles} |`);
const markdown = [
"# Target95 Subject Content Inventory",
"",
`Generated: ${report.generatedAt}`,
"",
"## Scope and methodology",
"",
"Read-only scan of BoardPrep board/class/subject registries and every referenced chapter JSON. Question, lesson-block and file-resolution observations are calculated from checked-in records. Legacy JS modules are inventoried by source path and size only; they are not executed in this pass.",
"",
"## BoardPrep observed inventory",
"",
"| Board | Class | Subject | Registered | Published | Files present | Files missing |",
"|---|---|---|---:|---:|---:|---:|",
...rows,
"",
"## Totals",
"",
`- Subjects scanned: ${report.boardPrep.totals.subjects}`,
`- Registered chapters: ${report.boardPrep.totals.registeredChapters}`,
`- Published chapters: ${report.boardPrep.totals.publishedChapters}`,
`- Chapter files present: ${report.boardPrep.totals.chaptersWithFiles}`,
`- Chapter files missing: ${report.boardPrep.totals.chaptersWithoutFiles}`,
`- Question records in resolved chapter files: ${report.boardPrep.totals.questions}`,
"",
"## Missing files",
"",
...(missingFiles.length ? missingFiles.map(x=>`- ${x.board}/${x.classSlug}/${x.subject}${x.chapter ? `/${x.chapter}` : ""}: ${x.path} (${x.severity})`) : ["- None detected in resolved BoardPrep registry references."]),
"",
"## Legacy source inventory (not dynamically evaluated)",
"",
...legacyEvidence.map(x=>`- ${x.path} (${x.bytes} bytes; ${x.extraction})`),
"",
"## Evidence limitations and manual gates",
"",
...report.evidenceLimitations.map(x=>`- ${x}`),
"",
`Unverified parse/registry records: ${unverified.length}`,
"",
"Machine-readable source: `docs/audits/TARGET95_SUBJECT_CONTENT_INVENTORY.json`.",
""].join("\n");
fs.writeFileSync(OUT_MD, markdown);
console.log(JSON.stringify({ totals: report.boardPrep.totals, missingFiles: missingFiles.length, unverified: unverified.length, legacySources: legacyEvidence.length, outputs: [relative(OUT_MD), relative(OUT_JSON)] }, null, 2));
