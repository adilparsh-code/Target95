import { cbseSubjectTracks } from "../app/data/cbse/subjects-2026-27.js";

const CISCE = Object.freeze({
  "icse-class-9": { board: "cisce", classLabel: "ICSE Class IX", subjects: [{ id: "java", label: "Computer Applications (Java)" }] },
  "icse-class-10": { board: "cisce", classLabel: "ICSE Class X", subjects: [{ id: "java", label: "Computer Applications (Java)" }] },
  "isc-class-11": { board: "cisce", classLabel: "ISC Class XI", subjects: [{ id: "java", label: "Computer Science (Java)" }, { id: "ai", label: "Artificial Intelligence (883)" }] },
  "isc-class-12": { board: "cisce", classLabel: "ISC Class XII", subjects: [{ id: "java", label: "Computer Science (Java)" }, { id: "ai", label: "Artificial Intelligence (883)" }] }
});

const CBSE_CLASSES = Object.freeze({
  "class-9": "CBSE Class IX", "class-10": "CBSE Class X",
  "class-11": "CBSE Class XI", "class-12": "CBSE Class XII"
});

export function getStudentBotSubjects(board, classId) {
  if (board === "cisce") return CISCE[classId]?.subjects || [];
  if (board === "cbse" && CBSE_CLASSES[classId]) {
    const number = Number(classId.slice("class-".length));
    return cbseSubjectTracks
      .filter((track) => track.classLevels.includes(number))
      .map((track) => ({ id: String(track.code), label: track.name }));
  }
  return [];
}

export function getStudentBotClassLabel(board, classId) {
  if (board === "cisce") return CISCE[classId]?.classLabel || null;
  if (board === "cbse") return CBSE_CLASSES[classId] || null;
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

export function getStudentBotBoardClassFromProfile(profile) {
  const board = String(profile?.board || "").trim().toUpperCase();
  const rawClass = String(profile?.studentClass || profile?.class || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  const numberMap = {
    "9":9, "IX":9, "CLASS9":9, "CLASSIX":9,
    "10":10, "X":10, "CLASS10":10, "CLASSX":10,
    "11":11, "XI":11, "CLASS11":11, "CLASSXI":11,
    "12":12, "XII":12, "CLASS12":12, "CLASSXII":12,
  };
  const classNumber = numberMap[rawClass];
  if (!classNumber) return null;
  if (board === "CBSE") return { board:"cbse", classId:"class-" + classNumber };
  if (board === "ICSE" && classNumber <= 10) return { board:"cisce", classId:"icse-class-" + classNumber };
  if (board === "ISC" && classNumber >= 11) return { board:"cisce", classId:"isc-class-" + classNumber };
  if (board === "CISCE") {
    return classNumber <= 10
      ? { board:"cisce", classId:"icse-class-" + classNumber }
      : { board:"cisce", classId:"isc-class-" + classNumber };
  }
  return null;
}

export function normalizeVerifiedStudentBotContext(profile, rawContext) {
  const requested = normalizeStudentBotContext(rawContext);
  const actual = getStudentBotBoardClassFromProfile(profile);
  if (!requested || !actual || requested.board !== actual.board || requested.classId !== actual.classId) return null;
  return requested;
}
