import subjects from "@/app/data/subjects";
import { classIXJavaChapters, javaQuestions, javaSubject, getAuthoredJavaQuestions } from "@/app/data/javaCurriculum";
import { chapterQuestionBankBySlug } from "@/lib/javaChapterQuestionBank";

// The single read model for the learning journey: subject → chapter → question.
// A future content API can provide this shape without changing consuming pages.
export const curriculum = subjects.map((subject) => {
  if (subject.id !== "java") return { ...subject, chapters: [] };

  return {
    ...subject,
    chapters: javaSubject.chapters.map((chapter) => {
      // Prefer the real authored question bank. If no bank exists for this
      // chapter, expose only individually authored curriculum questions;
      // generated scaffolding must never appear in student-facing practice.
      const realQuestions = chapterQuestionBankBySlug[chapter.slug];
      const questions = realQuestions?.length
        ? realQuestions
        : getAuthoredJavaQuestions(chapter);

      return { ...chapter, questions, questionCount: questions.length };
    }),
  };
});

export function getSubjectContent(subjectId) {
  return curriculum.find((subject) => subject.id === subjectId);
}

export function getSubjectContentForClass(subjectId, className) {
  const subject = getSubjectContent(subjectId);
  if (!subject || className !== "ICSE IX") return subject;

  const allowedSlugs = new Set(classIXJavaChapters.map((chapter) => chapter.slug));
  return {
    ...subject,
    chapters: subject.chapters.filter((chapter) => allowedSlugs.has(chapter.slug)),
    estimatedStudyTime: classIXJavaChapters.reduce(
      (total, chapter) => total + chapter.estimatedTime,
      0
    ),
  };
}

export function getChapterSlugs(subjectId) {
  const subject = getSubjectContent(subjectId);
  return subject?.chapters.map((chapter) => ({ chapter: chapter.slug })) ?? [];
}

export function getChapterContent(subjectId, chapterSlug) {
  return getSubjectContent(subjectId)?.chapters.find((chapter) => chapter.slug === chapterSlug);
}

export function getChapterQuestions(subjectId, chapterSlug) {
  return getChapterContent(subjectId, chapterSlug)?.questions ?? [];
}

export function getQuestionContent(subjectId, chapterSlug, questionId) {
  return getChapterQuestions(subjectId, chapterSlug).find((question) => String(question.id) === String(questionId));
}

// Compatibility export for legacy consumers: filter all generated scaffolding.
export const javaLearningQuestions = javaQuestions.filter((question) => {
  const chapter = javaSubject.chapters.find((item) => item.slug === question.chapter);
  return chapter
    ? getAuthoredJavaQuestions(chapter).some((item) => item.id === question.id)
    : false;
});
