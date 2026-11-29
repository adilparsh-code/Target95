// Server-only chapter page data resolver.
// Keep filesystem-backed Markdown loading out of client component dependency graphs.

import { resolveStudyChapter } from "@/lib/studyCenter";
import { getMarkdownChapterContent } from "@/lib/markdownContent";
import getQuestionBankChapter from "@/lib/questionBankAdapter";
import { getChapterBySlug as getRichChapterBySlug } from "@/app/data/chapter-content";

/**
 * Resolve all server-side data needed by a student chapter page in one place.
 * Legacy registries remain supported behind this boundary during migration.
 */
export function getChapterPageData(slug) {
  if (!slug || typeof slug !== "string") return null;

  const chapter = resolveStudyChapter(slug);
  if (!chapter) return null;

  const contentSlug = chapter.contentSlug || slug;
  const registrySlug = contentSlug === "constructors" ? "constructor"
    : contentSlug === "introduction-to-java" ? "introduction"
    : contentSlug;

  let content = null;
  try {
    content = getRichChapterBySlug(registrySlug);
    if (!content) {
      const markdownSlug = registrySlug === "introduction-to-java" ? "introduction" : registrySlug;
      content = getMarkdownChapterContent(markdownSlug)?.content ?? null;
    }
  } catch {
    // Optional authored content must not take down the chapter route.
    content = null;
  }

  let questions = null;
  try {
    questions = getQuestionBankChapter(slug);
  } catch {
    // Keep the learning page available if an optional question bank is invalid.
    questions = null;
  }

  return { chapter, content, questions };
}
