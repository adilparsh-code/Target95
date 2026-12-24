import { NextResponse } from "next/server";
import { getAdminDb, getAdminAuth } from "@/app/lib/firebase-admin";
import { verifyActiveSession } from "@/lib/accountStatus.mjs";
import { createStudentActivityLimiter } from "@/lib/student-activity/rateLimit.mjs";
import { buildStudentActivityEvent } from "@/lib/student-activity/events.mjs";

export const dynamic = "force-dynamic";
const ALLOWED_PAGES = new Set(["dashboard", "learning", "practice", "mock-test", "student-area"]);

export async function POST(request) {
  try {
    const session = request.cookies.get("session")?.value;
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized." }, { status: 401 });
    const db = getAdminDb();
    const decoded = await verifyActiveSession(session, { auth: getAdminAuth(), adminDb: db });
    if (!decoded) return NextResponse.json({ success: false, error: "Unauthorized." }, { status: 401 });

    const profileRef = db.collection("users").doc(decoded.uid);
    const profile = await profileRef.get();
    if (!profile.exists || (profile.data()?.role || "student") !== "student") {
      return NextResponse.json({ success: false, error: "Student access required." }, { status: 403 });
    }

    const body = await request.json().catch(() => ({}));
    const page = typeof body?.page === "string" ? body.page : "";
    const eventType = body?.eventType === "page_view" ? "page_view" : body?.eventType === "heartbeat" ? "heartbeat" : "";
    if (!ALLOWED_PAGES.has(page) || !eventType) {
      return NextResponse.json({ success: false, error: "Unsupported activity event." }, { status: 400 });
    }

    const consume = createStudentActivityLimiter({ db });
    const rate = await consume(decoded.uid);
    if (rate.limited) {
      return NextResponse.json(
        { success: false, error: "Activity update limit reached. Try again shortly." },
        { status: 429, headers: { "Retry-After": String(Math.max(1, Math.ceil((rate.resetAt - Date.now()) / 1000))) } }
      );
    }

    const now = Date.now();
    const event = buildStudentActivityEvent({
      uid: decoded.uid,
      eventType: eventType === "heartbeat" ? "activity" : "page_view",
      page,
      now,
      source: "student-client",
    });
    await Promise.all([
      profileRef.set({ lastActiveAt: new Date(now) }, { merge: true }),
      db.collection("studentActivity").add(event),
    ]);
    return NextResponse.json({ success: true, recorded: true, remaining: rate.remaining });
  } catch (error) {
    console.error("Student activity tracking failed:", { code: error?.code || null, name: error?.name || "Error" });
    return NextResponse.json({ success: false, error: "Unable to record activity." }, { status: 500 });
  }
}
