import test from "node:test";
import assert from "node:assert/strict";
import { checkDashboardSession, DASHBOARD_SESSION_STATE } from "../src/app/lib/dashboardSession.mjs";

test("dashboard gate denies a missing cookie without calling the verifier", async () => {
  let called = false;
  const result = await checkDashboardSession("", async () => { called = true; return { uid: "u" }; });
  assert.equal(result.status, DASHBOARD_SESSION_STATE.MISSING);
  assert.equal(called, false);
});

test("dashboard gate denies rejected and accepts verified active sessions", async () => {
  const rejected = await checkDashboardSession("bad-cookie", async () => null);
  assert.equal(rejected.status, DASHBOARD_SESSION_STATE.INVALID);

  const user = { uid: "student-1", role: "student" };
  const accepted = await checkDashboardSession("valid-cookie", async () => user);
  assert.equal(accepted.status, DASHBOARD_SESSION_STATE.VALID);
  assert.equal(accepted.user, user);
});

test("dashboard gate fails closed but distinguishes infrastructure outages", async () => {
  const unavailable = await checkDashboardSession("valid-cookie", async () => {
    throw Object.assign(new Error("Auth unavailable"), { code: "auth/internal-error" });
  });
  assert.equal(unavailable.status, DASHBOARD_SESSION_STATE.UNAVAILABLE);
  assert.equal(unavailable.errorCode, "auth/internal-error");
  assert.equal(unavailable.user, null);
});
