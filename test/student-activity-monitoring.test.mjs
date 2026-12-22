import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("student activity writes are based on a verified active server session", async () => {
  const route = await read("../src/app/api/student/activity/route.js");
  assert.match(route, /verifyActiveSession\(session/);
  assert.match(route, /role.*student/);
  assert.match(route, /studentActivity/);
  assert.match(route, /HEARTBEAT_INTERVAL_MS/);
  assert.match(route, /ALLOWED_PAGES/);
});

test("admin student activity endpoint requires adminGuard and returns a bounded timeline", async () => {
  const route = await read("../src/app/api/admin/students/[id]/activity/route.js");
  assert.match(route, /adminGuard\(request\)/);
  assert.match(route, /where\("uid", "==", id\)/);
  assert.match(route, /limit\(50\)/);
  assert.match(route, /lastLoginAt/);
  assert.doesNotMatch(route, /password|idToken|sessionCookie/i);
});

test("student activity tracker emits only the approved dashboard heartbeat", async () => {
  const tracker = await read("../src/app/components/dashboard/StudentActivityTracker.jsx");
  assert.match(tracker, /user\.role !== "student"/);
  assert.match(tracker, /api\/student\/activity/);
  assert.match(tracker, /send\("page_view"\)/);
  assert.match(tracker, /send\("heartbeat"\)/);
  assert.match(tracker, /getPageCategory/);
  assert.match(tracker, /5 \* 60 \* 1000/);
});

test("activity timeline composite index exists", async () => {
  const indexes = JSON.parse(await read("../firestore.indexes.json"));
  assert.ok(indexes.indexes.some((index) =>
    index.collectionGroup === "studentActivity" &&
    index.fields.some((field) => field.fieldPath === "uid" && field.order === "ASCENDING") &&
    index.fields.some((field) => field.fieldPath === "occurredAt" && field.order === "DESCENDING")
  ));
});

test("legacy inferred last-active timestamps are not used as student activity", async () => {
  const directory = await read("../src/app/api/admin/students/route.js");
  const overview = await read("../src/app/api/admin/overview/route.js");
  assert.match(directory, /const lastActive = toMillis\(data\.lastActiveAt\);/);
  assert.doesNotMatch(directory, /toMillis\(data\.updatedAt\).*toMillis\(data\.createdAt\)/);
  assert.match(overview, /const last = toMillis\(s\.lastActiveAt\);/);
});

test("student directory online status uses a five-minute activity window", async () => {
  const directory = await read("../src/app/api/admin/students/route.js");
  assert.match(directory, /isOnlineStudent:.*5 \* 60 \* 1000/);
});
