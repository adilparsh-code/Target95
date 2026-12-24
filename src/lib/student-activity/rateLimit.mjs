export const STUDENT_ACTIVITY_LIMIT = 10;
export const STUDENT_ACTIVITY_WINDOW_MS = 60_000;
export const STUDENT_ACTIVITY_RETENTION_DAYS = 90;
export const STUDENT_ACTIVITY_RETENTION_MS = STUDENT_ACTIVITY_RETENTION_DAYS * 24 * 60 * 60 * 1000;

/**
 * Atomic per-student activity limiter. Page views and heartbeats share the
 * same window so alternating event types cannot bypass the cap.
 */
export function createStudentActivityLimiter({
  db,
  now = () => Date.now(),
  limit = STUDENT_ACTIVITY_LIMIT,
  windowMs = STUDENT_ACTIVITY_WINDOW_MS,
} = {}) {
  if (!db || typeof db.collection !== "function" || typeof db.runTransaction !== "function") {
    throw new TypeError("A Firestore Admin database is required.");
  }
  if (!Number.isSafeInteger(limit) || limit < 1 || !Number.isSafeInteger(windowMs) || windowMs < 1) {
    throw new TypeError("Activity rate-limit settings must be positive integers.");
  }

  return async function consumeStudentActivity(uid) {
    if (typeof uid !== "string" || !uid.trim()) throw new TypeError("A verified student id is required.");
    const ref = db.collection("studentActivityRateLimits").doc(uid);
    return db.runTransaction(async (transaction) => {
      const nowMs = Number(now());
      if (!Number.isFinite(nowMs) || nowMs < 0) throw new TypeError("Activity limiter clock is invalid.");
      const snapshot = await transaction.get(ref);
      const data = snapshot?.exists ? snapshot.data() : null;
      const windowStart = Number(data?.windowStart);
      const count = Number(data?.count);
      const activeWindow =
        Number.isFinite(windowStart) &&
        windowStart <= nowMs &&
        nowMs - windowStart < windowMs &&
        Number.isSafeInteger(count) &&
        count >= 0;

      if (!activeWindow) {
        transaction.set(ref, { count: 1, windowStart: nowMs, expiresAt: new Date(nowMs + windowMs * 2) });
        return { limited: false, remaining: limit - 1, resetAt: nowMs + windowMs };
      }
      if (count >= limit) return { limited: true, remaining: 0, resetAt: windowStart + windowMs };

      transaction.set(ref, {
        count: count + 1,
        windowStart,
        expiresAt: new Date(windowStart + windowMs * 2),
      }, { merge: true });
      return { limited: false, remaining: Math.max(0, limit - count - 1), resetAt: windowStart + windowMs };
    });
  };
}