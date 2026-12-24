import { NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/app/lib/firebase-admin";
import { hasActiveProfile, verifyActiveSession, isAuthInfrastructureError } from "@/lib/accountStatus.mjs";
import { buildStudentActivityEvent } from "@/lib/student-activity/events.mjs";

const SESSION_MAX_AGE = 7 * 24 * 60 * 60;
const SESSION_EXPIRES_IN = SESSION_MAX_AGE * 1000;
function sessionCookieOptions() {
  return { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", maxAge: SESSION_MAX_AGE, path: "/" };
}
function sessionFailure(body, status) {
  const response = NextResponse.json(body, { status });
  response.cookies.set("session", "", { ...sessionCookieOptions(), maxAge: 0, expires: new Date(0) });
  return response;
}

async function recordStudentEvent(db, uid, eventType) {
  const now = Date.now();
  const event = buildStudentActivityEvent({ uid, eventType, now, source: "server-auth" });
  const profileUpdate = eventType === "session_started"
    ? { lastActiveAt: new Date(now), lastLoginAt: new Date(now) }
    : { lastActiveAt: new Date(now) };
  await Promise.all([
    db.collection("users").doc(uid).set(profileUpdate, { merge: true }),
    db.collection("studentActivity").add(event),
  ]);
}

export async function POST(request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) return sessionFailure({ success: false, error: "Invalid request." }, 400);
    const body = await request.json();
    const idToken = typeof body?.idToken === "string" ? body.idToken.trim() : "";
    if (!idToken || idToken.length > 12000) return sessionFailure({ success: false, error: "Invalid token." }, 401);
    const adminAuth = getAdminAuth();
    const decodedToken = await adminAuth.verifyIdToken(idToken, true);
    if (decodedToken.email_verified !== true) return sessionFailure({ success: false, error: "Email verification required." }, 403);
    const db = getAdminDb();
    if (!(await hasActiveProfile(db, decodedToken.uid))) return sessionFailure({ success: false, error: "This account is not active." }, 403);
    const sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn: SESSION_EXPIRES_IN });
    try {
      const profile = await db.collection("users").doc(decodedToken.uid).get();
      if ((profile.data()?.role || "student") === "student") await recordStudentEvent(db, decodedToken.uid, "session_started");
    } catch (trackingError) {
      console.warn("Student session event could not be recorded:", { code: trackingError?.code || null });
    }
    const response = NextResponse.json({ success: true });
    response.cookies.set("session", sessionCookie, sessionCookieOptions());
    return response;
  } catch (error) {
    const infrastructureFailure = isAuthInfrastructureError(error);
    console.error("Session creation failed:", { code: error?.code || null, name: error?.name || "Error", infrastructureFailure });
    return sessionFailure({ success: false, error: infrastructureFailure ? "Session service is temporarily unavailable. Please retry." : "Unable to create a secure session." }, infrastructureFailure ? 503 : 401);
  }
}
export async function GET(request) {
  try {
    const session = request.cookies.get("session")?.value;
    if (!session) return NextResponse.json({ authenticated: false }, { status: 401 });
    const decodedToken = await verifyActiveSession(session, { auth: getAdminAuth(), adminDb: getAdminDb() });
    if (!decodedToken) {
      const response = NextResponse.json({ authenticated: false }, { status: 401 });
      response.cookies.delete("session");
      return response;
    }
    const isAdmin = decodedToken.admin === true;
    const role = isAdmin ? "admin" : decodedToken.role || "student";
    return NextResponse.json({ authenticated: true, user: { uid: decodedToken.uid, email: decodedToken.email || "", emailVerified: true, role, isAdmin } });
  } catch (error) {
    console.error("Session validation failed:", error);
    return NextResponse.json({ error: "Session validation is temporarily unavailable." }, { status: 503 });
  }
}
export async function DELETE(request) {
  const session = request.cookies.get("session")?.value;
  const response = NextResponse.json({ success: true });
  response.cookies.delete("session");
  if (session) {
    try {
      const auth = getAdminAuth();
      const decodedToken = await auth.verifySessionCookie(session, false);
      const db = getAdminDb();
      try {
        const profile = await db.collection("users").doc(decodedToken.uid).get();
        if ((profile.data()?.role || "student") === "student") {
          const event = buildStudentActivityEvent({ uid: decodedToken.uid, eventType: "session_ended", source: "server-auth" });
          await db.collection("studentActivity").add(event);
        }
      } catch (trackingError) {
        console.warn("Student logout event could not be recorded:", { code: trackingError?.code || null });
      }
      await auth.revokeRefreshTokens(decodedToken.uid);
    } catch (error) {
      console.warn("Could not record/revoke session during logout:", error);
    }
  }
  return response;
}
