#!/usr/bin/env node
/**
 * Target95 production authenticated smoke test — READ ONLY.
 *
 * Verifies the session path that broke after PR #104:
 *   Firebase password sign-in -> POST /api/auth/session (httpOnly cookie)
 *   -> GET /api/auth/session -> protected pages -> published/draft visibility.
 *
 * Nothing here writes application data. The only mutations are Firebase Auth's
 * own sign-in bookkeeping and the session cookie this process keeps in memory.
 * It deliberately does NOT call DELETE /api/auth/session, because that route
 * revokes every refresh token for the account (signing the user out elsewhere).
 *
 * Usage (one command, once FIREBASE_SERVICE_ACCOUNT is set in Vercel Production):
 *
 *   TARGET95_SMOKE_EMAIL='student@example.com' \
 *   TARGET95_SMOKE_PASSWORD='…' \
 *   TARGET95_FIREBASE_API_KEY='…' \
 *   node scripts/smoke-prod-auth.mjs
 *
 * Required env vars (never hardcode, never logged):
 *   TARGET95_SMOKE_EMAIL        test student account email
 *   TARGET95_SMOKE_PASSWORD     test student account password
 *   TARGET95_FIREBASE_API_KEY   Firebase Web API key (or NEXT_PUBLIC_FIREBASE_API_KEY)
 *
 * Optional env vars:
 *   TARGET95_BASE_URL                     default https://target95.vercel.app
 *   TARGET95_SMOKE_PUBLISHED_CHAPTER      default /learn/icse/class-10/biology/photosynthesis
 *   TARGET95_SMOKE_PUBLISHED_TITLE        default Photosynthesis
 *   TARGET95_SMOKE_DRAFT_CHAPTER          default /learn/icse/class-10/mathematics/matrices
 *   TARGET95_SMOKE_DRAFT_ONLY_SUBJECT     default /learn/icse/class-10/mathematics
 *
 * Exit codes: 0 all checks passed, 1 at least one check failed, 2 misconfigured.
 */

const BASE_URL = (process.env.TARGET95_BASE_URL || "https://target95.vercel.app").replace(/\/+$/, "");
const EMAIL = (process.env.TARGET95_SMOKE_EMAIL || "").trim();
const PASSWORD = process.env.TARGET95_SMOKE_PASSWORD || "";
const API_KEY = process.env.TARGET95_FIREBASE_API_KEY || process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "";

const PUBLISHED_CHAPTER =
  process.env.TARGET95_SMOKE_PUBLISHED_CHAPTER || "/learn/icse/class-10/biology/photosynthesis";
const PUBLISHED_TITLE = process.env.TARGET95_SMOKE_PUBLISHED_TITLE || "Photosynthesis";
const DRAFT_CHAPTER =
  process.env.TARGET95_SMOKE_DRAFT_CHAPTER || "/learn/icse/class-10/mathematics/matrices";
const DRAFT_ONLY_SUBJECT =
  process.env.TARGET95_SMOKE_DRAFT_ONLY_SUBJECT || "/learn/icse/class-10/mathematics";

const PROTECTED_PAGES = ["/dashboard", "/practice", "/mock-test"];
const REQUEST_TIMEOUT_MS = 20000;
const DRAFT_ONLY_SUBJECT_NOTICE = "has not been published yet";

// ---------------------------------------------------------------------------
// Output helpers: every printed value goes through scrub().
// ---------------------------------------------------------------------------

function scrub(value) {
  let out = String(value == null ? "" : value);
  for (const secret of [PASSWORD, API_KEY]) {
    if (secret) out = out.split(secret).join("[redacted]");
  }
  return out
    .replace(/AIza[0-9A-Za-z_-]{10,}/g, "[redacted-api-key]")
    .replace(/eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g, "[redacted-token]");
}

function redactEmail(value) {
  const email = String(value || "");
  const at = email.lastIndexOf("@");
  if (at <= 0) return email ? "[redacted-email]" : "";
  return `${email[0]}***@${email.slice(at + 1)}`;
}

function print(line = "") {
  console.log(scrub(line));
}

