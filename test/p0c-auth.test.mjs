import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { register } from "node:module";

// Load the real session route and session helpers with a synthetic Admin SDK
// boundary: no credentials, deterministic failures, real error classification.
register(new URL("./support/alias-loader.mjs", import.meta.url), import.meta.url);

const { state, resetState } = await import("./support/fake-firebase-admin.mjs");
const {
  FirebaseAdminConfigError,
  FIREBASE_ADMIN_ERROR_CODES,
  assertProjectMatch,
  checkProjectMatch,
  parseServiceAccount,
} = await import("../src/app/lib/firebaseServiceAccount.mjs");
const {
  SESSION_VALIDITY,
  isAuthInfrastructureError,
  readActiveSession,
  verifyActiveSession,
} = await import("../src/lib/accountStatus.mjs");

const { GET, POST, DELETE } = await import("../src/app/api/auth/session/route.js");

const PRIVATE_KEY = "-----BEGIN PRIVATE KEY-----\nMIIEfake\n-----END PRIVATE KEY-----\n";

function serviceAccountJson(overrides = {}) {
  return JSON.stringify({
    type: "service_account",
    project_id: "target95-prod",
    client_email: "admin@target95-prod.iam.gserviceaccount.com",
    private_key: PRIVATE_KEY,
    ...overrides,
  });
}

function configError(code = FIREBASE_ADMIN_ERROR_CODES.MISSING_CONFIG) {
  return new FirebaseAdminConfigError(code, "FIREBASE_SERVICE_ACCOUNT is not configured.");
}

function codedError(code, message = "failure") {
  return Object.assign(new Error(message), { code });
}

function postRequest({ body, contentType = "application/json" } = {}) {
  return new Request("https://target95.test/api/auth/session", {
    method: "POST",
    headers: { "content-type": contentType },
    body: body === undefined ? JSON.stringify({ idToken: "valid-id-token" }) : body,
  });
}

function getRequest(cookie = "valid-session") {
  return { cookies: { get: () => (cookie ? { value: cookie } : undefined) } };
}

beforeEach(() => {
  resetState();
});

// --- service-account parsing -------------------------------------------------

test("parseServiceAccount names each configuration failure without echoing the value", () => {
  for (const raw of [undefined, null, "", "   "]) {
    assert.throws(
      () => parseServiceAccount(raw),
      (error) => error.code === FIREBASE_ADMIN_ERROR_CODES.MISSING_CONFIG
    );
  }
  assert.throws(
    () => parseServiceAccount("{not json}"),
    (error) => error.code === FIREBASE_ADMIN_ERROR_CODES.INVALID_JSON
  );
  assert.throws(
    () => parseServiceAccount("[]"),
    (error) => error.code === FIREBASE_ADMIN_ERROR_CODES.INVALID_SHAPE
  );
  assert.throws(
    () => parseServiceAccount('"a string"'),
    (error) => error.code === FIREBASE_ADMIN_ERROR_CODES.INVALID_SHAPE
  );
});

test("parseServiceAccount lists only the missing field names", () => {
  assert.throws(
    () => parseServiceAccount(JSON.stringify({ project_id: "p", private_key: "secret-key-material" })),
    (error) => {
      assert.equal(error.code, FIREBASE_ADMIN_ERROR_CODES.INCOMPLETE);
      assert.match(error.message, /client_email/);
      assert.ok(!error.message.includes("secret-key-material"), "never echoes values");
      return true;
    }
  );
});

test("parseServiceAccount repairs a twice-escaped private key and rejects a non-PEM key", () => {
  const doubleEscaped = serviceAccountJson({ private_key: PRIVATE_KEY.replace(/\n/g, "\\n") });
  const parsed = parseServiceAccount(doubleEscaped);
  assert.ok(parsed.private_key.includes("\n"), "literal \\n becomes a real newline");
  assert.ok(!parsed.private_key.includes("\\n"));

  assert.throws(
    () => parseServiceAccount(serviceAccountJson({ private_key: "not-a-pem" })),
    (error) => error.code === FIREBASE_ADMIN_ERROR_CODES.INVALID_PRIVATE_KEY
  );
});

