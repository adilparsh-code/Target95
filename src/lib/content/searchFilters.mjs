const asRecordValue = (value) => {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") return value.name || value.label || value.id || "";
  return "";
};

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

export function normalizeSearchBoard(value) {
  const board = String(asRecordValue(value)).trim().toUpperCase();
  return board || null;
}

export function normalizeSearchClass(value, board = null) {
  const raw = String(asRecordValue(value)).trim().toUpperCase();
  if (!raw) return null;
  const match = raw.match(/(?:CLASS\\s*)?(IX|XII|XI|X|9|10|11|12)$/);
  const token = match?.[1] || raw;
  const roman = CLASS_ALIASES[token] || token;
  return board ? `${board} ${roman}` : roman;
}

export function normalizeSearchSubject(value) {
  const subject = String(asRecordValue(value)).trim().toLowerCase();
  if (!subject) return null;
  if (SUBJECT_ALIASES[subject]) return SUBJECT_ALIASES[subject][0];
  if (["computer applications", "computer application", "computer science (java)"].includes(subject)) {
    return "computer";
  }
  return subject;
}

export function normalizeCisceSearchFilters({ board, className, subject } = {}) {
  const boardKey = String(asRecordValue(board)).trim().toLowerCase();
  const boards = BOARD_ALIASES[boardKey] || (asRecordValue(board) ? [String(asRecordValue(board)).trim().toUpperCase()] : []);
  const normalizedBoard = boards.length === 1 ? boards[0] : null;
  const normalizedClass = normalizeSearchClass(className, normalizedBoard);
  const rawSubject = String(asRecordValue(subject)).trim().toLowerCase();
  const subjects = SUBJECT_ALIASES[rawSubject] || (rawSubject ? [normalizeSearchSubject(subject)] : []);
  return {
    board: normalizedBoard,
    className: normalizedClass,
    subject: rawSubject === "java" ? "computer" : rawSubject === "computer applications" || rawSubject === "computer application" || rawSubject === "computer science (java)" ? "computer" : normalizedBoard ? normalizeSearchSubject(subject) : null,
    boards,
    classNames: normalizedClass ? [normalizedClass] : [],
    subjects,
  };
}

function includesNormalized(values, candidate) {
  if (!values?.length) return true;
  const actual = String(candidate ?? "").trim().toLowerCase();
  return Boolean(actual) && values.some((value) => String(value).trim().toLowerCase() === actual);
}

export function matchesNormalizedQuestionFilters(question, filters = {}) {
  const board = String(question?.board ?? "").trim().toUpperCase();
  const className = String(question?.class ?? "").trim().toUpperCase();
  const subject = String(question?.subject ?? "").trim().toLowerCase();

  if (filters.boards?.length || filters.classNames?.length || filters.subjects?.length) {
    const subjectMatches = !filters.subjects?.length || filters.subjects.some((value) => subject === value.toLowerCase());
    return includesNormalized(filters.boards, board) &&
      includesNormalized(filters.classNames, className) && subjectMatches;
  }

  const normalizedBoard = normalizeSearchBoard(board);
  const normalizedClass = normalizeSearchClass(className, normalizedBoard);
  const normalizedSubject = normalizeSearchSubject(subject);
  if (filters.board && normalizedBoard !== filters.board) return false;
  if (filters.className && normalizedClass !== filters.className) return false;
  if (filters.subject && (!normalizedSubject || !normalizedSubject.includes(filters.subject))) return false;
  return true;
}

export function matchesNormalizedChapterFilters(chapter, filters = {}) {
  if (filters.boards?.length || filters.classNames?.length || filters.subjects?.length) {
    return includesNormalized(filters.boards, chapter?.board || chapter?.canonicalMetadata?.board) &&
      includesNormalized(filters.classNames, chapter?.class || chapter?.canonicalMetadata?.class) &&
      includesNormalized(filters.subjects, chapter?.subject || chapter?.canonicalMetadata?.subject);
  }
  return (
    (!filters.board || normalizeSearchBoard(chapter?.board || chapter?.canonicalMetadata?.board) === filters.board) &&
    (!filters.className || normalizeSearchClass(chapter?.class || chapter?.canonicalMetadata?.class, filters.board) === filters.className) &&
    (!filters.subject || String(chapter?.subject || chapter?.canonicalMetadata?.subject || "").toLowerCase().includes(filters.subject))
  );
}
