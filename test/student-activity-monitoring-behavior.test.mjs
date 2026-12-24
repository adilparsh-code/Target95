import test from "node:test";
import assert from "node:assert/strict";
import { createActivityHandler } from "../src/lib/studentActivityHandler.mjs";

function makeDb({ profile = { role: "student", status: "active", disabled: false }, initialThrottle = {} } = {}) {
  let transactionTail = Promise.resolve();
  const state = {
    profile: { ...profile },
    throttle: { ...initialThrottle },
    events: [],
    eventId: 0,
  };

  const db = {
    collection(name) {
      if (name === "users") {
        return {
          doc() {
            return {
              path: "users/test-student",
              async get() {
                return { exists: Boolean(state.profile), data: () => state.profile };
              },
            };
          },
        };
      }
      if (name === "studentActivityThrottle") {
        return {
          doc() {
            return { path: "studentActivityThrottle/test-student" };
          },
        };
      }
      if (name === "studentActivity") {
        return {
          doc() {
            state.eventId += 1;
            return { id: `event-${state.eventId}`, path: `studentActivity/event-${state.eventId}` };
          },
        };
      }
      throw new Error(`Unexpected collection: ${name}`);
    },
    async runTransaction(callback) {
      // Serialize transactions to model Firestore conflict retry semantics.
      const previous = transactionTail;
      let release;
      transactionTail = new Promise((resolve) => { release = resolve; });
      await previous;
      const tx = {
        async get() {
          const exists = Object.keys(state.throttle).length > 0;
          return { exists, data: () => ({ ...state.throttle }) };
        },
        set(ref, data, options = {}) {
          if (ref.path.startsWith("studentActivityThrottle/")) {
            state.throttle = options.merge ? { ...state.throttle, ...data } : { ...data };
          } else if (ref.path.startsWith("users/")) {
            state.profile = { ...state.profile, ...data };
          } else {
            state.events.push({ ...data });
          }
        },
      };
      try {
        return await callback(tx);
      } finally {
        release();
      }
    },
  };
  return { db, state };
}

function request({ eventType = "page_view", page = "dashboard", session = "signed-session" } = {}) {
  return {
    cookies: { get: (name) => name === "session" && session ? { value: session } : undefined },
    async json() { return { eventType, page }; },
  };
}

function handlerFor({ state = {}, time = 1_800_000_000_000, verifySession, retentionMs } = {}) {
  const fake = makeDb(state);
  const clock = { now: time };
  const handler = createActivityHandler({
    getDb: () => fake.db,
    getAuth: () => ({ auth: true }),
    verifySession: verifySession || (async () => ({ uid: "test-student" })),
    now: () => clock.now,
    retentionMs,
  });
  return { handler, clock, ...fake };
}

test("unauthenticated and invalid sessions cannot write activity", async () => {
  const { handler, state } = handlerFor();
  assert.equal((await handler(request({ session: null }))).status, 401);
  const invalid = handlerFor({ verifySession: async () => null });
  assert.equal((await invalid.handler(request())).status, 401);
  assert.equal(state.events.length, 0);
  assert.equal(invalid.state.events.length, 0);
});

test("inactive, disabled and non-student profiles are denied", async () => {
  for (const profile of [
    { role: "student", status: "inactive", disabled: false },
    { role: "student", status: "active", disabled: true },
    { role: "teacher", status: "active", disabled: false },
    { role: "admin", status: "active", disabled: false },
  ]) {
    const { handler, state } = handlerFor({ state: { profile } });
    assert.equal((await handler(request())).status, 403);
    assert.equal(state.events.length, 0);
  }
});

test("unknown pages and event types are rejected", async () => {
  const { handler, state } = handlerFor();
  assert.equal((await handler(request({ page: "/admin", eventType: "page_view" }))).status, 400);
  assert.equal((await handler(request({ page: "dashboard", eventType: "arbitrary" }))).status, 400);
  assert.equal(state.events.length, 0);
});

test("first page view is recorded with server timestamp and 90-day expiry", async () => {
  const now = 1_800_000_000_000;
  const { handler, state } = handlerFor({ time: now, retentionMs: 90 * 24 * 60 * 60 * 1000 });
  const response = await handler(request());
  const result = await response.json();
  assert.equal(response.status, 200);
  assert.equal(result.recorded, true);
  assert.equal(state.events.length, 1);
  assert.equal(state.events[0].uid, "test-student");
  assert.equal(state.events[0].occurredAt.toMillis(), now);
  assert.equal(state.events[0].expiresAt.toMillis(), now + 90 * 24 * 60 * 60 * 1000);
});

test("rapid repeated page views are throttled and do not write event documents", async () => {
  let now = 1_800_000_000_000;
  const { handler, state } = handlerFor({ time: now });
  assert.equal((await handler(request())).status, 200);
  now += 5_000;
  const second = await handler(request({ page: "learning" }));
  assert.equal((await second.json()).throttled, true);
  assert.equal(state.events.length, 1);
});

test("page view is permitted again after server-side interval", async () => {
  let now = 1_800_000_000_000;
  const { handler, state, clock } = handlerFor({ time: now });
  await handler(request());
  clock.now += 15_001;
  const second = await handler(request({ page: "learning" }));
  assert.equal((await second.json()).recorded, true);
  assert.equal(state.events.length, 2);
});

test("heartbeats are throttled independently of page views", async () => {
  let now = 1_800_000_000_000;
  const { handler, state, clock } = handlerFor({ time: now });
  assert.equal((await handler(request({ eventType: "heartbeat" }))).status, 200);
  clock.now += 60_000;
  const repeat = await handler(request({ eventType: "heartbeat" }));
  assert.equal((await repeat.json()).throttled, true);
  assert.equal(state.events.length, 1);
});

test("privacy: events store category only and no URL, query, IP or token", async () => {
  const { handler, state } = handlerFor();
  await handler(request({ page: "practice" }));
  const serialized = JSON.stringify(state.events);
  for (const sensitive of ["https://", "?", "idToken", "sessionCookie", "127.0.0.1"]) {
    assert.equal(serialized.includes(sensitive), false);
  }
  assert.equal(state.events[0].page, "practice");
});

test("firestore configuration contains private activity rules, timeline index and TTL field", async () => {
  const { readFile } = await import("node:fs/promises");
  const rules = await readFile(new URL("../firestore.rules", import.meta.url), "utf8");
  const config = JSON.parse(await readFile(new URL("../firestore.indexes.json", import.meta.url), "utf8"));
  assert.match(rules, /match \/studentActivity\/\{eventId\}[\s\S]*allow read, write: if false/);
  assert.match(rules, /match \/studentActivityThrottle\/\{uid\}[\s\S]*allow read, write: if false/);
  assert.ok(config.indexes.some((entry) =>
    entry.collectionGroup === "studentActivity" &&
    entry.fields.some((field) => field.fieldPath === "uid" && field.order === "ASCENDING") &&
    entry.fields.some((field) => field.fieldPath === "occurredAt" && field.order === "DESCENDING")
  ));
  assert.ok(config.fieldOverrides.some((entry) =>
    entry.collectionGroup === "studentActivity" && entry.fieldPath === "expiresAt" && entry.ttl === true
  ));
});

test("parallel duplicate page views serialize to one event", async () => {
  const { handler, state } = handlerFor();
  const responses = await Promise.all([handler(request()), handler(request()), handler(request())]);
  const bodies = await Promise.all(responses.map((response) => response.json()));
  assert.equal(bodies.filter((body) => body.recorded).length, 1);
  assert.equal(bodies.filter((body) => body.throttled).length, 2);
  assert.equal(state.events.length, 1);
});
