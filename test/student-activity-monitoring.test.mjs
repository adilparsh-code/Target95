import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  createStudentActivityLimiter,
  STUDENT_ACTIVITY_LIMIT,
  STUDENT_ACTIVITY_RETENTION_DAYS,
} from "../src/lib/student-activity/rateLimit.mjs";
import { buildStudentActivityEvent } from "../src/lib/student-activity/events.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

function fakeFirestore() {
  const documents = new Map();
  let queue = Promise.resolve();
  const reference = (path) => ({ path, collection: (name) => reference(path + "/" + name), doc: (id) => reference(path + "/" + id) });
  return {
    documents,
    collection: (name) => {
      const ref = reference(name);
      return {
        ...ref,
        doc: (id) => reference(name + "/" + id),
        add: async (value) => {
          const id = "event-" + (documents.size + 1);
          documents.set(name + "/" + id, value);
          return { id };
        },
      };
    },
    async runTransaction(callback) {
      const previous = queue;
      let release;
      queue = new Promise((resolve) => { release = resolve; });
      await previous;
      try {
        const tx = {
          async get(ref) {
            const value = documents.get(ref.path);
            return { exists: value !== undefined, data: () => value };
          },
          set(ref, value, options = {}) {
            const current = documents.get(ref.path) || {};
            documents.set(ref.path, options.merge ? { ...current, ...value } : { ...value });
          },
        };
        return await callback(tx);
      } finally {
        release();
      }
    },
  };
}

function makeRequest(cookie, payload) {
  return { cookies: { get: () => cookie ? { value: cookie } : undefined }, json: async () => payload };
}

test("event builder sets trusted timestamps and 90-day TTL", () => {
  const event = buildStudentActivityEvent({ uid: "student-1", eventType: "page_view", page: "learning", now: 1_800_000_000_000, source: "student-client" });
  assert.equal(event.occurredAt.getTime(), 1_800_000_000_000);
  assert.equal(event.expiresAt.getTime() - event.occurredAt.getTime(), 90 * 24 * 60 * 60 * 1000);
  assert.equal(STUDENT_ACTIVITY_RETENTION_DAYS, 90);
  assert.equal(STUDENT_ACTIVITY_LIMIT, 10);
  assert.equal("url" in event, false);
  assert.equal("ip" in event, false);
});

test("limiter allows at most three concurrent events in a configured test window", async () => {
  const db = fakeFirestore();
  let clock = 1_800_000_000_000;
  const consume = createStudentActivityLimiter({ db, now: () => clock, limit: 3, windowMs: 60_000 });
  const results = await Promise.all(Array.from({ length: 12 }, () => consume("student-a")));
  assert.equal(results.filter((result) => !result.limited).length, 3);
  assert.equal(results.filter((result) => result.limited).length, 9);
  assert.equal(db.documents.get("studentActivityRateLimits/student-a").count, 3);
  assert.equal((await consume("student-b")).limited, false);
  clock += 60_000;
  assert.equal((await consume("student-a")).limited, false);
});

test("rate limits page views and heartbeats in the same window", async () => {
  const db = fakeFirestore();
  const consume = createStudentActivityLimiter({ db, now: () => 1_800_000_000_000, limit: 2, windowMs: 60_000 });
  assert.equal((await consume("student-a")).limited, false);
  assert.equal((await consume("student-a")).limited, false);
  assert.equal((await consume("student-a")).limited, true);
});

test("unauthenticated, inactive and non-student requests never reach event writes", async () => {
  const route = await read("../src/app/api/student/activity/route.js");
  assert.match(route, /verifyActiveSession\(session/);
  assert.match(route, /profile\.data\(\)\?\.role.*student/);
  assert.ok(route.indexOf("verifyActiveSession") < route.indexOf("createStudentActivityLimiter"));
  assert.ok(route.indexOf("ALLOWED_PAGES") < route.indexOf("createStudentActivityLimiter"));
});

test("allow-list, event builder, and limiter protect the actual API route", async () => {
  const route = await read("../src/app/api/student/activity/route.js");
  assert.match(route, /ALLOWED_PAGES/);
  assert.match(route, /body\?\.eventType === "page_view"/);
  assert.match(route, /body\?\.eventType === "heartbeat"/);
  assert.match(route, /createStudentActivityLimiter/);
  assert.match(route, /buildStudentActivityEvent/);
  assert.match(route, /status: 429/);
});

test("session events use the shared expiry-enforcing event builder", async () => {
  const route = await read("../src/app/api/auth/session/route.js");
  assert.match(route, /buildStudentActivityEvent/);
  assert.match(route, /session_started/);
  assert.match(route, /session_ended/);
});

test("admin activity history remains protected and bounded", async () => {
  const route = await read("../src/app/api/admin/students/[id]/activity/route.js");
  assert.match(route, /adminGuard\(request\)/);
  assert.match(route, /where\("uid", "==", id\)/);
  assert.match(route, /limit\(50\)/);
  assert.match(route, /lastLoginAt/);
  assert.doesNotMatch(route, /password|idToken|sessionCookie/i);
});

test("TTL and retention policy are documented and indexed", async () => {
  const docs = await read("../src/lib/student-activity/README.md");
  const indexes = JSON.parse(await read("../firestore.indexes.json"));
  assert.match(docs, /90 days/);
  assert.ok(indexes.fieldOverrides.some((field) => field.collectionGroup === "studentActivity" && field.fieldPath === "expiresAt" && field.ttl === true));
  assert.ok(indexes.fieldOverrides.some((field) => field.collectionGroup === "studentActivityRateLimits" && field.fieldPath === "expiresAt" && field.ttl === true));
});

test("legacy inferred last-active timestamps are not used as activity", async () => {
  const directory = await read("../src/app/api/admin/students/route.js");
  const overview = await read("../src/app/api/admin/overview/route.js");
  assert.match(directory, /const lastActive = toMillis\(data\.lastActiveAt\);/);
  assert.doesNotMatch(directory, /toMillis\(data\.updatedAt\).*toMillis\(data\.createdAt\)/);
  assert.match(overview, /const last = toMillis\(s\.lastActiveAt\);/);
});