test("parseServiceAccount unwraps a value pasted with surrounding quotes", () => {
  const quoted = JSON.stringify(serviceAccountJson());
  const parsed = parseServiceAccount(quoted);
  assert.equal(parsed.project_id, "target95-prod");
});

// --- project mismatch is fail-closed ----------------------------------------

test("a project mismatch is detectable and fails closed", () => {
  const account = parseServiceAccount(serviceAccountJson());
  assert.equal(checkProjectMatch(account, "target95-prod"), null);
  assert.equal(checkProjectMatch(account, ""), null, "an unset client project cannot mismatch");
  assert.equal(checkProjectMatch(account, undefined), null);

  const mismatch = checkProjectMatch(account, "target95-staging");
  assert.equal(mismatch.code, FIREBASE_ADMIN_ERROR_CODES.PROJECT_MISMATCH);

  assert.throws(
    () => assertProjectMatch(account, "target95-staging"),
    (error) => {
      assert.equal(error.code, FIREBASE_ADMIN_ERROR_CODES.PROJECT_MISMATCH);
      assert.ok(!error.message.includes(PRIVATE_KEY), "never echoes key material");
      return true;
    }
  );
});

// --- error classification ----------------------------------------------------

test("isAuthInfrastructureError separates outages from rejected credentials", () => {
  for (const code of Object.values(FIREBASE_ADMIN_ERROR_CODES)) {
    assert.equal(isAuthInfrastructureError(codedError(code)), true, code);
  }
  for (const code of ["auth/internal-error", "auth/network-request-failed", "auth/too-many-requests", "app/network-error", "unavailable", 14, 13]) {
    assert.equal(isAuthInfrastructureError(codedError(code)), true, String(code));
  }
  for (const code of ["auth/id-token-expired", "auth/session-cookie-expired", "auth/id-token-revoked", "auth/user-disabled", "auth/argument-error"]) {
    assert.equal(isAuthInfrastructureError(codedError(code)), false, code);
  }
  assert.equal(isAuthInfrastructureError(new Error("unknown")), false);
  assert.equal(isAuthInfrastructureError(null), false);
});

// --- readActiveSession -------------------------------------------------------

test("readActiveSession never grants on an uncertain result", async () => {
  const deps = { auth: null, adminDb: null };

  assert.equal((await readActiveSession("", deps)).validity, SESSION_VALIDITY.MISSING);
  assert.equal((await readActiveSession(undefined, deps)).validity, SESSION_VALIDITY.MISSING);

  const auth = (error) => ({ verifySessionCookie: async () => { throw error; } });
  for (const code of ["auth/session-cookie-expired", "auth/session-cookie-revoked", "auth/argument-error", "auth/user-disabled", "auth/user-not-found"]) {
    assert.equal(
      (await readActiveSession("c", { auth: auth(codedError(code)), adminDb: null })).validity,
      SESSION_VALIDITY.INVALID,
      code
    );
  }
  assert.equal(
    (await readActiveSession("c", { auth: auth(codedError("auth/internal-error")), adminDb: null })).validity,
    SESSION_VALIDITY.UNAVAILABLE
  );
  assert.equal(
    (await readActiveSession("c", { auth: auth(configError()), adminDb: null })).validity,
    SESSION_VALIDITY.UNAVAILABLE
  );
});

