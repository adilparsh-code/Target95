#!/usr/bin/env node
/**
 * Read-only inventory of Target95's structured academic sources.
 * Observed source records are not a certification of official syllabus completeness.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BOARDPREP_ROOT = path.join(ROOT, "src/app/data/boardprep/content");
const DATA_ROOT = path.join(ROOT, "src/app/data");
const OUT_JSON = path.join(ROOT, "docs/audits/TARGET95_SUBJECT_CONTENT_INVENTORY.json");
const OUT_MD = path.join(ROOT, "docs/audits/TARGET95_SUBJECT_CONTENT_INVENTORY.md");
const PLACEHOLDER = /^(?:tbd|tbc|todo|to do|n\/a|na|none|xxx+|placeholder|lorem ipsum|\.\.\.|-)$/i;
const SOURCE_EXTENSIONS = new Set([".js", ".mjs", ".cjs", ".ts", ".tsx", ".json"]);

const relative = (file) => path.relative(ROOT, file).split(path.sep).join("/");
const clean = (value) => typeof value === "string" ? value.trim() : "";
const isPlaceholder = (value) => typeof value !== "string" || !clean(value) || PLACEHOLDER.test(clean(value));

function walk(dir, output = []) {
  if (!fs.existsSync(dir)) return output;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    // Do not follow symlinks: directory links can escape the repository or loop.
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) walk(full, output);
    else if (entry.isFile()) output.push(full);
  }
  return output;
}

function readJson(file) {
  try {
    const value = JSON.parse(fs.readFileSync(file, "utf8"));
    return { value, error: null };
  } catch (error) {
    return { value: null, error: error.message };
  }
}

function safeResolve(baseDir, declaredPath) {
  if (typeof declaredPath !== "string" || !declaredPath.trim()) return { file: null, safe: false };
  // Reject absolute paths and platform-independent traversal before resolution.
  if (path.isAbsolute(declaredPath) || declaredPath.includes("\\") || declaredPath.split("/").some(part => part === ".." || part === "." || !part)) {
    return { file: null, safe: false };
  }
  const base = path.resolve(baseDir);
  const file = path.resolve(base, declaredPath);
  return { file, safe: file.startsWith(base + path.sep) };
}

function questionSummary(questions) {
  const rows = Array.isArray(questions) ? questions : [];
  const byType = {};
  const ids = new Map();
  let missingAnswers = 0;
  let missingExplanations = 0;
  let missingOptions = 0;
  let invalidMcq = 0;
  for (const question of rows) {
    const type = clean(question?.type || question?.questionType) || "unclassified";
    byType[type] = (byType[type] || 0) + 1;
    if (isPlaceholder(question?.answer) && isPlaceholder(question?.correctAnswer) && isPlaceholder(question?.solution)) missingAnswers++;
    if (isPlaceholder(question?.explanation)) missingExplanations++;
    if (type.toLowerCase() === "mcq") {
      const options = question?.options;
      if (!Array.isArray(options) || options.length < 2) missingOptions++;
      const validIndex = (idx) => Number.isInteger(idx) && Array.isArray(options) && idx >= 0 && idx < options.length;
      if (!validIndex(question?.answerIndex) && !validIndex(question?.correctOptionIndex) && isPlaceholder(question?.answer) && isPlaceholder(question?.correctAnswer)) invalidMcq++;
    }
    const id = clean(question?.id || question?.questionId);
    if (id) ids.set(id, (ids.get(id) || 0) + 1);
  }
  return {
    total: rows.length, byType, missingAnswers, missingExplanations, missingOptions, invalidMcq,
    duplicateIds: [...ids].filter(([, count]) => count > 1).map(([id, count]) => ({ id, count })),
  };
}

const subjects = [];
const missingFiles = [];
const unverified = [];
const boardFiles = walk(BOARDPREP_ROOT).filter(file => path.basename(file) === "board.json");

for (const boardFile of boardFiles) {
  const boardRead = readJson(boardFile);
  if (!boardRead.value || boardRead.error) {
    unverified.push({ path: relative(boardFile), reason: boardRead.error || "Invalid board registry" });
    continue;
  }
  const board = boardRead.value;
  const boardDir = path.dirname(boardFile);
  const boardSlug = clean(board.slug || board.id) || path.basename(boardDir);
  if (!Array.isArray(board.classes)) {
    unverified.push({ path: relative(boardFile), reason: "Board classes must be an array" });
    continue;
  }

  for (const classInfo of board.classes) {
    const classSlug = clean(classInfo?.slug);
    if (!classSlug || classSlug.includes("/") || classSlug.includes("\\") || classSlug === "." || classSlug === "..") {
      unverified.push({ path: relative(boardFile), reason: "Class entry has invalid/missing slug" });
      continue;
    }
    const classDir = path.join(boardDir, classSlug);
    const classFile = path.join(classDir, "class.json");
    const classRead = readJson(classFile);
    if (!classRead.value || classRead.error) {
      unverified.push({ path: relative(classFile), reason: classRead.error || "Class manifest absent" });
      continue;
    }
    if (!Array.isArray(classRead.value.subjects)) {
      unverified.push({ path: relative(classFile), reason: "Class subjects must be an array" });
      continue;
    }

    for (const subjectMeta of classRead.value.subjects) {
      const subjectSlug = clean(subjectMeta?.slug);
      if (!subjectSlug || subjectSlug.includes("/") || subjectSlug.includes("\\") || subjectSlug === "." || subjectSlug === "..") {
        unverified.push({ path: relative(classFile), reason: "Subject entry has invalid/missing slug" });
        continue;
      }
      const subjectDir = path.join(classDir, subjectSlug);
      const subjectFile = path.join(subjectDir, "subject.json");
      const subjectRead = readJson(subjectFile);
      if (!subjectRead.value || subjectRead.error) {
        missingFiles.push({
          board: boardSlug, classSlug, subject: subjectSlug, path: relative(subjectFile),
          kind: "subject-registry", severity: "high",
        });
        continue;
      }

      const subject = subjectRead.value;
      if (!Array.isArray(subject.sections)) {
        unverified.push({ path: relative(subjectFile), reason: "Subject sections must be an array" });
        continue;
      }

      const chapters = [];
      let malformedChapterRefs = 0;
      for (const section of subject.sections) {
        if (!Array.isArray(section?.groups)) {
          if (section?.groups != null) unverified.push({ path: relative(subjectFile), reason: "Section groups must be an array" });
          continue;
        }
        for (const group of section.groups) {
          if (!Array.isArray(group?.chapters)) {
            if (group?.chapters != null) unverified.push({ path: relative(subjectFile), reason: "Group chapters must be an array" });
            continue;
          }
          chapters.push(...group.chapters);
        }
      }

      const seenKeys = new Set();
      const duplicateRegistryEntries = [];
      const chapterRows = [];
      for (const meta of chapters) {
        const key = clean(meta?.id || meta?.slug || meta?.file);
        if (key && seenKeys.has(key)) {
          duplicateRegistryEntries.push(key);
          continue;
        }
        if (key) seenKeys.add(key);

        let content = null;
        let resolution = null;
        let resolutionStatus = "no-file-declared";
        let declared = clean(meta?.file);
        if (declared) {
          const primary = safeResolve(subjectDir, declared);
          if (!primary.safe) {
            resolutionStatus = "unsafe-path";
            malformedChapterRefs++;
            unverified.push({ path: relative(subjectFile), reason: `Unsafe chapter path: ${declared}` });
          } else if (fs.existsSync(primary.file) && fs.lstatSync(primary.file).isFile()) {
            const loaded = readJson(primary.file);
            if (loaded.error) {
              resolutionStatus = "invalid-json";
              unverified.push({ path: relative(primary.file), reason: loaded.error });
            } else {
              content = loaded.value;
              resolution = relative(primary.file);
              resolutionStatus = "resolved";
            }
          } else {
            // Match existing sibling chapters/ convention only for plain filenames.
            const fallback = safeResolve(path.join(subjectDir, "chapters"), path.basename(declared));
            if (fallback.safe && fs.existsSync(fallback.file) && fs.lstatSync(fallback.file).isFile()) {
              const loaded = readJson(fallback.file);
              if (loaded.error) {
                resolutionStatus = "invalid-json";
                unverified.push({ path: relative(fallback.file), reason: loaded.error });
              } else {
                content = loaded.value;
                resolution = relative(fallback.file);
                resolutionStatus = "resolved-fallback";
              }
            } else {
              resolutionStatus = "missing-declared-file";
              missingFiles.push({
                board: boardSlug, classSlug, subject: subjectSlug,
                chapter: meta?.slug || meta?.id || declared,
                path: relative(primary.file),
                kind: "chapter-reference",
                severity: meta?.status === "published" ? "high" : "medium",
              });
            }
          }
        }

        const questions = questionSummary(content?.questions);
        const learn = Array.isArray(content?.learn) ? content.learn : [];
        chapterRows.push({
          id: meta?.id || content?.id || null,
          slug: meta?.slug || null,
          title: meta?.title || content?.title || null,
          status: clean(meta?.status) || "unclassified",
          syllabusStatus: clean(meta?.syllabusStatus) || null,
          declaredFile: declared || null,
          resolvedFile: resolution,
          resolutionStatus,
          filePresent: Boolean(content),
          lessonSections: learn.length,
          lessonBlocks: learn.reduce((sum, section) => sum + (Array.isArray(section?.blocks) ? section.blocks.length : 0), 0),
          questions,
          practicals: Array.isArray(content?.practicals) ? content.practicals.length : 0,
          projects: Array.isArray(content?.projects) ? content.projects.length : 0,
        });
      }

      const baselineStatuses = (Array.isArray(subject.syllabusBaselines) ? subject.syllabusBaselines : []).map(b => clean(b?.status) || "unclassified");
      const baselinePending = baselineStatuses.length === 0 || baselineStatuses.some(status => /pending|unverified|not-started/i.test(status));
      const count = chapterRows.length;
      const registryState = count > 0 ? "populated" : (baselinePending ? "empty-baseline-pending" : "empty-registry");
      subjects.push({
        board: boardSlug,
        classSlug,
        classLabel: classInfo.label || classRead.value.label || classSlug,
        subject: subjectSlug,
        subjectTitle: subject.title || subjectMeta.title || subjectSlug,
        registryPath: relative(subjectFile),
        registryState,
        baselineStatuses,
        chapterCounts: {
          registered: count,
          published: chapterRows.filter(c => c.status === "published").length,
          draft: chapterRows.filter(c => c.status === "draft").length,
          planned: chapterRows.filter(c => c.status === "planned").length,
          withFiles: chapterRows.filter(c => c.filePresent).length,
          withoutFiles: chapterRows.filter(c => !c.filePresent).length,
        },
        duplicateRegistryEntries,
        malformedChapterRefs,
        chapters: chapterRows,
      });
    }
  }
}

const sourceFiles = walk(DATA_ROOT).filter(file => SOURCE_EXTENSIONS.has(path.extname(file).toLowerCase()));
const legacyMatchers = [
  /java|isc|icse|cbse|computer|artificial|robotics|practical|project|syllabus|curriculum|question|chapter|content|learning|mock|subject|boardprep|physics|chemistry|biology|mathematics|english|geography|history|economics|accountancy|business/i,
];
const legacyEvidence = sourceFiles
  .filter(file => !file.startsWith(BOARDPREP_ROOT + path.sep))
  .filter(file => legacyMatchers.some(pattern => pattern.test(relative(file))))
  .map(file => ({
    path: relative(file),
    bytes: fs.statSync(file).size,
    kind: path.extname(file).slice(1).toLowerCase(),
    extraction: path.extname(file).toLowerCase() === ".json" ? "json-file-detected" : "safe-source-file-listed-not-executed",
    counts: null,
  }));



// Allowlisted legacy source adapters. Only balanced top-level data literals are
// parsed; no application module is imported or evaluated.
function extractBalancedLiteral(source, startIndex) {
  const open = source[startIndex];
  const close = open === "[" ? "]" : open === "{" ? "}" : null;
  if (!close) return null;
  let depth = 0;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;
  for (let i = startIndex; i < source.length; i += 1) {
    const char = source[i];
    const next = source[i + 1];
    if (lineComment) { if (char === "\n") lineComment = false; continue; }
    if (blockComment) { if (char === "*" && next === "/") { blockComment = false; i += 1; } continue; }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (char === "\\") { escaped = true; continue; }
      if (char === quote) quote = null;
      continue;
    }
    if (char === "/" && next === "/") { lineComment = true; i += 1; continue; }
    if (char === "/" && next === "*") { blockComment = true; i += 1; continue; }
    if (char === "'" || char === '"' || char === "`") { quote = char; continue; }
    if (char === open) depth += 1;
    if (char === close) {
      depth -= 1;
      if (depth === 0) return source.slice(startIndex, i + 1);
    }
  }
  return null;
}

function readExportLiteral(relativePath, exportName, expectedRootType) {
  const file = path.join(ROOT, relativePath);
  if (!fs.existsSync(file)) return { value: null, error: "source-file-missing" };
  const source = fs.readFileSync(file, "utf8");
  const declaration = new RegExp(`(?:export\\s+)?const\\s+${exportName}\\s*=`, "m").exec(source);
  if (!declaration) return { value: null, error: `export-not-found:${exportName}` };
  const valueStart = source.indexOf("=", declaration.index) + 1;
  const literalStart = source.slice(valueStart).search(/[\\[{]/);
  if (literalStart < 0) return { value: null, error: "literal-not-found" };
  const start = valueStart + literalStart;
  const literal = extractBalancedLiteral(source, start);
  if (!literal) return { value: null, error: "unterminated-literal" };
  try {
    const value = JSON.parse(literal
      .replace(/([{,]\\s*)([A-Za-z_$][\\w$]*)\\s*:/g, '$1"$2":')
      .replace(/,\\s*([}\\]])/g, "$1")
      .replace(/'/g, '"'));
    if (expectedRootType === "array" && !Array.isArray(value)) return { value: null, error: "unexpected-root-type" };
    if (expectedRootType === "object" && (!value || Array.isArray(value) || typeof value !== "object")) return { value: null, error: "unexpected-root-type" };
    return { value, error: null };
  } catch (error) {
    return { value: null, error: `literal-parse-failed:${error.message}` };
  }
}

function summarizeQuestionRows(rows) {
  const questions = Array.isArray(rows) ? rows : [];
  const summary = questionSummary(questions);
  const missingAnswerRows = questions.filter(q => isPlaceholder(q?.answer) && isPlaceholder(q?.correctAnswer) && isPlaceholder(q?.solution)).length;
  const missingExplanationRows = questions.filter(q => isPlaceholder(q?.explanation)).length;
  return { ...summary, missingAnswerRows, missingExplanationRows };
}

function summarizeContentObjects(objects, { questionFields = [], sectionFields = [], practicalFields = [] } = {}) {
  const rows = Array.isArray(objects) ? objects : [];
  const allQuestions = questionFields.flatMap(field => rows.flatMap(row => Array.isArray(row?.[field]) ? row[field] : []));
  const totalSections = rows.reduce((count, row) => count + sectionFields.reduce((n, field) => n + (Array.isArray(row?.[field]) ? row[field].length : 0), 0), 0);
  const totalBlocks = rows.reduce((count, row) => count + sectionFields.reduce((n, field) => n + (Array.isArray(row?.[field]) ? row[field].reduce((m, section) => m + (Array.isArray(section?.blocks) ? section.blocks.length : 0), 0) : 0), 0), 0);
  return {
    records: rows.length,
    lessonSections: totalSections,
    lessonBlocks: totalBlocks,
    questions: summarizeQuestionRows(allQuestions),
    practicalRecords: practicalFields.reduce((sum, field) => sum + rows.reduce((n, row) => n + (Array.isArray(row?.[field]) ? row[field].length : 0), 0), 0),
  };
}

function questionArrayStats(rows, field) {
  return summarizeQuestionRows(rows.flatMap(row => Array.isArray(row?.[field]) ? row[field] : []));
}

function practicalFieldStats(rows, fields) {
  const objects = rows.flatMap(row => fields.map(field => row?.[field]).filter(v => v && typeof v === "object"));
  const fieldNames = ["programStatement", "solution", "expectedOutput", "statement", "answer", "output"];
  const completeness = Object.fromEntries(fieldNames.map(field => [
    field,
    objects.filter(row => isPlaceholder(row[field])).length,
  ]));
  const totalSlots = objects.length * fieldNames.length;
  const missingSlots = Object.values(completeness).reduce((sum, n) => sum + n, 0);
  return {
    records: objects.length,
    authoredRecords: objects.filter(row => fieldNames.every(field => !isPlaceholder(row[field]))).length,
    placeholderFields: completeness,
    authoredFieldPercent: totalSlots ? Math.round(((totalSlots - missingSlots) / totalSlots) * 10000) / 100 : 0,
  };
}

const legacyAdapters = [];
const adapterErrors = [];
const collectAdapter = (id, sourcePath, exportName, rootType, transform) => {
  const result = readExportLiteral(sourcePath, exportName, rootType);
  if (result.error) {
    adapterErrors.push({ id, source: sourcePath, exportName, error: result.error });
    return;
  }
  legacyAdapters.push({ id, source: relative(path.join(ROOT, sourcePath)), ...transform(result.value) });
};

// ISC XI Computer Science: top-level topic array, with MCQs and practice rows.
collectAdapter("ISC_XI_COMPUTER_SCIENCE", "src/app/data/iscClassXIContent.js", "ISC_XI_CONTENT", "array", rows => ({
  board: "ISC", class: "XI", subject: "Computer Science",
  counts: {
    topics: rows.length,
    questionRecords: questionArrayStats(rows, "mcqs").total + questionArrayStats(rows, "practice").total,
    mcqs: questionArrayStats(rows, "mcqs"),
    practice: questionArrayStats(rows, "practice"),
    learningObjectives: rows.reduce((n, row) => n + (Array.isArray(row.learningObjectives) ? row.learningObjectives.length : 0), 0),
    keyConcepts: rows.reduce((n, row) => n + (Array.isArray(row.keyConcepts) ? row.keyConcepts.length : 0), 0),
    practicalRecords: rows.reduce((n, row) => n + (Array.isArray(row.practicalTasks) ? row.practicalTasks.length : 0), 0),
  },
}));

// ISC XII Computer Science Java/Python: object keyed by chapter slug.
collectAdapter("ISC_XII_COMPUTER_SCIENCE", "src/app/data/iscXIIJavaPythonContent.js", "ISC_XII_JAVA_PYTHON_CONTENT", "object", catalog => {
  const rows = Object.entries(catalog).map(([slug, value]) => ({ slug, ...value }));
  const mcqs = rows.flatMap(row => row.mcqs || row.questions || []);
  const exercises = rows.flatMap(row => row.practice || row.exercises || []);
  const projects = rows.flatMap(row => row.projects || []);
  return {
    board: "ISC", class: "XII", subject: "Computer Science",
    counts: {
      chapterKeys: rows.length,
      lessonSections: rows.reduce((n, row) => n + (Array.isArray(row.sections) ? row.sections.length : Array.isArray(row.learn) ? row.learn.length : 0), 0),
      lessonBlocks: rows.reduce((n, row) => n + (Array.isArray(row.learn) ? row.learn.reduce((m, s) => m + (Array.isArray(s.blocks) ? s.blocks.length : 0), 0) : 0), 0),
      mcqs: summarizeQuestionRows(mcqs),
      practice: summarizeQuestionRows(exercises),
      projects: projects.length,
    },
  };
});

// ISC AI 883: XI/XII practice banks remain separate from ISC Computer Science.
collectAdapter("ISC_AI_883", "src/app/data/iscArtificialIntelligencePractice.js", "ISC_AI_883_PRACTICE", "object", catalog => ({
  board: "ISC", subject: "Artificial Intelligence", courseCode: "883",
  counts: Object.fromEntries(Object.entries(catalog).map(([classKey, rows]) => [
    classKey, Array.isArray(rows) ? summarizeQuestionRows(rows) : { records: 0, error: "unexpected-array-type" },
  ])),
}));

// ICSE Robotics & AI: class IX/X unit structures and supplemental bank.
collectAdapter("ICSE_ROBOTICS_AI", "src/app/data/icseRoboticsAI.js", "ICSE_ROBOTICS_AI", "object", catalog => {
  const summarizeClass = classData => {
    const units = Array.isArray(classData?.units) ? classData.units : [];
    const questions = units.flatMap(unit => Array.isArray(unit.examQuestions) ? unit.examQuestions : []);
    return {
      units: units.length,
      topicOutlines: units.reduce((n, unit) => n + (Array.isArray(unit.topics) ? unit.topics.length : 0), 0),
      questionRecords: summarizeQuestionRows(questions),
      projectIdeas: Array.isArray(classData?.starterProjectIdeas) ? classData.starterProjectIdeas.length : 0,
    };
  };
  return {
    board: "ICSE", subject: "Robotics & Artificial Intelligence",
    counts: { classIX: summarizeClass(catalog.classIX), classX: summarizeClass(catalog.classX), projectFramework: Array.isArray(catalog.projectFramework) ? catalog.projectFramework.length : 0 },
  };
});

collectAdapter("ICSE_ROBOTICS_AI_CLASS_X", "src/app/data/icseRoboticsAIClassX.js", "ICSE_ROBOTICS_AI_CLASS_X", "object", catalog => {
  const units = Array.isArray(catalog.units) ? catalog.units : [];
  return { board: "ICSE", class: "X", subject: "Robotics & Artificial Intelligence",
    counts: { units: units.length, questionRecords: summarizeQuestionRows(units.flatMap(u => Array.isArray(u.examQuestions) ? u.examQuestions : [])) } };
});

collectAdapter("ICSE_ROBOTICS_AI_QUESTION_BANK", "src/app/data/icseRoboticsAIQuestionBank.js", "ICSE_ROBOTICS_AI_SUPPLEMENTAL", "array", rows => ({
  board: "ICSE", subject: "Robotics & Artificial Intelligence",
  counts: { supplementalQuestions: summarizeQuestionRows(rows) },
}));

// ICSE practical metadata has deliberately null academic fields; do not mark it complete.
const practicalSourcePath = "src/app/data/practicals.js";
const practicalSource = fs.existsSync(path.join(ROOT, practicalSourcePath))
  ? fs.readFileSync(path.join(ROOT, practicalSourcePath), "utf8")
  : "";
const practicalSection = practicalSource.match(/const labAssignments\\s*=\\s*(\\[[\\s\\S]*?\\n\\];)/);
let practicalSummary = null;
if (practicalSection) {
  const literal = practicalSection[1].replace(/([{,]\\s*)([A-Za-z_$][\\w$]*)\\s*:/g, '$1"$2"').replace(/,\\s*([}\\]])/g, "$1").replace(/'/g, '"');
  try {
    const rows = JSON.parse(literal);
    const labs = rows.filter(row => row.assignmentType === "lab");
    const projects = rows.filter(row => row.assignmentType === "project");
    const completeness = practicalFieldStats(rows, ["programStatement", "solution", "expectedOutput"]);
    const syllabusProjects = readExportLiteral("src/lib/icseSyllabus.js", "ICSE_PROJECTS", "array");
    const projectCount = syllabusProjects.value?.length || 0;
    practicalSummary = {
      source: relative(path.join(ROOT, practicalSourcePath)),
      labAssignments: {
        total: labs.length,
        byClass: Object.fromEntries(["ICSE IX", "ICSE X"].map(name => [name, labs.filter(row => row.class === name).length])),
        authoredAcademicFields: practicalFieldStats(labs, ["programStatement", "solution", "expectedOutput"]),
      },
      registryProjectRows: projects.length,
      syllabusProjectRecords: projectCount,
      projectDetails: completeness,
      interpretation: "Registry metadata only: programStatement, solution and expectedOutput are assessed as authored only when non-placeholder; null fields remain incomplete.",
    };
  } catch (error) {
    adapterErrors.push({ id: "ICSE_PRACTICAL_REGISTRY", source: practicalSourcePath, error: `literal-parse-failed:${error.message}` });
  }
} else {
  adapterErrors.push({ id: "ICSE_PRACTICAL_REGISTRY", source: practicalSourcePath, error: "labAssignments-literal-not-found" });
}

// CBSE AI 843 includes theory and project records; keep separate from ISC 883.
collectAdapter("CBSE_AI_843", "src/app/data/cbse/cbse843-ai-2026-27.js", "CBSE_843_AI_2026_27", "object", catalog => ({
  board: "CBSE", subject: "Artificial Intelligence", courseCode: "843",
  counts: {
    classXITheoryUnits: Array.isArray(catalog.classXI?.theory) ? catalog.classXI.theory.length : Array.isArray(catalog.xiTheory) ? catalog.xiTheory.length : null,
    classXIITheoryUnits: Array.isArray(catalog.classXII?.theory) ? catalog.classXII.theory.length : Array.isArray(catalog.xiiTheory) ? catalog.xiiTheory.length : null,
    classXIProjects: Array.isArray(catalog.classXI?.projects) ? catalog.classXI.projects.length : null,
    classXIIProjects: Array.isArray(catalog.classXII?.projects) ? catalog.classXII.projects.length : null,
    availableTopLevelKeys: Object.keys(catalog),
  },
}));

const legacyAdapterTotals = {
  adaptersCompleted: legacyAdapters.length,
  adapterErrors: adapterErrors.length,
  boardFamilies: [...new Set(legacyAdapters.map(row => row.board))].sort(),
};

const totals = {
  subjectRegistries: subjects.length,
  populatedSubjects: subjects.filter(s => s.registryState === "populated").length,
  emptyBaselinePendingSubjects: subjects.filter(s => s.registryState === "empty-baseline-pending").length,
  emptyRegistrySubjects: subjects.filter(s => s.registryState === "empty-registry").length,
  registeredChapters: subjects.reduce((sum, s) => sum + s.chapterCounts.registered, 0),
  publishedChapters: subjects.reduce((sum, s) => sum + s.chapterCounts.published, 0),
  chaptersWithFiles: subjects.reduce((sum, s) => sum + s.chapterCounts.withFiles, 0),
  chaptersWithoutFiles: subjects.reduce((sum, s) => sum + s.chapterCounts.withoutFiles, 0),
  declaredPublishedRefsMissing: missingFiles.filter(f => f.kind === "chapter-reference" && f.severity === "high").length,
  questionRecords: subjects.reduce((sum, s) => sum + s.chapters.reduce((q, c) => q + c.questions.total, 0), 0),
  legacySourceFilesListed: legacyEvidence.length,
  legacyAdaptersCompleted: legacyAdapterTotals.adaptersCompleted,
  legacyAdapterErrors: legacyAdapterTotals.adapterErrors,
};

const report = {
  generatedAt: new Date().toISOString(),
  mode: "read-only",
  methodology: "BoardPrep board/class/subject registries and referenced chapter JSON; symlinks are not followed. Legacy source files are inventoried by path/size and are not executed.",
  evidenceLimitations: [
    "An empty subject registry is distinct from a missing file and does not prove the subject is absent from the wider application.",
    "Syllabus topic completeness is not inferred from chapter counts; retained official syllabus baselines and human academic sign-off are required.",
    "Legacy JS/TS modules are listed but not executed or parsed into counts because imports may have side effects and exports use different schemas.",
    "Published status is registry metadata; it is not a guarantee of answer-key accuracy, rendering quality, or student-facing availability.",
    "Question quality metrics use common field conventions and may not cover every subject-specific answer schema."
  ],
  boardPrep: { subjects, totals },
  legacySources: legacyEvidence,
  legacyAdapters,
  legacyAdapterErrors: adapterErrors,
  practicalRegistry: practicalSummary,
  missingFiles,
  unverified,
};

fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
fs.writeFileSync(OUT_JSON, JSON.stringify(report, null, 2) + "\n");

const rows = subjects.map(s => `| ${s.board} | ${s.classLabel} | ${s.subjectTitle} | ${s.registryState} | ${s.chapterCounts.registered} | ${s.chapterCounts.published} | ${s.chapterCounts.withFiles} | ${s.chapterCounts.withoutFiles} |`);
const markdown = [
  "# Target95 Subject Content Inventory",
  "",
  `Generated: ${report.generatedAt}`,
  "",
  "## Methodology",
  "",
  report.methodology,
  "",
  "## BoardPrep registry observations",
  "",
  "| Board | Class | Subject | Registry state | Registered | Published | Files present | Files absent |",
  "|---|---|---|---|---:|---:|---:|---:|",
  ...rows,
  "",
  "## Totals",
  "",
  ...Object.entries(totals).map(([key, value]) => `- ${key}: ${value}`),
  "",
  "## Legacy schema-adapter observations",
  "",
  ...legacyAdapters.map(row => `- ${row.id} (${row.board || "board unclassified"} ${row.class || ""} ${row.subject || ""}): ${JSON.stringify(row.counts)}`),
  "",
  "## Practical registry completeness",
  "",
  ...(practicalSummary ? [JSON.stringify(practicalSummary, null, 2)] : ["- Practical registry adapter not available."]),
  "",
  "## Adapter parse errors",
  "",
  ...(adapterErrors.length ? adapterErrors.map(e => `- ${e.id}: ${e.error}`) : ["- None."]),
  "",
  "## Declared file issues",
  "",
  ...(missingFiles.length ? missingFiles.map(f => `- ${f.board}/${f.classSlug}/${f.subject}${f.chapter ? `/${f.chapter}` : ""}: ${f.path} (${f.kind}; ${f.severity})`) : ["- No declared file issues found."]),
  "",
  "## Legacy source files listed (not executed)",
  "",
  ...legacyEvidence.map(f => `- ${f.path} (${f.bytes} bytes; ${f.kind})`),
  "",
  "## Evidence limitations",
  "",
  ...report.evidenceLimitations.map(x => `- ${x}`),
  "",
  `Unverified records: ${unverified.length}`,
  "",
  "Machine-readable report: `docs/audits/TARGET95_SUBJECT_CONTENT_INVENTORY.json`.",
  "",
].join("\n");
fs.writeFileSync(OUT_MD, markdown);
console.log(JSON.stringify({ totals, missingFiles: missingFiles.length, unverified: unverified.length, outputs: [relative(OUT_MD), relative(OUT_JSON)] }, null, 2));
