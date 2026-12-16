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
  if (path.isAbsolute(declaredPath) || declaredPath.split("/").some(part => part === ".." || part === "." || !part) || declaredPath.split(String.fromCharCode(92)).length > 1) {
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
    if (!classSlug || classSlug.includes("/") || classSlug.split(String.fromCharCode(92)).length > 1 || classSlug === "." || classSlug === "..") {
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
      if (!subjectSlug || subjectSlug.includes("/") || subjectSlug.split(String.fromCharCode(92)).length > 1 || subjectSlug === "." || subjectSlug === "..") {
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



// Allowlisted legacy source adapters. These scan source text only: no app module execution.
function staticCount(source, regex) { return [...source.matchAll(regex)].length; }

function extractStaticArray(source, declaration) {
  const pattern = new RegExp('(?:export\\s+)?const\\s+' + declaration + '\\s*=\\s*\\[', 'm');
  const match = pattern.exec(source);
  if (!match) return null;
  const start = match.index + match[0].length - 1;
  let depth = 0, quote = null, escaped = false, lineComment = false, blockComment = false;
  for (let i = start; i < source.length; i += 1) {
    const c = source[i], n = source[i + 1];
    if (lineComment) { if (c === String.fromCharCode(10)) lineComment = false; continue; }
    if (blockComment) { if (c === '*' && n === '/') { blockComment = false; i += 1; } continue; }
    if (quote !== null) {
      if (escaped) { escaped = false; continue; }
      if (c.charCodeAt(0) === 92) { escaped = true; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '/' && n === '/') { lineComment = true; i += 1; continue; }
    if (c === '/' && n === '*') { blockComment = true; i += 1; continue; }
    const code = c.charCodeAt(0);
    if (code === 39 || code === 34 || code === 96) { quote = c; continue; }
    if (c === '[') depth += 1;
    if (c === ']') { depth -= 1; if (depth === 0) return source.slice(start, i + 1); }
  }
  return null;
}
function staticArrayLength(literal) {
  if (!literal || literal[0] !== '[') return null;
  let count = 0, depth = 0, quote = null, escaped = false, lineComment = false, blockComment = false, token = false;
  for (let i = 1; i < literal.length - 1; i += 1) {
    const c = literal[i], n = literal[i + 1];
    if (lineComment) { if (c === String.fromCharCode(10)) lineComment = false; continue; }
    if (blockComment) { if (c === '*' && n === '/') { blockComment = false; i += 1; } continue; }
    if (quote !== null) {
      token = true;
      if (escaped) { escaped = false; continue; }
      if (c.charCodeAt(0) === 92) { escaped = true; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '/' && n === '/') { lineComment = true; i += 1; continue; }
    if (c === '/' && n === '*') { blockComment = true; i += 1; continue; }
    const code = c.charCodeAt(0);
    if (code === 39 || code === 34 || code === 96) { quote = c; token = true; continue; }
    if (c === '[' || c === '{' || c === '(') { depth += 1; token = true; continue; }
    if (c === ']' || c === '}' || c === ')') { depth -= 1; continue; }
    if (c === ',' && depth === 0) { if (token) count += 1; token = false; continue; }
    if (!/\\s/.test(c)) token = true;
  }
  if (token) count += 1;
  return count;
}
function addStaticAdapter(id, relativePath, build) {
  const absolute = path.join(ROOT, relativePath);
  if (!fs.existsSync(absolute)) { adapterErrors.push({ id, source: relativePath, error: 'source-file-missing' }); return; }
  const source = fs.readFileSync(absolute, 'utf8');
  legacyAdapters.push({ id, source: relative(relativePath), bytes: Buffer.byteLength(source), extraction: 'allowlisted-static-source-scan', ...build(source) });
}

const legacyAdapters = [];
const adapterErrors = [];

addStaticAdapter('ISC_XI_COMPUTER_SCIENCE', 'src/app/data/iscClassXIContent.js', source => {
  const literal = extractStaticArray(source, 'ISC_XI_CONTENT') || '';
  return { board: 'ISC', class: 'XI', subject: 'Computer Science', counts: {
    topicRecords: staticArrayLength(literal),
    mcqFactoryCalls: staticCount(literal, /\bmcq\s*\(/g),
    practiceFactoryCalls: staticCount(literal, /\bpractice\s*\(/g),
    learningObjectiveFields: staticCount(literal, /learningObjectives\s*:/g),
    keyConceptFields: staticCount(literal, /keyConcepts\s*:/g),
  }, evidenceLimit: 'Factory-call counts are source observations, not normalized question-bank counts.' };
});

addStaticAdapter('ISC_XII_COMPUTER_SCIENCE', 'src/app/data/iscXIIJavaPythonContent.js', source => {
  const exportStart = source.indexOf('export const ISC_XII_JAVA_PYTHON_CONTENT = {');
  const mapStart = exportStart < 0 ? -1 : source.indexOf('{', exportStart);
  const balancedEnd = (text, start, openChar, closeChar) => {
    let depth = 0, quote = null, escaped = false, line = false, block = false;
    for (let i = start; i < text.length; i += 1) {
      const ch = text[i], next = text[i + 1];
      if (line) { if (ch === String.fromCharCode(10)) line = false; continue; }
      if (block) { if (ch === '*' && next === '/') { block = false; i += 1; } continue; }
      if (quote !== null) { if (escaped) { escaped = false; continue; } if (ch.charCodeAt(0) === 92) { escaped = true; continue; } if (ch === quote) quote = null; continue; }
      if (ch === '/' && next === '/') { line = true; i += 1; continue; }
      if (ch === '/' && next === '*') { block = true; i += 1; continue; }
      const code = ch.charCodeAt(0); if (code === 39 || code === 34 || code === 96) { quote = ch; continue; }
      if (ch === openChar) depth += 1;
      if (ch === closeChar) { depth -= 1; if (depth === 0) return i + 1; }
    }
    return -1;
  };
  const mapEnd = mapStart < 0 ? -1 : balancedEnd(source, mapStart, '{', '}');
  const mapSource = mapEnd > mapStart ? source.slice(mapStart, mapEnd) : '';
  const chapterPattern = /^\\s{2,}([\"'])([^\"']+)\\1\\s*:/gm;
  const chapterMatches = [...mapSource.matchAll(chapterPattern)];
  const chapters = [];
  const allQuestions = [];
  for (let index = 0; index < chapterMatches.length; index += 1) {
    const match = chapterMatches[index];
    const key = match[2];
    const entryStart = match.index + match[0].length;
    const objectStart = mapSource.indexOf('{', entryStart);
    if (objectStart < 0) continue;
    const nextEntry = chapterMatches[index + 1]?.index ?? mapSource.length;
    if (objectStart >= nextEntry) continue;
    const objectEnd = balancedEnd(mapSource, objectStart, '{', '}');
    if (objectEnd < 0 || objectEnd > nextEntry + 2) continue;
    const chapterSource = mapSource.slice(objectStart, objectEnd);
    const practiceMatch = /\\bpractice\\s*:\\s*\\[/g.exec(chapterSource);
    if (!practiceMatch) { chapters.push({ chapterKey:key, practiceArrays:0, questionRecords:0, missingAnswer:0, missingExplanation:0, mcqRecords:0, duplicateQuestionTexts:0 }); continue; }
    const arrayStart = practiceMatch.index + practiceMatch[0].lastIndexOf('[');
    const arrayEnd = balancedEnd(chapterSource, arrayStart, '[', ']');
    const arraySource = arrayEnd > arrayStart ? chapterSource.slice(arrayStart + 1, arrayEnd - 1) : '';
    const objects = [];
    let depth = 0, quote = null, escaped = false, line = false, block = false, objectStartIndex = -1;
    for (let i = 0; i < arraySource.length; i += 1) {
      const ch = arraySource[i], next = arraySource[i + 1];
      if (line) { if (ch === String.fromCharCode(10)) line = false; continue; }
      if (block) { if (ch === '*' && next === '/') { block = false; i += 1; } continue; }
      if (quote !== null) { if (escaped) { escaped = false; continue; } if (ch.charCodeAt(0) === 92) { escaped = true; continue; } if (ch === quote) quote = null; continue; }
      if (ch === '/' && next === '/') { line = true; i += 1; continue; }
      if (ch === '/' && next === '*') { block = true; i += 1; continue; }
      const code = ch.charCodeAt(0); if (code === 39 || code === 34 || code === 96) { quote = ch; continue; }
      if (ch === '{') { if (depth === 0) objectStartIndex = i; depth += 1; }
      if (ch === '}') { depth -= 1; if (depth === 0 && objectStartIndex >= 0) { objects.push(arraySource.slice(objectStartIndex, i + 1)); objectStartIndex = -1; } }
    }
    const rows = objects.filter(item => /\\bquestion\\s*:/.test(item)).map(item => {
      const type = /\\btype\\s*:\\s*([\"'])(.*?)\\1/.exec(item)?.[2] || 'unknown';
      const question = /\\bquestion\\s*:\\s*([\"'])((?:\\\\.|(?!\\1)[\\s\\S])*?)\\1/.exec(item)?.[2] || '';
      const id = /\\b(?:id|questionId)\\s*:\\s*([\"'])(.*?)\\1/.exec(item)?.[2] || null;
      const row = { chapterKey:key, type, id, question, hasAnswer:/\\banswer\\s*:/.test(item), hasExplanation:/\\bexplanation\\s*:/.test(item), hasOptions:/\\boptions\\s*:/.test(item) };
      allQuestions.push(row); return row;
    });
    const normalized = new Map(); let duplicateCount = 0;
    for (const row of rows) { const normalizedText = row.question.toLowerCase().normalize('NFKC').replace(/[^a-z0-9]+/g, ' ').trim(); if (normalizedText && normalized.has(normalizedText)) duplicateCount += 1; else if (normalizedText) normalized.set(normalizedText, row); }
    chapters.push({ chapterKey:key, practiceArrays:1, questionRecords:rows.length, mcqRecords:rows.filter(row => row.type === 'mcq').length, missingAnswer:rows.filter(row => !row.hasAnswer).length, missingExplanation:rows.filter(row => !row.hasExplanation).length, missingOptions:rows.filter(row => row.type === 'mcq' && !row.hasOptions).length, duplicateQuestionTexts:duplicateCount });
  }
  const duplicateTexts = new Map(); const duplicates = [];
  for (const row of allQuestions) { const key = row.question.toLowerCase().normalize('NFKC').replace(/[^a-z0-9]+/g, ' ').trim(); if (!key) continue; if (duplicateTexts.has(key)) duplicates.push({ firstChapter:duplicateTexts.get(key).chapterKey, duplicateChapter:row.chapterKey, firstId:duplicateTexts.get(key).id, duplicateId:row.id, question:row.question.slice(0,160) }); else duplicateTexts.set(key,row); }
  const sum = field => chapters.reduce((total, chapter) => total + chapter[field], 0);
  return { board:'ISC', class:'XII', subject:'Computer Science', counts:{ chapterRecords:chapterMatches.length, practiceArrays:sum('practiceArrays'), questionRecords:allQuestions.length, mcqRecords:sum('mcqRecords'), questionsWithoutAnswerField:sum('missingAnswer'), questionsWithoutExplanationField:sum('missingExplanation'), mcqWithoutOptions:sum('missingOptions'), duplicateQuestionTexts:duplicates.length }, chapters, duplicateQuestionTexts:duplicates, measurement:{ questionRecords:'question objects extracted from each chapter practice array', missingExplanation:'question objects without an explanation property', duplicateQuestionTexts:'exact normalized question text within this source map' }, evidenceLimit:'Static object-literal parsing only; field presence does not validate answer correctness, explanation quality, syllabus completeness or runtime rendering.' };
});
addStaticAdapter('ISC_AI_883', 'src/app/data/iscArtificialIntelligencePractice.js', source => {
  function parseCalls(literal) {
    const rows = [];
    const re = /\bq\s*\(/g;
    let match;
    while ((match = re.exec(literal || ''))) {
      const open = match.index + match[0].lastIndexOf('(');
      let depth = 0, quote = null, escaped = false, line = false, block = false, end = -1;
      for (let i = open; i < literal.length; i += 1) {
        const ch = literal[i], next = literal[i + 1];
        if (line) { if (ch === String.fromCharCode(10)) line = false; continue; }
        if (block) { if (ch === '*' && next === '/') { block = false; i += 1; } continue; }
        if (quote !== null) { if (escaped) { escaped = false; continue; } if (ch.charCodeAt(0) === 92) { escaped = true; continue; } if (ch === quote) quote = null; continue; }
        if (ch === '/' && next === '/') { line = true; i += 1; continue; }
        if (ch === '/' && next === '*') { block = true; i += 1; continue; }
        const code = ch.charCodeAt(0); if (code === 39 || code === 34 || code === 96) { quote = ch; continue; }
        if (ch === '(') depth += 1;
        if (ch === ')') { depth -= 1; if (depth === 0) { end = i; break; } }
      }
      if (end < 0) { rows.push({ malformed: true }); continue; }
      const argsText = literal.slice(open + 1, end);
      let args = 0, nested = 0, argQuote = null, argEscaped = false, argLine = false, argBlock = false, token = false;
      for (let i = 0; i < argsText.length; i += 1) {
        const ch = argsText[i], next = argsText[i + 1];
        if (argLine) { if (ch === String.fromCharCode(10)) argLine = false; continue; }
        if (argBlock) { if (ch === '*' && next === '/') { argBlock = false; i += 1; } continue; }
        if (argQuote !== null) { token = true; if (argEscaped) { argEscaped = false; continue; } if (ch.charCodeAt(0) === 92) { argEscaped = true; continue; } if (ch === argQuote) argQuote = null; continue; }
        if (ch === '/' && next === '/') { argLine = true; i += 1; continue; }
        if (ch === '/' && next === '*') { argBlock = true; i += 1; continue; }
        const code = ch.charCodeAt(0); if (code === 39 || code === 34 || code === 96) { argQuote = ch; token = true; continue; }
        if (ch === '(' || ch === '[' || ch === '{') { nested += 1; token = true; continue; }
        if (ch === ')' || ch === ']' || ch === '}') { nested -= 1; continue; }
        if (ch === ',' && nested === 0) { args += 1; token = false; continue; }
        if (!/\s/.test(ch)) token = true;
      }
      if (token) args += 1;
      const id = /^\s*(['"])(.*?)\1\s*,/.exec(argsText);
      const unitId = /^\s*(['"])(.*?)\1\s*,\s*(['"])(.*?)\3\s*,/.exec(argsText);
      rows.push({ malformed: false, argCount: args, id: id ? id[2] : null, unitId: unitId ? unitId[4] : null });
      re.lastIndex = end + 1;
    }
    return rows;
  }
  const xi = parseCalls(extractStaticArray(source, 'ISC_AI_XI_PRACTICE') || '');
  const xii = parseCalls(extractStaticArray(source, 'ISC_AI_XII_PRACTICE') || '');
  const duplicateIds = rows => { const ids = new Map(); for (const row of rows) if (row.id) ids.set(row.id, (ids.get(row.id) || 0) + 1); return [...ids].filter(([, n]) => n > 1).map(([id, count]) => ({ id, count })); };
  const summarize = rows => ({ questionRecords: rows.length, malformedCalls: rows.filter(r => r.malformed).length, missingId: rows.filter(r => !r.id).length, missingUnitId: rows.filter(r => !r.unitId).length, missingAnswerArgument: rows.filter(r => !r.malformed && r.argCount < 8).length, missingExplanationArgument: rows.filter(r => !r.malformed && r.argCount < 9).length, optionsArgumentPresent: rows.filter(r => !r.malformed && r.argCount >= 10).length, duplicateIds: duplicateIds(rows) });
  const combined = [...xi, ...xii];
  return { board: 'ISC', subject: 'Artificial Intelligence', courseCode: '883', counts: { classXI: summarize(xi), classXII: summarize(xii), combinedQuestionRecords: combined.length, combinedMalformedCalls: combined.filter(r => r.malformed).length, combinedDuplicateIds: duplicateIds(combined) }, measurement: { questionRecords: 'balanced q(...) calls within each exported class practice array', answer: 'q() positional argument 8 (1-based)', explanation: 'q() positional argument 9 (1-based)', options: 'optional q() positional argument 10 (1-based)' }, evidenceLimit: 'Counts positional argument presence and IDs only; does not execute q(), assess correctness or certify syllabus completeness.' };
});
addStaticAdapter('ICSE_ROBOTICS_AI', 'src/app/data/icseRoboticsAI.js', source => {
  const extract = (text, classLabel, file) => {
    const rows = [];
    const re = /\{\s*id\s*:\s*(['"])(.*?)\1[\s\S]*?\bquestion\s*:\s*(['"])((?:\\.|(?!\3)[\s\S])*?)\3[\s\S]*?\}/g;
    let m;
    while ((m = re.exec(text))) rows.push({ id: m[2], question: m[4].replace(/\\(["'`\\])/g, '$1'), class: classLabel, source: file });
    return rows;
  };
  const normalize = value => value.toLowerCase().normalize('NFKC').replace(/[^a-z0-9]+/g, ' ').trim();
  const ixStart = source.indexOf('classIX:'), xStart = source.indexOf('classX:'), endClass = source.indexOf('projectFramework:');
  const primaryIX = extract(source.slice(ixStart, xStart), 'IX', 'icseRoboticsAI.js');
  const primaryX = extract(source.slice(xStart, endClass), 'X', 'icseRoboticsAI.js');
  const xPath = path.join(ROOT, 'src/app/data/icseRoboticsAIClassX.js');
  const xSource = fs.existsSync(xPath) ? fs.readFileSync(xPath, 'utf8') : '';
  const supPath = path.join(ROOT, 'src/app/data/icseRoboticsAIQuestionBank.js');
  const supSource = fs.existsSync(supPath) ? fs.readFileSync(supPath, 'utf8') : '';
  const extraX = extract(xSource, 'X', 'icseRoboticsAIClassX.js');
  const supplemental = extract(supSource, 'IX-supplemental', 'icseRoboticsAIQuestionBank.js');
  const all = [...primaryIX, ...primaryX, ...extraX, ...supplemental];
  const ids = new Map(), texts = new Map(), duplicateIds = [], duplicateQuestionTexts = [], crossSourceTextMatches = [];
  for (const row of all) {
    if (ids.has(row.id)) duplicateIds.push({ id: row.id, first: ids.get(row.id).source, duplicate: row.source }); else ids.set(row.id, row);
    const key = normalize(row.question);
    if (texts.has(key)) { const first = texts.get(key); duplicateQuestionTexts.push({ firstId: first.id, duplicateId: row.id, firstSource: first.source, duplicateSource: row.source }); if (first.source !== row.source) crossSourceTextMatches.push({ firstId: first.id, duplicateId: row.id, firstSource: first.source, duplicateSource: row.source }); }
    else texts.set(key, row);
  }
  const ixText = source.slice(ixStart, xStart), xText = source.slice(xStart, endClass);
  return { board: 'ICSE', subject: 'Robotics & Artificial Intelligence', counts: { classIXPrimaryQuestionRecords: primaryIX.length, classXPrimaryQuestionRecords: primaryX.length, classXSupplementalQuestionRecords: extraX.length, classIXSupplementalQuestionRecords: supplemental.length, parsedRecords: all.length, uniqueQuestionTexts: texts.size, exactDuplicateIds: duplicateIds.length, duplicateQuestionTexts: duplicateQuestionTexts.length, crossSourceTextMatches: crossSourceTextMatches.length }, duplicateIds, duplicateQuestionTexts, crossSourceTextMatches, evidenceLimit: 'Static source extraction flags exact normalized text duplicates. Semantically equivalent questions require teacher review.' };
});
addStaticAdapter('ICSE_PRACTICAL_REGISTRY', 'src/app/data/practicals.js', source => {
  const labs = extractStaticArray(source, 'labAssignments') || '';
  const syllabusPath = path.join(ROOT, 'src/lib/icseSyllabus.js');
  const syllabusSource = fs.existsSync(syllabusPath) ? fs.readFileSync(syllabusPath, 'utf8') : '';
  const canonicalProjects = extractStaticArray(syllabusSource, 'ICSE_PROJECTS');
  const classIXLabRows = staticCount(labs, /class\s*:\s*["']ICSE IX["']/g);
  const classXLabRows = staticCount(labs, /class\s*:\s*["']ICSE X["']/g);
  const placeholderFields = Object.fromEntries(['programStatement', 'solution', 'expectedOutput'].map(field => [
    field, staticCount(labs, new RegExp('\\b' + field + '\\s*:\\s*null', 'g')),
  ]));
  return {
    board: 'ICSE',
    counts: {
      labRows: classIXLabRows + classXLabRows,
      classIXLabRows,
      classXLabRows,
      projectsSourceAlias: 'ICSE_PROJECTS imported from canonical syllabus registry',
      canonicalSyllabusProjectRecords: staticArrayLength(canonicalProjects),
      placeholderFields,
      authoredLabRows: 0,
      fullyAuthoredPracticalRows: 0,
    },
    evidenceLimit: 'ICSE practical registry is metadata-only. Each lab row has null programStatement, solution and expectedOutput fields; canonical ICSE_PROJECTS entries require separate authored deliverable review.',
  };
});
addStaticAdapter('CBSE_AI_843', 'src/app/data/cbse/cbse843-ai-2026-27.js', source => {
  const literal = name => extractStaticArray(source, name) || '';
  const records = name => staticCount(literal(name), /\{\s*id\s*:/g);
  const unitData = name => { const text = literal(name); return { units: staticCount(text, /\bunit\s*\(/g), topicLines: staticCount(text, /^\s{4,}['"][^'"]+['"]\s*,?$/gm), outcomeArrays: staticCount(text, /\],\s*\[/g) }; };
  const xi = unitData('CBSE_843_XI_THEORY'), xii = unitData('CBSE_843_XII_THEORY');
  return { board: 'CBSE', subject: 'Artificial Intelligence', courseCode: '843', session: '2026-27', counts: { classXI: { ...xi, projects: records('CBSE_843_XI_PROJECTS') }, classXII: { ...xii, projects: records('CBSE_843_XII_PROJECTS') } }, measurement: { units: 'unit(...) factory calls inside exported theory arrays', topicLines: 'quoted literal topic lines inside theory arrays', projects: 'objects with id properties inside exported project arrays' }, evidenceLimit: 'Source structure counts only; official curriculum completeness and project deliverable quality require academic review.' };
});

const adapterTotals = { adaptersCompleted: legacyAdapters.length, adapterErrors: adapterErrors.length };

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
  legacyAdaptersCompleted: adapterTotals.adaptersCompleted,
  legacyAdapterErrors: adapterTotals.adapterErrors,
};

const report = {
  generatedAt: new Date().toISOString(),
  mode: "read-only",
  methodology: "BoardPrep board/class/subject registries and referenced chapter JSON; symlinks are not followed. Allowlisted legacy JavaScript data modules are inspected as source text only and never executed.",
  evidenceLimitations: [
    "An empty subject registry is distinct from a missing file and does not prove the subject is absent from the wider application.",
    "Syllabus topic completeness is not inferred from chapter counts; retained official syllabus baselines and human academic sign-off are required.",
    "Allowlisted legacy JS/TS modules are scanned as source text only; factory-call and field-occurrence metrics are explicitly marked as source observations and are not certified question totals.",
    "Published status is registry metadata; it is not a guarantee of answer-key accuracy, rendering quality, or student-facing availability.",
    "Question quality metrics use common field conventions and may not cover every subject-specific answer schema."
  ],
  boardPrep: { subjects, totals },
  legacySources: legacyEvidence,
  legacyAdapters,
  legacyAdapterErrors: adapterErrors,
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
  "## Legacy schema-adapter observations",
  "",
  ...legacyAdapters.map(adapter => `- ${adapter.id} (${adapter.source}; ${adapter.extraction}): ${JSON.stringify(adapter.counts)}`),
  "",
  "## Adapter errors",
  "",
  ...(adapterErrors.length ? adapterErrors.map(error => `- ${error.id}: ${error.error}`) : ["- None."]),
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
