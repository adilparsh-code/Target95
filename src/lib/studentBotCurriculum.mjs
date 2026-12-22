const CISCE = Object.freeze({
  "icse-class-9": {
    board: "cisce", classLabel: "ICSE Class IX",
    subjects: [{ id: "java", label: "Computer Applications (Java)" }, { id: "ai", label: "Artificial Intelligence" }]
  },
  "icse-class-10": {
    board: "cisce", classLabel: "ICSE Class X",
    subjects: [{ id: "java", label: "Computer Applications (Java)" }, { id: "ai", label: "Artificial Intelligence" }]
  },
  "isc-class-11": {
    board: "cisce", classLabel: "ISC Class XI",
    subjects: [{ id: "java", label: "Computer Science (Java)" }, { id: "ai", label: "Artificial Intelligence" }]
  },
  "isc-class-12": {
    board: "cisce", classLabel: "ISC Class XII",
    subjects: [{ id: "java", label: "Computer Science (Java)" }, { id: "ai", label: "Artificial Intelligence" }]
  }
});

export function getStudentBotSubjects(board, classId) {
  if (board === "cisce") return CISCE[classId]?.subjects || [];
  return [];
}

export function getStudentBotClassLabel(board, classId) {
  if (board === "cisce") return CISCE[classId]?.classLabel || null;
  return null;
}

export function normalizeStudentBotContext(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const board = typeof input.board === "string" ? input.board.toLowerCase() : "";
  const classId = typeof input.classId === "string" ? input.classId : "";
  const subjectId = typeof input.subjectId === "string" ? input.subjectId : "";
  const subjects = getStudentBotSubjects(board, classId);
  if (!subjects.some((subject) => subject.id === subjectId)) return null;
  return { board, classId, subjectId };
}
