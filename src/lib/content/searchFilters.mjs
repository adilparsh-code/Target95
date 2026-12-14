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

const JAVA_SUBJECTS_BY_CLASS = Object.freeze({
  "icse-class-9": ["Computer Applications"],
  "icse-class-10": ["Computer Applications"],
  "isc-class-11": ["Computer Science"],
  "isc-class-12": ["Computer Science"],
});

const SUBJECT_LABELS = Object.freeze({
  ai: ["Artificial Intelligence", "ISC AI 883", "Robotics & AI"],
});

const text = (value) => String(value ?? "").trim();
const normalized = (value) => text(value).toLowerCase();

function getClassId(value) {
  return value && typeof value === "object" ? normalized(value.id) : normalized(value);
}

function getClassValue(value) {
  if (value && typeof value === "object") {
    return CLASS_LABELS[getClassId(value)] || text(value.title) || text(value.name) || text(value.label);
  }
  const raw = text(value);
  return CLASS_LABELS[normalized(raw)] || raw;
}

function getSubjectValues(value, { boardKey, classId } = {}) {
  const raw = value && typeof value === "object"
    ? value.id || value.name || value.label
    : value;
  const key = normalized(raw);
  if (key === "java") {
    const classSubjects = JAVA_SUBJECTS_BY_CLASS[classId];
    if (classSubjects) return classSubjects;
    if (boardKey === "isc") return ["Computer Science"];
    if (boardKey === "icse") return ["Computer Applications"];
    if (boardKey === "cisce") return ["Computer Applications", "Computer Science"];
  }
  return SUBJECT_LABELS[key] || (text(raw) ? [text(raw)] : []);
}

/**
 * Convert stored curriculum IDs into canonical catalog metadata.
 * CISCE spans ICSE and ISC; the selected class decides the Java subject label.
 */
export function normalizeCisceSearchFilters({ board, className, subject } = {}) {
  const boardKey = normalized(board);
  const classId = getClassId(className);
  const classValue = getClassValue(className);
  return {
    boards: BOARD_ALIASES[boardKey] || (text(board) ? [text(board).toUpperCase()] : []),
    classNames: text(classValue) ? [classValue] : [],
    subjects: getSubjectValues(subject, { boardKey, classId }),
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
