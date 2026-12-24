import { STUDENT_ACTIVITY_RETENTION_MS } from "./rateLimit.mjs";

export function buildStudentActivityEvent({ uid, eventType, page = null, now = Date.now(), source }) {
  if (typeof uid !== "string" || !uid.trim()) throw new TypeError("Student id is required.");
  if (!["session_started", "session_ended", "page_view", "activity"].includes(eventType)) {
    throw new TypeError("Unsupported student activity event.");
  }
  if (!Number.isFinite(now) || now < 0) throw new TypeError("Event timestamp is invalid.");
  const allowedPages = new Set(["dashboard", "learning", "practice", "mock-test", "student-area"]);
  if (page !== null && !allowedPages.has(page)) throw new TypeError("Unsupported student activity page.");
  if (!["server-auth", "student-client"].includes(source)) throw new TypeError("Unsupported activity source.");

  const occurredAt = new Date(now);
  return {
    uid,
    eventType,
    ...(page ? { page } : {}),
    occurredAt,
    expiresAt: new Date(now + STUDENT_ACTIVITY_RETENTION_MS),
    source,
  };
}