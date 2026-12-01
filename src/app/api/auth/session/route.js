import { getAdminAuth, getAdminDb } from "@/app/lib/firebase-admin";
import {
  SESSION_VALIDITY,
  hasActiveProfile,
  isAuthInfrastructureError,
  readActiveSession,
} from "@/lib/accountStatus.mjs";

const SESSION_MAX_AGE = 7 * 24 * 60 * 60;
const SESSION_EXPIRES_IN = SESSION_MAX_AGE * 1000;

/**
 * Log a diagnosis that identifies the cause without tokens, cookies or keys.
 * `code` is the field that separates a misconfiguration from a rejected user.
 */
function describeAuthError(error) {
  return {
    name: error?.name || "Error",
    code: error?.code ?? null,
    message: String(error?.message || error).slice(0, 300),
  };
}

/** The cookie attributes used for both setting and clearing the session. */
function sessionCookie(value, maxAge) {
  const parts = [
    `session=${value}`,
    "Path=/",
    `Max-Age=${maxAge}`,
    "SameSite=Strict",
    "HttpOnly",
  ];
  if (process.env.NODE_ENV === "production") parts.push("Secure");
  return parts.join("; ");
}

function jsonResponse(body, { status = 200, setCookie } = {}) {
  const headers = {
    "Content-Type": "application/json",
    // Every response here is per-user session state; never cache it.
    "Cache-Control": "no-store",
  };
  if (setCookie) headers["Set-Cookie"] = setCookie;
  return new Response(JSON.stringify(body), { status, headers });
}

export async function POST(request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse({ success: false, error: "Invalid request." }, { status: 400 });
    }

    const body = await request.json();
    const idToken = typeof body?.idToken === "string" ? body.idToken.trim() : "";

    if (!idToken || idToken.length > 12000) {
      return jsonResponse({ success: false, error: "Invalid token." }, { status: 401 });
    }

    const adminAuth = getAdminAuth();
    const decodedToken = await adminAuth.verifyIdToken(idToken, true);

    if (decodedToken.email_verified !== true) {
      return jsonResponse({ success: false, error: "Email verification required." }, { status: 403 });
    }

    // The session is only minted for an account the server can prove is
    // active, using the Admin SDK rather than the client's own profile view.
    if (!(await hasActiveProfile(getAdminDb(), decodedToken.uid))) {
      return jsonResponse({ success: false, error: "This account is not active." }, { status: 403 });
    }

    const sessionCookieValue = await adminAuth.createSessionCookie(idToken, {
      expiresIn: SESSION_EXPIRES_IN,
    });

    return jsonResponse({ success: true }, {
      setCookie: sessionCookie(sessionCookieValue, SESSION_MAX_AGE),
    });
  } catch (error) {
    console.error("Session creation failed:", describeAuthError(error));
    // Server-side configuration and Auth/Firestore outages are 503, not 401:
    // the caller's token was never judged invalid, and reporting a credential
    // failure would sign the user out of a working account. Unknown errors
    // stay fail-closed as 401.
    if (isAuthInfrastructureError(error)) {
      return jsonResponse(
        { success: false, error: "Session service is temporarily unavailable." },
        { status: 503 }
      );
    }
    return jsonResponse({ success: false, error: "Unable to create a secure session." }, { status: 401 });
  }
}

export async function GET(request) {
  const sessionCookieValue = request.cookies?.get?.("session")?.value ?? "";
  const clearedCookie = sessionCookie("", 0);

  if (!sessionCookieValue) {
    return jsonResponse({ authenticated: false }, { status: 401, setCookie: clearedCookie });
  }

  let session;
  try {
    session = await readActiveSession(sessionCookieValue, {
      auth: getAdminAuth(),
      adminDb: getAdminDb(),
    });
  } catch (error) {
    // Admin initialisation itself failed (for example an unconfigured or
    // mismatched service account). That is an outage, not a bad session.
    console.error("Session validation failed:", describeAuthError(error));
    return jsonResponse({ error: "Session validation is temporarily unavailable." }, { status: 503 });
  }

  if (session.validity === SESSION_VALIDITY.UNAVAILABLE) {
    console.error("Session validation failed:", describeAuthError(session.error));
    // Preserve the cookie: the credential was never rejected.
    return jsonResponse({ error: "Session validation is temporarily unavailable." }, { status: 503 });
  }

  if (session.validity !== SESSION_VALIDITY.VALID) {
    // Expired, revoked, unverified or inactive: the credential really was
    // rejected, so clear it and report unauthenticated.
    return jsonResponse({ authenticated: false }, { status: 401, setCookie: clearedCookie });
  }

  const decodedToken = session.token;
  const isAdmin = decodedToken.admin === true;
  const role = isAdmin ? "admin" : decodedToken.role || "student";

  return jsonResponse({
    authenticated: true,
    user: {
      uid: decodedToken.uid,
      email: decodedToken.email || "",
      emailVerified: true,
      role,
      isAdmin,
    },
  });
}

export async function DELETE(request) {
  const sessionCookieValue = request.cookies?.get?.("session")?.value ?? "";
  const response = jsonResponse({ success: true }, { setCookie: sessionCookie("", 0) });

  if (sessionCookieValue) {
    try {
      const decodedToken = await getAdminAuth().verifySessionCookie(sessionCookieValue, false);
      // Revoking refresh tokens invalidates the session cookie server-side too,
      // so a copied cookie cannot outlive an explicit logout.
      await getAdminAuth().revokeRefreshTokens(decodedToken.uid);
    } catch (error) {
      // The browser cookie is cleared regardless; log the cause without it.
      console.warn("Could not revoke session token during logout:", describeAuthError(error));
    }
  }

  return response;
}
