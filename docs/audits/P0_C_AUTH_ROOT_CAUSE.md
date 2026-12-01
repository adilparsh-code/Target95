# P0-C — Authentication Root Cause

Date: 2026-11-30
Branch under repair: `fix/p0-c-authentication-recovery` (created at `5a6db14`, 83 commits behind `origin/main` `fbd34178`)
Scope: Google sign-in → Firebase client auth → Firestore profile → Admin verify → session cookie → protected dashboard.

## Method

The flow was traced in the real code, not inferred. Two independent Admin-SDK test
doubles were used so the session route could be executed without credentials
(`test/support/fake-firebase-admin.mjs`, `test/support/alias-loader.mjs`), and every
claim below is reproduced by a test in `test/p0c-auth.test.mjs`.

## Confirmed root cause 1 — a configuration failure was reported as a rejected credential

`POST /api/auth/session` caught every error and answered **401**:

```js
} catch (error) {
  console.error("Session creation failed:", error);
  return NextResponse.json({ success: false, error: "Unable to create a secure session." }, { status: 401 });
}
```

`getAdminAuth()` throws before any token is examined when `FIREBASE_SERVICE_ACCOUNT`
is missing, is not JSON, is incomplete, or carries a twice-escaped `private_key`.
That throw landed in the same catch, so a server misconfiguration was indistinguishable
from an expired or forged token.

On this branch's base, `verifyActiveSession` also swallowed **every** error into `null`:

```js
} catch {
  return null;
}
```

Consequence, which matches the reported symptom exactly:

1. Firebase client sign-in succeeds (Google OAuth is fine).
2. `POST /api/auth/session` fails on Admin initialisation and answers 401.
3. The client signs the user out and shows a generic message.
4. A later `GET /api/auth/session` answers 401 and deletes the cookie.
5. The dashboard bounces to `/login` with no signal about the real cause.

Evidence: `test/p0c-auth.test.mjs` — "POST reports every Admin SDK configuration failure as 503, not 401" and "GET separates a missing cookie (401) from an unconfigured Admin SDK (503)".

**Important baseline finding:** `origin/main` already changed `verifyActiveSession` to
propagate infrastructure errors (`INVALID_SESSION_CODES` + `throw error`), and main's
`test/account-status-transition.test.mjs` asserts that propagation. This branch's copy
was the stale one and has been synced. Main's `POST` still maps every error to 401:
that part of the defect is live on main today.

## Confirmed root cause 2 — the service-account project was never checked

`initializeApp({ credential: cert(serviceAccount) })` inferred its project from the
credential, and nothing compared `service_account.project_id` with
`NEXT_PUBLIC_FIREBASE_PROJECT_ID`. With the staging/production split described in the
brief (`target95-staging`, a separate staging Firebase configuration on the WhatsApp
branch, `NEXT_PUBLIC_APP_ENV=staging`), a service account from one project can be
paired with client configuration from another. Tokens are then minted for project A
and verified against project B, so **every** session is rejected, and nothing in the
logs says why.

There was no fail-closed behaviour and no diagnostic. Evidence: "a project mismatch is
detectable and fails closed".

## Confirmed root cause 3 — the dashboard trusted client-only state

`src/app/dashboard/layout.jsx` rendered `children` unconditionally:

```jsx
export default function DashboardLayout({ children }) {
  return children;
}
```

The only gate was the client component `ProtectedRoute`, which renders the protected
shell and asks the browser to redirect. Server-side nothing checked the httpOnly
session cookie, so protection depended on the client executing correctly.

## Confirmed root cause 4 — server diagnoses were replaced on the way to the login form

`src/context/AuthContext.js` (the provider actually mounted; see below) only surfaced a
server message when it began with the hard-coded prefix `"We could not create a secure
session"`. Messages such as `"This account is not active."` or an outage notice were
discarded and replaced by a generic `getAuthMessage(undefined)` string. Any failure,
including a transient server outage, also called `signOut(auth)`, destroying a valid
Firebase session that could have been retried.

## Latent defect — Google profile created after the session in a dead duplicate provider

`src/app/context/AuthContext.js` calls `createSessionCookie(...)` **before** the
`setDoc` that creates the profile. Because `POST` requires an active `users/{uid}`
profile, a brand-new Google user would be refused (403 "This account is not active.").

This file is **not imported anywhere** in the app (`useAuth` resolves to
`@/context/AuthContext`, imported by 41 modules), so it is not the active cause. It is
recorded as a landmine: wiring it up would break first-time Google sign-up. No change
was made to it.

## Not the cause

- Google OAuth itself, and the client SDK initialisation in
  `src/app/lib/firebase.js` (configuration is guarded by `isFirebaseConfigured`).
- Firestore rules blocking first-time profile creation: `allow create` for
  `users/{userId}` already permits exactly the fields the live provider writes
  (`firestore.rules`, `match /users/{userId}`).
- Session revocation on logout: `DELETE` clears the cookie and revokes refresh tokens.

## Residual risks not fixed here

- Vercel environment scope (Preview vs Production, branch scope, `target95-staging`)
  cannot be inspected from this environment: no Vercel CLI, no `.vercel` project
  directory, no `VERCEL_*`/`FIREBASE_*` variables. Phase 2 stays **BLOCKED**.
- Logout revokes refresh tokens for the whole account, which also ends the user's
  other devices. Kept deliberately: it is what makes a copied cookie unusable after
  logout.
