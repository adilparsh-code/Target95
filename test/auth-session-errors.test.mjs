import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createSessionError, isRetryableSessionError } from "../src/lib/authSessionErrors.mjs";

test("server session failures are retryable without treating credentials as invalid", () => {
  const error = createSessionError("Session service is temporarily unavailable.", 503);
  assert.equal(error.code, "session/unavailable");
  assert.equal(error.isSessionError, true);
  assert.equal(error.retryable, true);
  assert.equal(isRetryableSessionError(error), true);
});

test("credential rejection and non-session errors are not retryable", () => {
  assert.equal(isRetryableSessionError(createSessionError("Invalid token.", 401)), false);
  assert.equal(isRetryableSessionError(createSessionError("Email verification required.", 403)), false);
  assert.equal(isRetryableSessionError(new Error("random failure")), false);
});


test("failed session exchanges retire any stale server identity cookie", async () => {
  const route = await readFile(new URL("../src/app/api/auth/session/route.js", import.meta.url), "utf8");
  const postHandler = route.split("export async function GET")[0];
  assert.match(postHandler, /function sessionFailure\(body, status\)/);
  assert.match(postHandler, /response\.cookies\.set\("session", ""/);
  assert.match(postHandler, /maxAge: 0/);
  assert.match(postHandler, /expires: new Date\(0\)/);
  assert.match(postHandler, /sessionFailure\(\{ success: false, error: "Email verification required\." \}, 403\)/);
  assert.match(postHandler, /infrastructureFailure \? 503 : 401/);
});
