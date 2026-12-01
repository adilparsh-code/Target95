/**
 * FIREBASE_SERVICE_ACCOUNT parsing and validation — pure, dependency-free.
 *
 * The Admin SDK is initialised lazily from one environment variable. When that
 * variable is absent, malformed, incomplete or carries a wrongly escaped
 * private key, `cert()` throws an opaque error from deep inside the SDK and the
 * only symptom is a generic failure on every authenticated route. This module
 * keeps that configuration surface testable and gives each failure a stable,
 * secret-free code so a production log line identifies the cause on its own.
 *
 * Nothing here logs, returns or embeds key material: messages name fields only.
 */

export const FIREBASE_ADMIN_ERROR_CODES = Object.freeze({
  MISSING_CONFIG: "FIREBASE_ADMIN_MISSING_CONFIG",
  INVALID_JSON: "FIREBASE_ADMIN_INVALID_JSON",
  INVALID_SHAPE: "FIREBASE_ADMIN_INVALID_SHAPE",
  INCOMPLETE: "FIREBASE_ADMIN_INCOMPLETE",
  INVALID_PRIVATE_KEY: "FIREBASE_ADMIN_INVALID_PRIVATE_KEY",
  PROJECT_MISMATCH: "FIREBASE_ADMIN_PROJECT_MISMATCH",
  INIT_FAILED: "FIREBASE_ADMIN_INIT_FAILED",
});

export const REQUIRED_SERVICE_ACCOUNT_FIELDS = Object.freeze([
  "project_id",
  "client_email",
  "private_key",
]);

const PEM_HEADER = /-----BEGIN (?:RSA )?PRIVATE KEY-----/;
const PEM_FOOTER = /-----END (?:RSA )?PRIVATE KEY-----/;

/** Configuration error carrying a stable code and a message safe to log. */
export class FirebaseAdminConfigError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "FirebaseAdminConfigError";
    this.code = code;
  }
}

/**
 * A value pasted into a dashboard often arrives wrapped in the quotes used to
 * delimit it in .env files. Unwrap one layer of string quoting, but only when
 * the result is still a JSON document, so a legitimate value is never mangled.
 */
function unwrapQuotedJson(text) {
  if (text.length < 2 || !text.startsWith('"') || !text.endsWith('"')) return text;
  try {
    const inner = JSON.parse(text);
    if (typeof inner === "string" && inner.trim().startsWith("{")) return inner.trim();
  } catch {
    // Not a quoted JSON document — fall through to the normal parse.
  }
  return text;
}

/**
 * Repair the private_key newline encoding.
 *
 * A service-account JSON file contains `\n` escapes inside private_key. After
 * JSON.parse those are real newlines. When the value is pasted twice-escaped
 * (`\\n` in the JSON, i.e. the two characters `\` `n` in the parsed string) the
 * key is unusable and `cert()` fails with "Failed to parse private key".
 * Converting literal `\n` sequences is safe: a real PEM key contains no
 * backslash-n sequence of its own.
 */
function normalizePrivateKey(value) {
  return value.includes("\\n") ? value.replace(/\\n/g, "\n") : value;
}

/**
 * Parse and validate the raw FIREBASE_SERVICE_ACCOUNT value.
 *
 * @param {string|undefined|null} raw
 * @returns {{project_id: string, client_email: string, private_key: string, [key: string]: unknown}}
 * @throws {FirebaseAdminConfigError} with a distinguishable `code`
 */
export function parseServiceAccount(raw) {
  if (typeof raw !== "string" || raw.trim() === "") {
    throw new FirebaseAdminConfigError(
      FIREBASE_ADMIN_ERROR_CODES.MISSING_CONFIG,
      "FIREBASE_SERVICE_ACCOUNT is not configured."
    );
  }

  let parsed;
  try {
    parsed = JSON.parse(unwrapQuotedJson(raw.trim()));
  } catch {
    throw new FirebaseAdminConfigError(
      FIREBASE_ADMIN_ERROR_CODES.INVALID_JSON,
      "FIREBASE_SERVICE_ACCOUNT is not valid JSON."
    );
  }

  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new FirebaseAdminConfigError(
      FIREBASE_ADMIN_ERROR_CODES.INVALID_SHAPE,
      "FIREBASE_SERVICE_ACCOUNT must be a JSON object containing the service-account fields."
    );
  }

  const missing = REQUIRED_SERVICE_ACCOUNT_FIELDS.filter(
    (field) => typeof parsed[field] !== "string" || parsed[field].trim() === ""
  );
  if (missing.length > 0) {
    // Field names only — never values.
    throw new FirebaseAdminConfigError(
      FIREBASE_ADMIN_ERROR_CODES.INCOMPLETE,
      `FIREBASE_SERVICE_ACCOUNT is missing required service-account field(s): ${missing.join(", ")}.`
    );
  }

  const privateKey = normalizePrivateKey(parsed.private_key);
  if (!PEM_HEADER.test(privateKey) || !PEM_FOOTER.test(privateKey)) {
    throw new FirebaseAdminConfigError(
      FIREBASE_ADMIN_ERROR_CODES.INVALID_PRIVATE_KEY,
      "FIREBASE_SERVICE_ACCOUNT.private_key is not a PEM private key (expected BEGIN/END PRIVATE KEY markers)."
    );
  }

  return { ...parsed, private_key: privateKey };
}

/**
 * Compare the service account's project with the Firebase project the browser
 * client signs users in against. A mismatch cannot work: the client mints
 * tokens for one project and the Admin SDK verifies them against another, so
 * every session is rejected. Failing to initialise is the only safe outcome —
 * silently verifying against the wrong project would deny every real user and
 * could accept credentials from a project nobody intended to trust here.
 *
 * When either side is unset the check cannot run and returns null: absence of
 * the public client project id is not evidence of a mismatch.
 *
 * @returns {{code: string, message: string}|null}
 */
export function checkProjectMatch(serviceAccount, expectedProjectId) {
  const expected = typeof expectedProjectId === "string" ? expectedProjectId.trim() : "";
  const actual = typeof serviceAccount?.project_id === "string" ? serviceAccount.project_id.trim() : "";
  if (!expected || !actual || expected === actual) return null;
  return {
    // Project ids are public client configuration, so naming them leaks no
    // secret and makes the misconfiguration unambiguous in the log.
    code: FIREBASE_ADMIN_ERROR_CODES.PROJECT_MISMATCH,
    message:
      `FIREBASE_SERVICE_ACCOUNT belongs to project "${actual}" but the client is configured for project "${expected}". ` +
      "Session tokens from one project cannot be verified with another project's admin credentials.",
  };
}

/**
 * Fail-closed variant used by the initialiser: a detectable mismatch must stop
 * Admin initialisation instead of producing a service that rejects every
 * token.
 *
 * @throws {FirebaseAdminConfigError} when both projects are known and differ
 */
export function assertProjectMatch(serviceAccount, expectedProjectId) {
  const mismatch = checkProjectMatch(serviceAccount, expectedProjectId);
  if (mismatch) throw new FirebaseAdminConfigError(mismatch.code, mismatch.message);
}
