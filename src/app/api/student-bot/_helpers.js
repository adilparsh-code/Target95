import { NextResponse } from "next/server";
import { getVerifiedSession } from "@/app/lib/server-auth";
import { getAdminDb } from "@/app/lib/firebase-admin";
import { normalizeStudentBotContext } from "@/lib/studentBotCurriculum.mjs";

export async function getVerifiedStudent(request) {
  const session = await getVerifiedSession(request);
  if (!session) return { response: NextResponse.json({ ok: false, error: "Sign in to use Student Bot." }, { status: 401 }) };
  if (session.admin === true || (session.role && session.role !== "student")) {
    return { response: NextResponse.json({ ok: false, error: "Student access only." }, { status: 403 }) };
  }

  const profileSnap = await getAdminDb().collection("users").doc(session.uid).get();
  if (!profileSnap.exists || profileSnap.data()?.role !== "student") {
    return { response: NextResponse.json({ ok: false, error: "An active student profile is required." }, { status: 403 }) };
  }
  return { session, profile: profileSnap.data() };
}

export function getProfileBoardClass(profile) {
  const board = String(profile?.board || "").trim().toUpperCase();
  const rawClass = String(profile?.studentClass || profile?.class || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  const numberMap = {
    "9": 9, "IX": 9, "CLASS9": 9, "CLASSIX": 9,
    "10": 10, "X": 10, "CLASS10": 10, "CLASSX": 10,
    "11": 11, "XI": 11, "CLASS11": 11, "CLASSXI": 11,
    "12": 12, "XII": 12, "CLASS12": 12, "CLASSXII": 12,
  };
  const classNumber = numberMap[rawClass];
  if (!classNumber) return null;
  if (board === "CBSE") return { board: "cbse", classId: "class-" + classNumber };
  if (board === "ICSE" && classNumber <= 10) return { board: "cisce", classId: "icse-class-" + classNumber };
  if (board === "ISC" && classNumber >= 11) return { board: "cisce", classId: "isc-class-" + classNumber };
  if (board === "CISCE") {
    if (classNumber <= 10) return { board: "cisce", classId: "icse-class-" + classNumber };
    return { board: "cisce", classId: "isc-class-" + classNumber };
  }
  return null;
}

export function resolveVerifiedStudentContext(profile, rawContext) {
  const requested = normalizeStudentBotContext(rawContext);
  const actual = getProfileBoardClass(profile);
  if (!requested || !actual || requested.board !== actual.board || requested.classId !== actual.classId) return null;
  return requested;
}
