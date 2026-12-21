const LIMITS = Object.freeze({
  question: 2000,
  subject: 120,
  chapter: 120,
  difficulty: 40,
  questionType: 40,
});

function readText(value, field, maxLength) {
  if (value === undefined || value === null || value === "") return { ok: true, value: "" };
  if (typeof value !== "string") return { ok: false, error: `${field} must be text.` };
  const normalized = value.trim();
  if (normalized.length > maxLength) return { ok: false, error: `${field} is too long.` };
  return { ok: true, value: normalized };
}

export function parseAITutorRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, status: 400, error: "A JSON object is required." };
  }

  const question = readText(body.question, "Question", LIMITS.question);
  if (!question.ok) return { ok: false, status: 400, error: question.error };
  if (!question.value) return { ok: false, status: 400, error: "A question is required." };

  const context = {};
  for (const [field, limit] of Object.entries(LIMITS)) {
    if (field === "question") continue;
    const value = readText(body[field], field, limit);
    if (!value.ok) return { ok: false, status: 400, error: value.error };
    context[field] = value.value;
  }

  return {
    ok: true,
    value: {
      question: question.value,
      subject: context.subject,
      chapter: context.chapter,
      difficulty: context.difficulty,
      questionType: context.questionType,
    },
  };
}