const results = [];

function record(status, name, detail = "") {
  results.push({ status, name, detail });
  print(`${status.padEnd(4)}  ${name}${detail ? ` — ${detail}` : ""}`);
}

// ---------------------------------------------------------------------------
// HTTP helpers
// ---------------------------------------------------------------------------

function signal() {
  return AbortSignal.timeout(REQUEST_TIMEOUT_MS);
}

async function readJson(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

function setCookieHeaders(response) {
  if (typeof response.headers.getSetCookie === "function") {
    return response.headers.getSetCookie();
  }
  const combined = response.headers.get("set-cookie");
  return combined ? [combined] : [];
}

function extractSessionCookie(response) {
  const headers = setCookieHeaders(response);
  for (const header of headers) {
    const match = header.match(/(?:^|[,;]\s*)session=([^;,]+)/);
    if (match) return { value: match[1], header };
  }
  return null;
}

function describeHttp(response) {
  const location = response.headers.get("location");
  return location ? `HTTP ${response.status} -> ${location}` : `HTTP ${response.status}`;
}

// ---------------------------------------------------------------------------
// Checks
// ---------------------------------------------------------------------------

let idToken = "";
let sessionCookie = "";

async function checkFirebaseSignIn() {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(API_KEY)}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD, returnSecureToken: true }),
    signal: signal(),
  });
  const data = await readJson(response);

  if (!response.ok) {
    const code = data?.error?.message || `HTTP ${response.status}`;
    const hint =
      code === "API_KEY_INVALID"
        ? " — check TARGET95_FIREBASE_API_KEY"
        : /INVALID_LOGIN_CREDENTIALS|EMAIL_NOT_FOUND|INVALID_PASSWORD/.test(code)
          ? " — check TARGET95_SMOKE_EMAIL / TARGET95_SMOKE_PASSWORD"
          : /USER_DISABLED/.test(code)
            ? " — the account is disabled in Firebase Auth"
            : /TOO_MANY_ATTEMPTS/.test(code)
              ? " — rate limited, retry later"
              : "";
    throw new Error(`Firebase rejected the sign-in: ${code}${hint}`);
  }

  if (!data.idToken) throw new Error("Firebase sign-in returned no idToken.");
  idToken = data.idToken;

  const claims = decodeJwtPayload(idToken);
  if (claims && claims.email_verified !== true) {
    throw new Error(
      "Signed in, but the account's email is not verified — /api/auth/session will answer 403."
    );
  }

  return `id token issued${claims?.email ? ` for ${redactEmail(claims.email)}` : ""}, email verified`;
}

