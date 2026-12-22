import { NextResponse } from "next/server";
import { getVerifiedSession } from "@/app/lib/server-auth";
import { getAdminDb } from "@/app/lib/firebase-admin";
import { normalizeVerifiedStudentBotContext } from "@/lib/studentBotCurriculum.mjs";

export async function getVerifiedStudent(request) {
  const session = await getVerifiedSession(request);
  if (!session) return { response: NextResponse.json({ ok:false, error:"Sign in to use Student Bot." }, {status:401}) };
  if (session.admin === true || (session.role && session.role !== "student")) {
    return { response: NextResponse.json({ok:false,error:"Student access only."},{status:403}) };
  }
  const profileSnap = await getAdminDb().collection("users").doc(session.uid).get();
  if (!profileSnap.exists || profileSnap.data()?.role !== "student") {
    return { response: NextResponse.json({ok:false,error:"An active student profile is required."},{status:403}) };
  }
  return { session, profile: profileSnap.data() };
}

export function resolveVerifiedStudentContext(profile, rawContext) {
  return normalizeVerifiedStudentBotContext(profile, rawContext);
}
