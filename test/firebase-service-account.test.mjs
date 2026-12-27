import test from "node:test";
import assert from "node:assert/strict";
import {
  assertProjectMatch,
  checkProjectMatch,
  FIREBASE_ADMIN_ERROR_CODES,
  parseServiceAccount,
} from "../src/app/lib/firebaseServiceAccount.mjs";

const PRIVATE_KEY = "-----BEGIN PRIVATE KEY-----\nMIIEfake\n-----END PRIVATE KEY-----\n";
const account = (overrides = {}) => JSON.stringify({
  type: "service_account",
  project_id: "target95-prod",
  client_email: "admin@target95-prod.iam.gserviceaccount.com",
  private_key: PRIVATE_KEY,
  ...overrides,
});

test("service-account parser reports missing, malformed and wrong-shape configuration", () => {
  for (const value of [undefined, null, "", "  "]) {
    assert.throws(() => parseServiceAccount(value), (error) => error.code === FIREBASE_ADMIN_ERROR_CODES.MISSING_CONFIG);
  }
  assert.throws(() => parseServiceAccount("{bad json}"), (error) => error.code === FIREBASE_ADMIN_ERROR_CODES.INVALID_JSON);
  assert.throws(() => parseServiceAccount("[]"), (error) => error.code === FIREBASE_ADMIN_ERROR_CODES.INVALID_SHAPE);
});

test("service-account parser names missing fields without echoing secret values", () => {
  assert.throws(
    () => parseServiceAccount(JSON.stringify({ project_id: "p", private_key: "private-secret-value" })),
    (error) => {
      assert.equal(error.code, FIREBASE_ADMIN_ERROR_CODES.INCOMPLETE);
      assert.match(error.message, /client_email/);
      assert.doesNotMatch(error.message, /private-secret-value/);
      return true;
    }
  );
});

test("service-account parser repairs double-escaped newlines and rejects non-PEM keys", () => {
  const parsed = parseServiceAccount(account({ private_key: PRIVATE_KEY.replace(/\n/g, "\\n") }));
  assert.ok(parsed.private_key.includes("\n"));
  assert.ok(!parsed.private_key.includes("\\n"));
  assert.throws(
    () => parseServiceAccount(account({ private_key: "not-a-pem" })),
    (error) => error.code === FIREBASE_ADMIN_ERROR_CODES.INVALID_PRIVATE_KEY
  );
});

test("service-account parser unwraps a JSON value pasted with surrounding quotes", () => {
  assert.equal(parseServiceAccount(JSON.stringify(account())).project_id, "target95-prod");
});

test("service-account project mismatch is detectable and fails closed", () => {
  const parsed = parseServiceAccount(account());
  assert.equal(checkProjectMatch(parsed, "target95-prod"), null);
  assert.equal(checkProjectMatch(parsed, undefined), null);
  const mismatch = checkProjectMatch(parsed, "target95-staging");
  assert.equal(mismatch.code, FIREBASE_ADMIN_ERROR_CODES.PROJECT_MISMATCH);
  assert.throws(
    () => assertProjectMatch(parsed, "target95-staging"),
    (error) => error.code === FIREBASE_ADMIN_ERROR_CODES.PROJECT_MISMATCH
  );
});
