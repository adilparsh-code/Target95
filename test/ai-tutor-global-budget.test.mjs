import test from "node:test";
import assert from "node:assert/strict";
import {
  consumeGlobalBudget,
  resolveGlobalDailyLimit,
  utcDayKey,
  DEFAULT_GLOBAL_DAILY_LIMIT,
} from "../src/lib/aiTutorGlobalBudget.mjs";

// Minimal Firestore double. Transactions run one at a time, like a contended
// real transaction that retries, so concurrent callers cannot both read the
// same stale count.
function fakeDb() {
  const docs = new Map();
  let chain = Promise.resolve();
  return {
    docs,
    collection: (c) => ({ doc: (id) => ({ key: `${c}/${id}` }) }),
    runTransaction(fn) {
      const run = chain.then(() =>
        fn({
          get: async (ref) => ({ exists: docs.has(ref.key), data: () => docs.get(ref.key) }),
          set: (ref, value) => docs.set(ref.key, { ...value }),
          update: (ref, value) => docs.set(ref.key, { ...docs.get(ref.key), ...value }),
        })
      );
      chain = run.catch(() => {});
      return run;
    },
  };
}

const NOON = Date.UTC(2026, 11, 22, 12);

test("limit config falls back to the default for missing or invalid values", () => {
  assert.equal(resolveGlobalDailyLimit({}), DEFAULT_GLOBAL_DAILY_LIMIT);
  assert.equal(resolveGlobalDailyLimit({ AI_TUTOR_GLOBAL_DAILY_LIMIT: "abc" }), DEFAULT_GLOBAL_DAILY_LIMIT);
  assert.equal(resolveGlobalDailyLimit({ AI_TUTOR_GLOBAL_DAILY_LIMIT: "-5" }), DEFAULT_GLOBAL_DAILY_LIMIT);
  assert.equal(resolveGlobalDailyLimit({ AI_TUTOR_GLOBAL_DAILY_LIMIT: "1.5" }), DEFAULT_GLOBAL_DAILY_LIMIT);
  assert.equal(resolveGlobalDailyLimit({ AI_TUTOR_GLOBAL_DAILY_LIMIT: "50" }), 50);
});

test("budget allows exactly `limit` calls then refuses", async () => {
  const db = fakeDb();
  const results = [];
  for (let i = 0; i < 5; i += 1) results.push(await consumeGlobalBudget({ db, limit: 3, nowMs: NOON }));
  assert.deepEqual(results, [true, true, true, false, false]);
});

test("concurrent calls cannot exceed the ceiling", async () => {
  const db = fakeDb();
  const results = await Promise.all(
    Array.from({ length: 20 }, () => consumeGlobalBudget({ db, limit: 7, nowMs: NOON }))
  );
  assert.equal(results.filter(Boolean).length, 7);
});

test("budget resets on the next UTC day", async () => {
  const db = fakeDb();
  assert.equal(await consumeGlobalBudget({ db, limit: 1, nowMs: NOON }), true);
  assert.equal(await consumeGlobalBudget({ db, limit: 1, nowMs: NOON }), false);
  assert.equal(await consumeGlobalBudget({ db, limit: 1, nowMs: NOON + 24 * 3600 * 1000 }), true);
  assert.equal(utcDayKey(NOON), "2026-12-22");
});
