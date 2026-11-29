// Client-safe selectors for Target95's unified content catalog.
// Server-only file-system and question-bank loaders live in ./server.js.

import { getPracticeUrl as buildPracticeUrl } from "@/lib/practiceUrls";
import { validateCatalog } from "@/content/validate.mjs";
import { getCatalog } from "./staticSource";
import { questionBelongsToChapter } from "@/content/normalize.mjs";
import { resolveStudyChapter, getStudyChapters } from "@/lib/studyCenter";
import { classIXJavaChapters } from "@/app/data/javaCurriculum";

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
export function getStudyChapterList({ className = null } = {}) {
  if (className === "ICSE IX") {
    return classIXJavaChapters.map((item) => {
      const resolved = resolveStudyChapter(item.slug);
      return resolved ? { ...resolved, routeSlug: item.slug } : null;
    }).filter(Boolean);
  }
  return getStudyChapters().map((chapter) => ({
    ...chapter,
    routeSlug: chapter.canonicalSlug || chapter.slug,
  }));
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

export function getQuestions({ chapter, type, difficulty } = {}) {
  const { questions, aliasIndex } = getCatalog();
  const chapterId = chapter ? aliasIndex.get(chapter) || chapter : null;
  return questions.filter(
    (question) =>
      (!chapterId || questionBelongsToChapter(question, chapterId)) &&
      (!type || question.type === type) &&
      (!difficulty || question.difficulty === difficulty),
  );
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
export function searchStudyChapters(query, { className = null } = {}) {
  const term = String(query || "").trim().toLowerCase();
  const chapters = getStudyChapterList({ className });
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
