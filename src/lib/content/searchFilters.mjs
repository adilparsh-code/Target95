const asRecordValue = (value) => {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") return value.name || value.label || value.id || "";
  return "";
};

const CLASS_ALIASES = Object.freeze({
  "9": "IX",
  "10": "X",
  "11": "XI",
  "12": "XII",
  IX: "IX",
  X: "X",
  XI: "XI",
  XII: "XII",
});

export function normalizeSearchBoard(value) {
  const board = String(asRecordValue(value)).trim().toUpperCase();
  if (board === "CISCE") return "ICSE";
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
  if (["java", "computer applications", "computer application", "computer science (java)"].includes(subject)) {
    return "computer";
  }
  return subject;
}

export function normalizeCisceSearchFilters({ board, className, subject } = {}) {
  const normalizedBoard = normalizeSearchBoard(board);
  return {
    board: normalizedBoard,
    className: normalizeSearchClass(className, normalizedBoard),
    subject: normalizeSearchSubject(subject),
  };
}

export function matchesNormalizedQuestionFilters(question, filters = {}) {
  const board = normalizeSearchBoard(question?.board);
  const className = normalizeSearchClass(question?.class, board);
  const subject = normalizeSearchSubject(question?.subject);
  if (filters.board && board !== filters.board) return false;
  if (filters.className && className !== filters.className) return false;
  if (filters.subject && (!subject || !subject.includes(filters.subject))) return false;
  return true;
}
