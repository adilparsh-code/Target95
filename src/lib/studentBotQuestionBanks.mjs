import mockTestQuestions from "../app/data/mock-test/mockTestQuestions.js";
import { getCBSEMockQuestions } from "../app/data/cbse/mock-tests-2026-27.js";
import { ISC_AI_883_PRACTICE } from "../app/data/iscArtificialIntelligencePractice.js";
import { evaluateMockTestAnswer } from "./mocktest.js";

const CLASS_TO_NUMBER = Object.freeze({
  "icse-class-9": 9, "icse-class-10": 10, "isc-class-11": 11, "isc-class-12": 12,
  "class-9": 9, "class-10": 10, "class-11": 11, "class-12": 12,
});

function hasVerifiedAnswerKey(question) {
  const key = question?.correctAnswer ?? question?.answer;
  return typeof key === "string" ? key.trim().length > 0 : Number.isFinite(key);
}

function toPublicQuestion(question) {
  return {
    id: String(question.id),
    question: String(question.question || ""),
    options: Array.isArray(question.options) ? question.options.map(String) : [],
    marks: Number(question.marks) > 0 ? Number(question.marks) : 1,
    type: String(question.type || question.questionType || "short-answer"),
    topic: String(question.topic || question.unit || question.chapter || ""),
    chapter: String(question.chapter || question.topicId || question.unitId || ""),
    ...(typeof question.code === "string" ? { code: question.code } : {}),
    ...(typeof question.passage === "string" ? { passage: question.passage } : {}),
  };
}

export function getStudentBotQuestionPool(context) {
  if (!context) return [];
  const classNumber = CLASS_TO_NUMBER[context.classId];
  if (!classNumber) return [];
  if (context.board === "cbse" && !context.classId.startsWith("class-")) return [];
  if (context.board === "cisce" && context.classId.startsWith("class-")) return [];

  if (context.board === "cisce" && context.subjectId === "java") {
    const expectedCategory = classNumber <= 10 ? `icse-class-${classNumber}` : `isc-class-${classNumber}`;
    return mockTestQuestions
      .filter((q) => q.category === expectedCategory && q.subject === "Computer Science" && hasVerifiedAnswerKey(q) && !/python/i.test(q.question || "") && !/python/i.test(q.topic || ""))
      .map(toPublicQuestion);
  }

  if (context.board === "cisce" && context.subjectId === "ai" && classNumber >= 11) {
    const source = classNumber === 11 ? ISC_AI_883_PRACTICE.classXI : ISC_AI_883_PRACTICE.classXII;
    return source.filter(hasVerifiedAnswerKey).map((q) => ({ ...toPublicQuestion(q), topic: q.unit }));
  }

  if (context.board === "cbse") {
    const subjectCode = String(context.subjectId);
    return getCBSEMockQuestions(classNumber, subjectCode, 1000).filter(hasVerifiedAnswerKey).map((q) => ({
      ...toPublicQuestion(q),
      topic: String(q.topicId || q.chapter || q.topic || ""),
      subjectCode,
    }));
  }

  return [];
}

export function getStudentBotPrivateQuestion(context, questionId) {
  if (!context || typeof questionId !== "string") return null;
  const classNumber = CLASS_TO_NUMBER[context.classId];
  if (!classNumber) return null;
  if (context.board === "cbse" && !context.classId.startsWith("class-")) return null;
  if (context.board === "cisce" && context.classId.startsWith("class-")) return null;

  if (context.board === "cisce" && context.subjectId === "java") {
    const category = classNumber <= 10 ? `icse-class-${classNumber}` : `isc-class-${classNumber}`;
    return mockTestQuestions.find((q) => q.category === category && q.subject === "Computer Science" && hasVerifiedAnswerKey(q) && !/python/i.test(q.question || "") && !/python/i.test(q.topic || "") && String(q.id) === questionId) || null;
  }
  if (context.board === "cisce" && context.subjectId === "ai" && classNumber >= 11) {
    const source = classNumber === 11 ? ISC_AI_883_PRACTICE.classXI : ISC_AI_883_PRACTICE.classXII;
    return source.find((q) => hasVerifiedAnswerKey(q) && String(q.id) === questionId) || null;
  }
  if (context.board === "cbse") {
    const subjectCode = String(context.subjectId);
    return getCBSEMockQuestions(classNumber, subjectCode, 1000).find((q) => hasVerifiedAnswerKey(q) && String(q.id) === questionId) || null;
  }
  return null;
}

export function gradeStudentBotAnswers(context, questions, answers) {
  const review = questions.map((publicQuestion) => {
    const source = getStudentBotPrivateQuestion(context, String(publicQuestion.id));
    if (!source) throw new Error("A selected practice question is no longer available.");
    const raw = answers[String(publicQuestion.id)];
    const userAnswer = typeof raw === "string" ? raw.slice(0, 5000).trim() : "";
    const key = source.correctAnswer ?? source.answer;
    const type = String(source.type || source.questionType || "").toLowerCase();
    const objectivelyScorable = ["mcq", "output", "true-false", "assertion-reason"].includes(type);
    const correct = objectivelyScorable && Boolean(userAnswer)
      && evaluateMockTestAnswer({ ...source, answer: key, type }, userAnswer);
    const marks = Number(source.marks) > 0 ? Number(source.marks) : 1;
    return {
      questionId: String(publicQuestion.id),
      userAnswer: userAnswer || "No answer",
      isCorrect: objectivelyScorable ? correct : null,
      scoringStatus: objectivelyScorable ? "auto_scored" : userAnswer ? "teacher_review_required" : "unanswered",
      marks,
      marksAwarded: objectivelyScorable && correct ? marks : 0,
      explanation: String(source.explanation || ""),
      correctAnswer: objectivelyScorable ? String(key ?? "") : "",
    };
  });

  const totalMarks = review.reduce((sum, item) => sum + item.marks, 0);
  const marksObtained = review.reduce((sum, item) => sum + item.marksAwarded, 0);
  const correctCount = review.filter((item) => item.isCorrect === true).length;
  const unansweredCount = review.filter((item) => item.userAnswer === "No answer").length;
  const teacherReviewCount = review.filter((item) => item.scoringStatus === "teacher_review_required").length;
  const autoScoredCount = review.filter((item) => item.scoringStatus === "auto_scored").length;
  const wrongCount = review.filter((item) => item.isCorrect === false).length;
  const totalQuestions = review.length;
  return {
    review,
    totalQuestions,
    autoScoredCount,
    teacherReviewCount,
    correctCount,
    wrongCount,
    unansweredCount,
    marksObtained,
    totalMarks,
    percentage: totalMarks ? Math.round((marksObtained / totalMarks) * 100) : 0,
    accuracy: autoScoredCount
      ? Math.round((correctCount / autoScoredCount) * 100)
      : 0,
  };
}

function normalise(value) {
  return String(value).trim().toLocaleLowerCase("en").replace(/\s+/g, " ");
}