function decodeJwtPayload(token) {
  try {
    const segment = token.split(".")[1];
    if (!segment) return null;
    return JSON.parse(Buffer.from(segment, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

async function checkSessionCreate() {
  const response = await fetch(`${BASE_URL}/api/auth/session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
    redirect: "manual",
    signal: signal(),
  });
  const data = await readJson(response);

  if (response.status === 503) {
    throw new Error(
      "503 Session validation is temporarily unavailable — FIREBASE_SERVICE_ACCOUNT is still missing or invalid in Vercel Production."
    );
  }
  if (response.status !== 200 || data.success !== true) {
    const error = data.error ? ` (${data.error})` : "";
    const hint =
      response.status === 401
        ? " — Admin SDK cannot verify tokens: check FIREBASE_SERVICE_ACCOUNT in Vercel Production"
        : response.status === 403
          ? " — session refused for this account"
          : "";
    throw new Error(`${describeHttp(response)}${error}${hint}`);
  }

  const cookie = extractSessionCookie(response);
  if (!cookie) throw new Error("POST succeeded but no session cookie was set.");
  sessionCookie = cookie.value;

  const flags = ["HttpOnly", "Secure", "SameSite=strict"].filter((flag) =>
    cookie.header.toLowerCase().includes(flag.toLowerCase())
  );
  return `200, session cookie issued (${flags.length ? flags.join(", ") : "no security flags found"})`;
}

async function checkSessionRead() {
  const response = await fetch(`${BASE_URL}/api/auth/session`, {
    headers: { Cookie: `session=${sessionCookie}` },
    redirect: "manual",
    signal: signal(),
  });
  const data = await readJson(response);

  if (response.status === 503) {
    throw new Error(
      "503 Session validation is temporarily unavailable — the Admin SDK is still failing server-side."
    );
  }
  if (response.status !== 200 || data.authenticated !== true) {
    throw new Error(
      `${describeHttp(response)} authenticated=${data.authenticated === true}`
    );
  }
  const user = data.user || {};
  if (!user.uid) throw new Error("200 but no user.uid in the session payload.");
  return `200, uid present, role ${user.role || "(none)"}, ${redactEmail(user.email)}`;
}

async function checkProtectedPage(path) {
  const withCookie = await fetch(`${BASE_URL}${path}`, {
    headers: { Cookie: `session=${sessionCookie}`, Accept: "text/html" },
    redirect: "manual",
    signal: signal(),
  });
  if (withCookie.status !== 200) {
    throw new Error(`with session: ${describeHttp(withCookie)}`);
  }
  const contentType = withCookie.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    throw new Error(`with session: HTTP 200 but content-type ${contentType || "(missing)"}`);
  }
  return "200 (not redirected to /login)";
}

async function checkGatingControl() {
  const failures = [];
  for (const path of PROTECTED_PAGES) {
    const response = await fetch(`${BASE_URL}${path}`, {
      redirect: "manual",
      signal: signal(),
    });
    const location = response.headers.get("location") || "";
    const redirectedToLogin = response.status >= 300 && response.status < 400 && location.includes("/login");
    if (!redirectedToLogin) failures.push(`${path}: ${describeHttp(response)}`);
  }
  if (failures.length) throw new Error(`unsigned requests were not gated — ${failures.join("; ")}`);
  return `all ${PROTECTED_PAGES.length} pages still redirect unsigned visitors to /login`;
}

async function checkPublishedChapter() {
  const response = await fetch(`${BASE_URL}${PUBLISHED_CHAPTER}`, {
    headers: { Accept: "text/html" },
    redirect: "manual",
    signal: signal(),
  });
  if (response.status !== 200) throw new Error(describeHttp(response));
  const html = await response.text();
  const heading = new RegExp(`>\\s*${escapeRegExp(PUBLISHED_TITLE)}\\s*<`).test(html);
  if (!heading) throw new Error(`200 but no "${PUBLISHED_TITLE}" heading in the HTML`);
  return `200, "${PUBLISHED_TITLE}" rendered`;
}

async function checkDraftChapter() {
  const response = await fetch(`${BASE_URL}${DRAFT_CHAPTER}`, {
    headers: { Accept: "text/html" },
    redirect: "manual",
    signal: signal(),
  });
  if (response.status !== 404) {
    throw new Error(`expected 404 for a draft chapter, got ${describeHttp(response)}`);
  }
  return "404 as expected";
}

async function checkDraftOnlySubject() {
  const response = await fetch(`${BASE_URL}${DRAFT_ONLY_SUBJECT}`, {
    headers: { Accept: "text/html" },
    redirect: "manual",
    signal: signal(),
  });
  if (response.status !== 200) throw new Error(describeHttp(response));
  const html = await response.text();
  if (!html.includes(DRAFT_ONLY_SUBJECT_NOTICE)) {
    throw new Error(`200 but no "${DRAFT_ONLY_SUBJECT_NOTICE}" notice`);
  }
  const chapterLinks = html.match(
    new RegExp(`href="${escapeRegExp(DRAFT_ONLY_SUBJECT)}/[^"]+"`, "g")
  );
  const count = chapterLinks ? new Set(chapterLinks).size : 0;
  if (count > 0) throw new Error(`200 but ${count} draft chapter link(s) are exposed`);
  return "200, notice shown, 0 chapter links";
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------

async function runCheck(name, fn, { skipped = "" } = {}) {
  if (skipped) {
    record("SKIP", name, skipped);
    return false;
  }
  try {
    record("PASS", name, await fn());
    return true;
  } catch (error) {
    record("FAIL", name, error?.message || String(error));
    return false;
  }
}

async function main() {
  if (process.argv.includes("--help") || process.argv.includes("-h")) {
    print("Target95 production authenticated smoke test (read-only)");
    print("");
    print("Required env: TARGET95_SMOKE_EMAIL, TARGET95_SMOKE_PASSWORD, TARGET95_FIREBASE_API_KEY");
    print("Optional env: TARGET95_BASE_URL (default https://target95.vercel.app)");
    print("              TARGET95_SMOKE_PUBLISHED_CHAPTER, TARGET95_SMOKE_PUBLISHED_TITLE,");
    print("              TARGET95_SMOKE_DRAFT_CHAPTER, TARGET95_SMOKE_DRAFT_ONLY_SUBJECT");
    print("");
    print("Run: node scripts/smoke-prod-auth.mjs");
    return 0;
  }

  const missing = [];
  if (!EMAIL) missing.push("TARGET95_SMOKE_EMAIL");
  if (!PASSWORD) missing.push("TARGET95_SMOKE_PASSWORD");
  if (!API_KEY) missing.push("TARGET95_FIREBASE_API_KEY (or NEXT_PUBLIC_FIREBASE_API_KEY)");

  print("Target95 production authenticated smoke test (read-only)");
  print(`Target:  ${BASE_URL}`);
  print(`Account: ${EMAIL ? redactEmail(EMAIL) : "(not set)"}`);
  print("");

  if (missing.length) {
    print(`CONFIG  Missing required environment variable(s): ${missing.join(", ")}`);
    print("        Nothing was sent to production. Supply the values and run again.");
    return 2;
  }

  let parsed;
  try {
    parsed = new URL(BASE_URL);
  } catch {
    print(`CONFIG  TARGET95_BASE_URL is not a valid URL: ${BASE_URL}`);
    return 2;
  }
  const isLoopback = ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname);
  if (parsed.protocol !== "https:" && !isLoopback) {
    print("CONFIG  Refusing to send credentials over plain HTTP to a non-loopback host.");
    return 2;
  }

  const signedIn = await runCheck("Firebase password sign-in", checkFirebaseSignIn);
  const created = await runCheck(
    "POST /api/auth/session",
    checkSessionCreate,
    { skipped: signedIn ? "" : "no id token" }
  );
  const read = await runCheck(
    "GET /api/auth/session",
    checkSessionRead,
    { skipped: created ? "" : "no session cookie" }
  );

  const authSkip = read ? "" : "no verified session";
  await runCheck("GET /dashboard", () => checkProtectedPage("/dashboard"), { skipped: authSkip });
  await runCheck("GET /practice", () => checkProtectedPage("/practice"), { skipped: authSkip });
  await runCheck("GET /mock-test", () => checkProtectedPage("/mock-test"), { skipped: authSkip });
  await runCheck("Unsigned visitors still gated", checkGatingControl);

  print("");
  await runCheck(`Published chapter ${PUBLISHED_CHAPTER}`, checkPublishedChapter);
  await runCheck(`Draft chapter ${DRAFT_CHAPTER}`, checkDraftChapter);
  await runCheck(`Draft-only subject ${DRAFT_ONLY_SUBJECT}`, checkDraftOnlySubject);

  const passed = results.filter((item) => item.status === "PASS").length;
  const failed = results.filter((item) => item.status === "FAIL");
  const skippedCount = results.filter((item) => item.status === "SKIP").length;

  print("");
  print(
    `Summary: ${passed} passed, ${failed.length} failed, ${skippedCount} skipped` +
      (failed.length ? "" : " — production auth path is healthy")
  );
  if (failed.length) {
    print("Failed checks:");
    for (const item of failed) print(`  - ${item.name}: ${item.detail}`);
    print("");
    print("Next action: fix the first failed check above, then rerun this script.");
  }
  print("");
  print("No application data was written; the session cookie was discarded without revoking tokens.");

  return failed.length ? 1 : 0;
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error) => {
    print(`ERROR  Unexpected failure: ${error?.message || error}`);
    process.exitCode = 1;
  });
