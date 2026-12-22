import { NextResponse } from "next/server";
import { getAdminDb, getAdminAuth } from "@/app/lib/firebase-admin";
import { verifyActiveSession } from "@/lib/accountStatus.mjs";

export const dynamic = "force-dynamic";
const HEARTBEAT_INTERVAL_MS = 4 * 60 * 1000;
const ALLOWED_PAGES = new Set(["dashboard"]);

export async function POST(request) {
  try {
    const session = request.cookies.get("session")?.value;
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized." }, { status: 401 });
    const db = getAdminDb();
    const decoded = await verifyActiveSession(session, { auth: getAdminAuth(), adminDb: db });
    if (!decoded) return NextResponse.json({ success: false, error: "Unauthorized." }, { status: 401 });
    const profileRef = db.collection("users").doc(decoded.uid);
    const profile = await profileRef.get();
    if (!profile.exists || (profile.data()?.role || "student") !== "student") return NextResponse.json({ success: false, error: "Student access required." }, { status: 403 });
    const body = await request.json().catch(() => ({}));
    const page = typeof body?.page === "string" ? body.page.slice(0, 40) : "";
    if (!ALLOWED_PAGES.has(page)) return NextResponse.json({ success: false, error: "Unsupported activity page." }, { status: 400 });
    const now = new Date();
    const previous = profile.data()?.lastActiveAt;
    const previousMs = typeof previous?.toMillis === "function" ? previous.toMillis() : new Date(previous || 0).getTime();
    const shouldRecord = !Number.isFinite(previousMs) || Date.now() - previousMs >= HEARTBEAT_INTERVAL_MS;
    const writes = [profileRef.set({ lastActiveAt: now }, { merge: true })];
    if (shouldRecord) writes.push(db.collection("studentActivity").add({ uid: decoded.uid, eventType: "activity", page, occurredAt: now, source: "student-client" }));
    await Promise.all(writes);
    return NextResponse.json({ success: true, recorded: shouldRecord });
  } catch (error) {
    console.error("Student activity tracking failed:", error);
    return NextResponse.json({ success: false, error: "Unable to record activity." }, { status: 500 });
  }
}