const BOARD_ALIASES = Object.freeze({
  cisce: ["ICSE", "ISC"],
  icse: ["ICSE"],
  isc: ["ISC"],
  cbse: ["CBSE"],
});

const CLASS_LABELS = Object.freeze({
  "icse-class-9": "ICSE IX",
  "icse-class-10": "ICSE X",
  "isc-class-11": "ISC XI",
  "isc-class-12": "ISC XII",
});

const SUBJECT_LABELS = Object.freeze({
  java: ["Computer Applications", "Computer Science"],
  ai: ["Artificial Intelligence", "ISC AI 883", "Robotics & AI"],
});

const text = (value) => String(value ?? "").trim();
const normalized = (value) => text(value).toLowerCase();

function getClassValue(value) {
  if (value && typeof value === "object") {
    return CLASS_LABELS[text(value.id).toLowerCase()] || text(value.title) || text(value.name) || text(value.label);
  }
  const raw = text(value);
  return CLASS_LABELS[raw.toLowerCase()] || raw;
}

function getSubjectValues(value) {
  const raw = value && typeof value === "object"
    ? value.id || value.name || value.label
    : value;
  const key = normalized(raw);
  return SUBJECT_LABELS[key] || (text(raw) ? [text(raw)] : []);
}

/**
 * Convert stored curriculum IDs into the canonical names used by chapter and
 * question metadata. CISCE intentionally spans both ICSE and ISC curricula.
 */
export function normalizeCisceSearchFilters({ board, className, subject } = {}) {
  const boardKey = normalized(board);
  return {
    boards: BOARD_ALIASES[boardKey] || (text(board) ? [text(board).toUpperCase()] : []),
    classNames: text(getClassValue(className)) ? [getClassValue(className)] : [],
    subjects: getSubjectValues(subject),
  };
}

function includesNormalized(values, candidate) {
  if (!values?.length) return true;
  const actual = normalized(candidate);
  return Boolean(actual) && values.some((value) => normalized(value) === actual);
}

export function matchesNormalizedQuestionFilters(question, filters = {}) {
  return (
    includesNormalized(filters.boards, question?.board) &&
    includesNormalized(filters.classNames, question?.class) &&
    includesNormalized(filters.subjects, question?.subject)
  );
}

export function matchesNormalizedChapterFilters(chapter, filters = {}) {
  return (
    includesNormalized(filters.boards, chapter?.board || chapter?.canonicalMetadata?.board) &&
    includesNormalized(filters.classNames, chapter?.class || chapter?.canonicalMetadata?.class) &&
    includesNormalized(filters.subjects, chapter?.subject || chapter?.canonicalMetadata?.subject)
  );
}
