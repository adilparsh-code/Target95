const asRecordValue = (value) => {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") return value.name || value.label || value.id || "";
  return "";
};

const CLASS_LABELS = Object.freeze({
  "icse-class-9": "ICSE IX",
  "icse-class-10": "ICSE X",
  "isc-class-11": "ISC XI",
  "isc-class-12": "ISC XII",
});

const CLASS_ALIASES = Object.freeze({
  "9": "IX", "10": "X", "11": "XI", "12": "XII",
  IX: "IX", X: "X", XI: "XI", XII: "XII",
});

const BOARD_ALIASES = Object.freeze({
  cisce: ["ICSE", "ISC"],
  icse: ["ICSE"],
  isc: ["ISC"],
  cbse: ["CBSE"],
});

const SUBJECT_ALIASES = Object.freeze({
  java: ["Computer Applications", "Computer Science"],
  ai: ["Artificial Intelligence", "ISC AI 883", "Robotics & AI"],
});

const normalizeText = (value) => String(asRecordValue(value) ?? "").trim();
const normalizeKey = (value) => normalizeText(value).toLowerCase();

export function normalizeSearchBoard(value) {
  const board = normalizeText(value).toUpperCase();
  if (!board) return null;
  return board === "CISCE" ? "ICSE" : board;
}

function inferClassBoard(romanClass, boardValues) {
  if (boardValues.length === 1) return boardValues[0];
  if (["IX", "X"].includes(romanClass)) return "ICSE";
  if (["XI", "XII"].includes(romanClass)) return "ISC";
  return null;
}

export function normalizeSearchClass(value, board = null) {
  const raw = normalizeText(value).toUpperCase();
  if (!raw) return null;
  const id = normalizeKey(value);
  if (CLASS_LABELS[id]) return CLASS_LABELS[id];
  const match = raw.match(/(?:CLASS\s*)?(IX|XII|XI|X|9|10|11|12)$/);
  const token = match?.[1] || raw;
  const roman = CLASS_ALIASES[token] || token;
  const inferredBoard = board || (["IX", "X"].includes(roman) ? "ICSE" : ["XI", "XII"].includes(roman) ? "ISC" : null);
  return inferredBoard ? `${inferredBoard} ${roman}` : roman;
}

export function normalizeSearchSubject(value) {
  const subject = normalizeKey(value);
  if (!subject) return null;
  if (SUBJECT_ALIASES[subject]) return "computer";
  if (["computer applications", "computer application", "computer science (java)"].includes(subject)) {
    return "computer";
  }
  return subject;
}

export function normalizeCisceSearchFilters({ board, className, subject } = {}) {
  const boardKey = normalizeKey(board);
  const boardText = normalizeText(board);
  const boards = BOARD_ALIASES[boardKey] || (boardText ? [boardText.toUpperCase()] : []);
  const rawClass = normalizeText(className);
  const idClass = rawClass && typeof className === "object"
    ? CLASS_LABELS[normalizeKey(className.id)]
    : null;
  const rawClassMatch = rawClass.toUpperCase().match(/(?:CLASS\s*)?(IX|XII|XI|X|9|10|11|12)$/);
  const classToken = rawClassMatch?.[1] || rawClass.toUpperCase();
  const romanClass = CLASS_ALIASES[classToken] || classToken;
  const classBoard = idClass
    ? idClass.startsWith("ICSE") ? "ICSE" : "ISC"
    : inferClassBoard(romanClass, boards);
  const normalizedClass = idClass || normalizeSearchClass(className, classBoard);

  const subjectKey = normalizeKey(subject);
  const subjects = SUBJECT_ALIASES[subjectKey] || (subjectKey ? [normalizeText(subject)] : []);
  const normalizedSubject = normalizeSearchSubject(subject);

  return {
    board: normalizeSearchBoard(board),
    className: normalizedClass,
    subject: normalizedSubject,
    boards,
    classNames: normalizedClass ? [normalizedClass] : [],
    subjects,
  };
}

function includesNormalized(values, candidate) {
  if (!values?.length) return true;
  const actual = normalizeKey(candidate);
  return Boolean(actual) && values.some((value) => normalizeKey(value) === actual);
}

export function matchesNormalizedQuestionFilters(question, filters = {}) {
  const board = normalizeSearchBoard(question?.board);
  const className = normalizeSearchClass(question?.class, board);
  const subject = normalizeSearchSubject(question?.subject);

  if (filters.boards?.length || filters.classNames?.length || filters.subjects?.length) {
    const subjectCandidates = filters.subjects || [];
    const subjectMatches = !subjectCandidates.length ||
      subjectCandidates.some((value) => normalizeKey(value) === normalizeKey(question?.subject));
    return includesNormalized(filters.boards, board) &&
      includesNormalized(filters.classNames, className) &&
      subjectMatches;
  }

  if (filters.board && board !== filters.board) return false;
  if (filters.className && className !== filters.className) return false;
  if (filters.subject && (!subject || !subject.includes(filters.subject))) return false;
  return true;
}

export function matchesNormalizedChapterFilters(chapter, filters = {}) {
  const board = chapter?.board || chapter?.canonicalMetadata?.board;
  const classValue = chapter?.class || chapter?.canonicalMetadata?.class;
  const subjectValue = chapter?.subject || chapter?.canonicalMetadata?.subject;

  if (filters.boards?.length || filters.classNames?.length || filters.subjects?.length) {
    return includesNormalized(filters.boards, board) &&
      includesNormalized(filters.classNames, normalizeSearchClass(classValue, board)) &&
      (!filters.subjects?.length || filters.subjects.some((value) => normalizeKey(value) === normalizeKey(subjectValue)));
  }

  return (
    (!filters.board || normalizeSearchBoard(board) === filters.board) &&
    (!filters.className || normalizeSearchClass(classValue, board) === filters.className) &&
    (!filters.subject || normalizeKey(subjectValue).includes(filters.subject))
  );
}
