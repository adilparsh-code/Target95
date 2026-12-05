// Client-safe selectors for Target95's unified content catalog.
// Server-only file-system and question-bank loaders live in ./server.js.

import { getPracticeUrl as buildPracticeUrl } from "@/lib/practiceUrls";
import { validateCatalog } from "@/content/validate.mjs";
import { getCatalog } from "./staticSource";
import { questionBelongsToChapter } from "@/content/normalize.mjs";
import { resolveStudyChapter, getStudyChapters } from "@/lib/studyCenter";
import { classIXJavaChapters } from "@/app/data/javaCurriculum";
import { matchesNormalizedChapterFilters } from "./searchFilters.mjs";

export function getChapters({ subject } = {}) {
  const { chapters } = getCatalog();
  return subject ? chapters.filter((chapter) => chapter.subject === subject) : chapters;
}

/** Resolve a chapter by id, slug or any alias. Returns null when unknown. */
export function getChapter(slugOrId) {
  if (!slugOrId) return null;
  const { chapters, aliasIndex } = getCatalog();
  const id = aliasIndex.get(slugOrId) || slugOrId;
  return chapters.find((chapter) => chapter.id === id) || null;
}

/** Board-aware chapter list used by student study navigation. */
function matchesStudyChapterFilters(chapter, { board = null, className = null, subject = null } = {}) {
  const chapterBoard = String(chapter.board || chapter.canonicalMetadata?.board || "").toUpperCase();
  const chapterClass = String(chapter.class || chapter.canonicalMetadata?.class || "").toUpperCase();
  const chapterSubject = String(chapter.subject || chapter.canonicalMetadata?.subject || "").toLowerCase();
  const normalizedBoard = String(board || "").toUpperCase();
  const normalizedClass = String(className || "").toUpperCase();
  const normalizedSubject = String(subject || "").toLowerCase();

  if (normalizedBoard && chapterBoard !== normalizedBoard) return false;
  if (normalizedClass && chapterClass !== normalizedClass) return false;
  if (normalizedSubject && !chapterSubject.includes(normalizedSubject)) return false;
  return true;
}

export function getStudyChapterList(filters = {}) {
  const className = filters.className || filters.classNames?.[0] || null;
  // Class IX uses its intentionally curated Java syllabus list. Preserve that
  // source when normalized personalization filters are passed as arrays.
  const chapters = className === "ICSE IX"
    ? classIXJavaChapters.map((item) => {
        const resolved = resolveStudyChapter(item.slug);
        return resolved ? { ...resolved, routeSlug: item.slug } : null;
      }).filter(Boolean)
    : getStudyChapters().map((chapter) => ({
        ...chapter,
        routeSlug: chapter.canonicalSlug || chapter.slug,
      }));

  return chapters.filter((chapter) =>
    filters.boards || filters.classNames || filters.subjects
      ? matchesNormalizedChapterFilters(chapter, filters)
      : matchesStudyChapterFilters(chapter, filters)
  );
}

export function getChapterMetadata(slug) {
  if (!slug || typeof slug !== "string") return null;
  const resolved = resolveStudyChapter(slug);
  if (!resolved) return null;
  const canonical = getChapter(slug);
  return {
    ...resolved,
    routeSlug: canonical?.slug || resolved.canonicalSlug || slug,
    canonicalChapter: canonical,
  };
}

/**
 * Return questions from the unified catalog, applying academic filters at the
 * content boundary so callers do not each reimplement board/class/subject checks.
 * Existing chapter/type/difficulty selectors remain backward-compatible.
 */
export function getQuestions({ chapter, type, difficulty, board, className, subject } = {}) {
  const { questions, aliasIndex } = getCatalog();
  const chapterId = chapter ? aliasIndex.get(chapter) || chapter : null;
  const normalizedBoard = String(board || "").trim().toUpperCase();
  const normalizedClass = String(className || "").trim().toUpperCase();
  const normalizedSubject = String(subject || "").trim().toLowerCase();

  return questions.filter((question) => {
    if (chapterId && !questionBelongsToChapter(question, chapterId)) return false;
    if (type && question.type !== type) return false;
    if (difficulty && question.difficulty !== difficulty) return false;
    if (normalizedBoard && String(question.board || "").toUpperCase() !== normalizedBoard) return false;
    if (normalizedClass && String(question.class || "").toUpperCase() !== normalizedClass) return false;
    if (normalizedSubject && !String(question.subject || "").toLowerCase().includes(normalizedSubject)) return false;
    return true;
  });
}

/** Reuses the existing practiceUrls helper so route logic stays in one place. */
export function getPracticeUrl(chapter) {
  const resolved = typeof chapter === "string" ? getChapter(chapter) : chapter;
  return buildPracticeUrl(resolved?.subject || "java", resolved?.slug || null);
}

export function getCatalogFindings() {
  const { chapters, questions } = getCatalog();
  return validateCatalog({ chapters, questions });
}

/** Study-note search projection exposed through the shared content boundary. */
export function searchStudyChapters(query, filters = {}) {
  const term = String(query || "").trim().toLowerCase();
  const chapters = getStudyChapterList(filters);
  if (!term) return chapters;
  return chapters.filter((chapter) => {
    const study = chapter.studyData || {};
    const examples = Array.isArray(study.examples)
      ? study.examples
      : Object.values(study.examples || {}).flat();
    const searchable = [
      chapter.title,
      chapter.slug,
      study.intro,
      study.summary,
      ...(study.concepts || []),
      ...(study.definitions || []),
      ...(study.notes || []),
      ...(study.tips || []),
      ...(study.mistakes || []),
      ...(study.learningObjectives || []),
      ...(study.importantExamPoints || []),
      ...(study.commonMistakes || []),
      ...(study.quickRevision || []),
      ...(study.relatedTopics || []),
      ...(study.faqs || []).flatMap((item) => [item.question, item.answer]),
      ...examples.flatMap((item) => [item?.title, item?.code]),
    ].filter(Boolean).join(" ").toLowerCase();
    return searchable.includes(term);
  });
}
