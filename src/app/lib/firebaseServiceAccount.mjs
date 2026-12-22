/**
 * FIREBASE_SERVICE_ACCOUNT parsing and validation — pure, dependency-free.
 * Errors use stable codes and never include credential values.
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

export class FirebaseAdminConfigError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "FirebaseAdminConfigError";
    this.code = code;
  }
}

function unwrapQuotedJson(text) {
  if (text.length < 2 || !text.startsWith('"') || !text.endsWith('"')) return text;
  try {
    const inner = JSON.parse(text);
    if (typeof inner === "string" && inner.trim().startsWith("{")) return inner.trim();
  } catch {
    // Parse the original value below.
  }
  return text;
}

function normalizePrivateKey(value) {
  return value.includes("\\n") ? value.replace(/\\n/g, "\n") : value;
}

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
      "FIREBASE_SERVICE_ACCOUNT must be a JSON object."
    );
  }

  const missing = REQUIRED_SERVICE_ACCOUNT_FIELDS.filter(
    (field) => typeof parsed[field] !== "string" || parsed[field].trim() === ""
  );
  if (missing.length) {
    throw new FirebaseAdminConfigError(
      FIREBASE_ADMIN_ERROR_CODES.INCOMPLETE,
      `FIREBASE_SERVICE_ACCOUNT is missing required field(s): ${missing.join(", ")}.`
    );
  }

  const privateKey = normalizePrivateKey(parsed.private_key);
  if (!PEM_HEADER.test(privateKey) || !PEM_FOOTER.test(privateKey)) {
    throw new FirebaseAdminConfigError(
      FIREBASE_ADMIN_ERROR_CODES.INVALID_PRIVATE_KEY,
      "FIREBASE_SERVICE_ACCOUNT.private_key is not a PEM private key."
    );
  }

  return { ...parsed, private_key: privateKey };
}

export function checkProjectMatch(serviceAccount, expectedProjectId) {
  const expected = typeof expectedProjectId === "string" ? expectedProjectId.trim() : "";
  const actual = typeof serviceAccount?.project_id === "string" ? serviceAccount.project_id.trim() : "";
  if (!expected || !actual || expected === actual) return null;
  return {
    code: FIREBASE_ADMIN_ERROR_CODES.PROJECT_MISMATCH,
    message: `FIREBASE_SERVICE_ACCOUNT belongs to project "${actual}" but the client is configured for project "${expected}".`,
  };
}

export function assertProjectMatch(serviceAccount, expectedProjectId) {
  const mismatch = checkProjectMatch(serviceAccount, expectedProjectId);
  if (mismatch) throw new FirebaseAdminConfigError(mismatch.code, mismatch.message);
}
