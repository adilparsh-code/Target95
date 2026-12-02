/**
 * Synthetic Firebase Admin SDK boundary for the session/authorization tests.
 *
 * test/support/alias-loader.mjs rewrites `@/app/lib/firebase-admin` to this
 * module so routes can be imported without credentials. The mutable `state`
 * object is shared by reference with the test file, so resets and error
 * injection are visible to the already-imported route handlers.
 */

export const state = {
  token: null,
  profile: null,
  lookupError: null,
  verifyError: null,
  profileReads: 0,
  verifications: [],
  // Session-creation surface (POST /api/auth/session).
  initError: null,
  idTokenError: null,
  createSessionError: null,
  sessionCookie: "fake-session-cookie",
  idTokenVerifications: [],
  createdCookies: [],
  revokedUids: [],
  revokeError: null,
};

export function resetState() {
  state.token = { uid: "student", email_verified: true };
  state.profile = { status: "active", disabled: false };
  state.lookupError = null;
  state.verifyError = null;
  state.profileReads = 0;
  state.verifications = [];
  state.initError = null;
  state.idTokenError = null;
  state.createSessionError = null;
  state.sessionCookie = "fake-session-cookie";
  state.idTokenVerifications = [];
  state.createdCookies = [];
  state.revokedUids = [];
  state.revokeError = null;
}

/** Mirrors the real getAdminAuth(): a configuration failure throws here too. */
export function getAdminAuth() {
  if (state.initError) throw state.initError;
  return {
    verifySessionCookie: async (cookie, checkRevoked) => {
      state.verifications.push({ cookie, checkRevoked });
      if (state.verifyError) throw state.verifyError;
      return state.token;
    },
    verifyIdToken: async (idToken, checkRevoked) => {
      state.idTokenVerifications.push({ idToken, checkRevoked });
      if (state.idTokenError) throw state.idTokenError;
      return state.token;
    },
    createSessionCookie: async (idToken, options) => {
      state.createdCookies.push({ idToken, options });
      if (state.createSessionError) throw state.createSessionError;
      return state.sessionCookie;
    },
    revokeRefreshTokens: async (uid) => {
      state.revokedUids.push(uid);
      if (state.revokeError) throw state.revokeError;
    },
  };
}

export function getAdminDb() {
  if (state.initError) throw state.initError;
  return {
    collection: () => ({
      doc: () => ({
        get: async () => {
          state.profileReads += 1;
          if (state.lookupError) throw state.lookupError;
          return { exists: state.profile !== null, data: () => state.profile };
        },
      }),
    }),
  };
}
