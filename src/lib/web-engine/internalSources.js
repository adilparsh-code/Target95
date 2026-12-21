import "server-only";

import { searchOfficeContent } from "@/data/office";
import { getStudyChapters, searchStudyContent } from "@/lib/studyCenter";
import { questions } from "@/app/data/questions";
import { getBoards, getSubjects, getPublishedChapters, getChapter } from "@/lib/boardprepCurriculum.mjs";
import { getCBSEChapters } from "@/app/data/cbse/chapters";
import { getCBSEMockQuestions } from "@/app/data/cbse/mock-tests-2026-27";
import { createInternalSearchAdapter } from "./internalSearch.mjs";
import { createBoardPrepSearchAdapter } from "./boardprepSearch.mjs";

/**
 * Server-only composition root. The legacy CISCE and CBSE question records
 * include answer-bearing fields, so they are imported only here and reduced
 * to search-only display DTOs inside the injected adapter. Never import this
 * module from a client component.
 */
const searchCisceQuestionProjection = (query) => {
  const term = String(query || "").toLowerCase();
  return questions.filter((question) => [
    question.title,
    question.question,
    question.chapter,
    question.subject,
    ...(question.tags || []),
  ].join(" ").toLowerCase().includes(term)).map((question) => ({
    id: question.id,
    question: question.question,
    chapterSlug: String(question.chapter || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    chapterTitle: question.chapter,
    difficulty: question.difficulty,
    type: question.type,
  }));
};

const searchCbseQuestions = (classNumber, subjectCode) =>
  getCBSEMockQuestions(Number(classNumber), String(subjectCode), 1000);

const searchBoardPrepContent = createBoardPrepSearchAdapter({ getBoards, getSubjects, getPublishedChapters, getChapter });

export const searchTarget95Content = createInternalSearchAdapter({
  searchOfficeContent,
  searchStudyContent,
  getStudyChapters,
  searchQuestions: searchCisceQuestionProjection,
  searchBoardPrepContent,
  getCBSEChapters,
  getCBSEPracticeQuestions: searchCbseQuestions,
});
