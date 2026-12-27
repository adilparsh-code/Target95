// Global daily request ceiling for the AI Tutor (issue #170). Per-user limits
// cannot stop aggregate spend, so every provider call also draws from one
// shared counter per UTC day. The counter is only touched by the Admin SDK.

export const DEFAULT_GLOBAL_DAILY_LIMIT = 2000;
export const GLOBAL_BUDGET_COLLECTION = "usageCounters";

export function resolveGlobalDailyLimit(env = {}) {
  const raw = Number(env.AI_TUTOR_GLOBAL_DAILY_LIMIT);
  return Number.isInteger(raw) && raw > 0 ? raw : DEFAULT_GLOBAL_DAILY_LIMIT;
}

export function utcDayKey(nowMs) {
  return new Date(nowMs).toISOString().slice(0, 10);
}

/**
 * Atomically consumes one unit of today's global budget.
 * Returns true when the call may proceed, false when the ceiling is reached.
 */
export async function consumeGlobalBudget({ db, limit, nowMs = Date.now() }) {
  const ref = db.collection(GLOBAL_BUDGET_COLLECTION).doc(`aiTutor-${utcDayKey(nowMs)}`);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const count = snap.exists ? Number(snap.data().count || 0) : 0;
    if (count >= limit) return false;
    if (snap.exists) tx.update(ref, { count: count + 1 });
    else tx.set(ref, { count: 1, day: utcDayKey(nowMs) });
    return true;
  });
}