test("readActiveSession requires a verified email and an active profile", async () => {
  const authFor = (token) => ({ verifySessionCookie: async () => token });

  assert.equal(
    (await readActiveSession("c", { auth: authFor({ uid: "u", email_verified: false }), adminDb: null })).validity,
    SESSION_VALIDITY.INVALID
  );

  const inactiveDb = { collection: () => ({ doc: () => ({ get: async () => ({ exists: true, data: () => ({ status: "inactive", disabled: true }) }) }) }) };
  assert.equal(
    (await readActiveSession("c", { auth: authFor({ uid: "u", email_verified: true }), adminDb: inactiveDb })).validity,
    SESSION_VALIDITY.INACTIVE
  );

  const failingDb = { collection: () => ({ doc: () => ({ get: async () => { throw codedError(14, "firestore unavailable"); } }) }) };
  assert.equal(
    (await readActiveSession("c", { auth: authFor({ uid: "u", email_verified: true }), adminDb: failingDb })).validity,
    SESSION_VALIDITY.UNAVAILABLE,
    "a profile read failure is an outage, not an inactive account"
  );

  const activeDb = { collection: () => ({ doc: () => ({ get: async () => ({ exists: true, data: () => ({ status: "active", disabled: false }) }) }) }) };
  const result = await readActiveSession("c", { auth: authFor({ uid: "u", email_verified: true }), adminDb: activeDb });
  assert.equal(result.validity, SESSION_VALIDITY.VALID);
  assert.equal(result.token.uid, "u");

  await assert.rejects(
    () => verifyActiveSession("c", { auth: authFor({ uid: "u", email_verified: true }), adminDb: failingDb }),
    (error) => error.code === 14,
    "the authorization helper propagates an outage so callers answer 503"
  );
});

// --- POST --------------------------------------------------------------------

test("POST rejects a non-JSON body and malformed tokens without touching Auth", async () => {
  let response = await POST(postRequest({ body: "idToken=x", contentType: "text/plain" }));
  assert.equal(response.status, 400);

  for (const body of ["{}", JSON.stringify({ idToken: 42 }), JSON.stringify({ idToken: "  " }), JSON.stringify({ idToken: "a".repeat(12001) })]) {
    response = await POST(postRequest({ body }));
    assert.equal(response.status, 401);
    assert.equal((await response.json()).error, "Invalid token.");
    assert.equal(response.headers.get("set-cookie"), null);
  }
  assert.equal(state.idTokenVerifications.length, 0);
  assert.equal(state.profileReads, 0);
});

test("POST mints an httpOnly session cookie for a verified, active account", async () => {
  const response = await POST(postRequest());
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");

  const cookie = String(response.headers.get("set-cookie"));
  assert.match(cookie, /^session=fake-session-cookie;/);
  assert.match(cookie, /Path=\//);
  assert.match(cookie, /Max-Age=604800/);
  assert.match(cookie, /SameSite=Strict/);
  assert.match(cookie, /HttpOnly/);
  assert.equal(cookie.includes("Secure"), process.env.NODE_ENV === "production");

  assert.deepEqual(state.idTokenVerifications, [{ idToken: "valid-id-token", checkRevoked: true }]);
  assert.equal(state.createdCookies[0].options.expiresIn, 604800000);
});

test("POST refuses an unverified email or an inactive profile without a cookie", async () => {
  state.token = { uid: "student", email_verified: false };
  let response = await POST(postRequest());
  assert.equal(response.status, 403);
  assert.equal(response.headers.get("set-cookie"), null);
  assert.equal(state.createdCookies.length, 0);

  resetState();
  state.profile = { status: "inactive", disabled: true };
  response = await POST(postRequest());
  assert.equal(response.status, 403);
  assert.equal((await response.json()).error, "This account is not active.");
  assert.equal(response.headers.get("set-cookie"), null);
});

test("POST reports every Admin SDK configuration failure as 503, not 401", async () => {
  for (const code of Object.values(FIREBASE_ADMIN_ERROR_CODES)) {
    resetState();
    state.initError = configError(code);
    const response = await POST(postRequest());
    assert.equal(response.status, 503, `${code} must not be reported as 401`);
    assert.equal(response.headers.get("set-cookie"), null);
    const body = await response.json();
    assert.equal(body.error, "Session service is temporarily unavailable.");
    assert.ok(!JSON.stringify(body).includes("FIREBASE_SERVICE_ACCOUNT"), "no configuration echo");
  }
});

test("POST reports Auth and Firestore outages as 503", async () => {
  state.idTokenError = codedError("auth/internal-error");
  let response = await POST(postRequest());
  assert.equal(response.status, 503);

  resetState();
  state.lookupError = codedError(14);
  response = await POST(postRequest());
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("set-cookie"), null);
});

