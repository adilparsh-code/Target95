import { NextResponse } from "next/server";
import { Timestamp } from "firebase-admin/firestore";
import { getAdminDb, getAdminAuth } from "@/app/lib/firebase-admin";
import { verifyActiveSession } from "@/lib/accountStatus.mjs";

export const dynamic = "force-dynamic";

const HEARTBEAT_INTERVAL_MS = 5 * 60 * 1000;
const PAGE_VIEW_INTERVAL_MS = 15 * 1000;
// Retain identifiable student activity only for 90 days. Firestore TTL must
// be enabled for studentActivity.expiresAt in the target Firebase project.
const ACTIVITY_RETENTION_MS = 90 * 24 * 60 * 60 * 1000;
const ALLOWED_PAGES = new Set(["dashboard", "learning", "practice", "mock-test", "student-area"]);

export function createActivityHandler({
  getDb = getAdminDb,
  getAuth = getAdminAuth,
  verifySession = verifyActiveSession,
  now = () => Date.now(),
  retentionMs = ACTIVITY_RETENTION_MS,
} = {}) {
  return async function POST(request) {
    try {
      const session = request.cookies.get("session")?.value;
      if (!session) return NextResponse.json({ success: false, error: "Unauthorized." }, { status: 401 });

      const db = getDb();
      const decoded = await verifySession(session, { auth: getAuth(), adminDb: db });
      if (!decoded?.uid) return NextResponse.json({ success: false, error: "Unauthorized." }, { status: 401 });

      const profileRef = db.collection("users").doc(decoded.uid);
      const profile = await profileRef.get();
      const profileData = profile.data();
      if (!profile.exists || (profileData?.role || "student") !== "student" || profileData?.disabled === true || profileData?.status !== "active") {
        return NextResponse.json({ success: false, error: "Student access required." }, { status: 403 });
      }

      const body = await request.json().catch(() => ({}));
      const page = typeof body?.page === "string" ? body.page : "";
      const requestedType = body?.eventType;
      if (!ALLOWED_PAGES.has(page) || !["page_view", "heartbeat"].includes(requestedType)) {
        return NextResponse.json({ success: false, error: "Unsupported activity event." }, { status: 400 });
      }

      const currentMs = now();
      const current = Timestamp.fromMillis(currentMs);
      const expiresAt = Timestamp.fromMillis(currentMs + retentionMs);
      const throttleRef = db.collection("studentActivityThrottle").doc(decoded.uid);
      const eventRef = db.collection("studentActivity").doc();

      const result = await db.runTransaction(async (transaction) => {
        const throttleSnap = await transaction.get(throttleRef);
        const throttle = throttleSnap.exists ? throttleSnap.data() : {};
        const lastPageViewMs = typeof throttle.lastPageViewAt?.toMillis === "function" ? throttle.lastPageViewAt.toMillis() : 0;
        const lastHeartbeatMs = typeof throttle.lastHeartbeatAt?.toMillis === "function" ? throttle.lastHeartbeatAt.toMillis() : 0;
        const permitted = requestedType === "page_view"
          ? currentMs - lastPageViewMs >= PAGE_VIEW_INTERVAL_MS
          : currentMs - lastHeartbeatMs >= HEARTBEAT_INTERVAL_MS;

        // Do not turn rapid client requests into Firestore writes or timeline events.
        if (!permitted) return { recorded: false, throttled: true };

        const throttleUpdate = requestedType === "page_view"
          ? { lastPageViewAt: current, updatedAt: current, expiresAt }
          : { lastHeartbeatAt: current, updatedAt: current, expiresAt };
        transaction.set(throttleRef, throttleUpdate, { merge: true });
        transaction.set(profileRef, { lastActiveAt: current }, { merge: true });
        transaction.set(eventRef, {
          uid: decoded.uid,
          eventType: requestedType === "heartbeat" ? "activity" : "page_view",
          page,
          occurredAt: current,
          expiresAt,
          source: "student-client",
        });
        return { recorded: true, throttled: false };
      });

      return NextResponse.json({ success: true, ...result });
    } catch (error) {
      console.error("Student activity tracking failed:", error);
      return NextResponse.json({ success: false, error: "Unable to record activity." }, { status: 500 });
    }
  };
}

export const POST = createActivityHandler();
