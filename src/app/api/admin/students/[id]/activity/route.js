import { adminGuard, serverError, toMillis } from "../../../_helpers";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const guard = await adminGuard(request);
  if (!guard.ok) return guard.response;
  try {
    const { id } = await params;
    if (!id || typeof id !== "string" || id.length > 128) return Response.json({ success: false, error: "Invalid student id." }, { status: 400 });
    const user = await guard.adminDb.collection("users").doc(id).get();
    if (!user.exists || (user.data()?.role || "student") !== "student") return Response.json({ success: false, error: "Student not found." }, { status: 404 });
    const snapshot = await guard.adminDb.collection("studentActivity").where("uid", "==", id).orderBy("occurredAt", "desc").limit(50).get();
    const events = snapshot.docs.map((doc) => {
      const data = doc.data();
      return { id: doc.id, eventType: data.eventType || "activity", page: data.page || null, occurredAt: toMillis(data.occurredAt) };
    });
    return Response.json({ success: true, events, lastActiveAt: toMillis(user.data()?.lastActiveAt), lastLoginAt: events.find((event) => event.eventType === "session_started")?.occurredAt || null });
  } catch (error) {
    console.error("Admin student activity error:", error);
    return serverError();
  }
}