test("POST still fails closed with 401 on rejected credentials", async () => {
  for (const code of ["auth/id-token-expired", "auth/id-token-revoked", "auth/user-disabled"]) {
    resetState();
    state.idTokenError = codedError(code);
    const response = await POST(postRequest());
    assert.equal(response.status, 401, `${code} must stay a credential rejection`);
    assert.equal((await response.json()).error, "Unable to create a secure session.");
  }

  resetState();
  state.createSessionError = codedError("auth/argument-error");
  const response = await POST(postRequest());
  assert.equal(response.status, 401);
});

// --- GET ---------------------------------------------------------------------

test("GET separates a missing cookie (401) from an unconfigured Admin SDK (503)", async () => {
  const missing = await GET(getRequest(""));
  assert.equal(missing.status, 401);
  assert.match(String(missing.headers.get("set-cookie")), /session=; Path=\/; Max-Age=0/);

  state.initError = configError();
  const unavailable = await GET(getRequest());
  assert.equal(unavailable.status, 503);
  assert.equal(unavailable.headers.get("set-cookie"), null, "an outage must preserve the cookie");
  assert.equal((await unavailable.json()).authenticated, undefined);
});

test("GET rejects expired, revoked and inactive sessions and clears the cookie", async () => {
  for (const code of ["auth/session-cookie-expired", "auth/session-cookie-revoked"]) {
    resetState();
    state.verifyError = codedError(code);
    const response = await GET(getRequest());
    assert.equal(response.status, 401, code);
    assert.match(String(response.headers.get("set-cookie")), /Max-Age=0/);
  }

  resetState();
  state.profile = null;
  const noProfile = await GET(getRequest());
  assert.equal(noProfile.status, 401);
  assert.match(String(noProfile.headers.get("set-cookie")), /Max-Age=0/);

  resetState();
  state.lookupError = codedError(14);
  const outage = await GET(getRequest());
  assert.equal(outage.status, 503, "a Firestore outage must not sign the user out");
  assert.equal(outage.headers.get("set-cookie"), null);
});

test("GET returns the verified identity with revocation checking on", async () => {
  state.token = { uid: "student", email: "a@b.test", email_verified: true, role: "teacher" };
  const response = await GET(getRequest());
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), {
    authenticated: true,
    user: { uid: "student", email: "a@b.test", emailVerified: true, role: "teacher", isAdmin: false },
  });
  assert.deepEqual(state.verifications, [{ cookie: "valid-session", checkRevoked: true }]);
});

// --- DELETE ------------------------------------------------------------------

test("DELETE clears the cookie and revokes refresh tokens", async () => {
  const response = await DELETE(getRequest());
  assert.equal(response.status, 200);
  assert.match(String(response.headers.get("set-cookie")), /^session=; Path=\/; Max-Age=0/);
  assert.deepEqual(state.revokedUids, ["student"]);
  assert.deepEqual(state.verifications, [{ cookie: "valid-session", checkRevoked: false }]);
});

test("DELETE clears the cookie even when revocation fails or no cookie is present", async () => {
  state.revokeError = codedError("auth/internal-error");
  let response = await DELETE(getRequest());
  assert.equal(response.status, 200);
  assert.match(String(response.headers.get("set-cookie")), /Max-Age=0/);

  state.revokedUids = [];
  response = await DELETE(getRequest(""));
  assert.equal(response.status, 200);
  assert.match(String(response.headers.get("set-cookie")), /Max-Age=0/);
  assert.deepEqual(state.revokedUids, []);
});
