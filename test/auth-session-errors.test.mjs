import test from "node:test";
import assert from "node:assert/strict";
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
