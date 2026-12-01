# P0-C — Authentication Fix Report

Date: 2026-11-30
Branch: `fix/p0-c-authentication-recovery` (base `5a6db14`; `origin/main` is `fbd34178`, 83 commits ahead)
Not merged, not pushed, not deployed.

## Files changed

### New

| File | Purpose |
| --- | --- |
| `src/app/lib/firebaseServiceAccount.mjs` | Pure parsing/validation of `FIREBASE_SERVICE_ACCOUNT`. Distinct `FIREBASE_ADMIN_*` codes; repairs a twice-escaped `private_key`; rejects non-PEM keys; unwraps one layer of quoting; **`assertProjectMatch` fails closed**. Never logs or returns key material. |
| `test/p0c-auth.test.mjs` | 19 regression tests covering parsing, fail-closed project mismatch, error classification, `readActiveSession`, and `POST`/`GET`/`DELETE` of the session API. |
| `test/support/alias-loader.mjs` | Test-only loader resolving the `@/` alias and substituting the Admin SDK boundary. |
| `test/support/fake-firebase-admin.mjs` | Injectible Admin double (no credentials, deterministic outages). |

### Modified

| File | Change |
| --- | --- |
| `src/app/lib/firebase-admin.js` | Initialises a dedicated named app from the validated service account, pins `projectId` to the credential's project, refuses to start on a project mismatch (`FIREBASE_ADMIN_PROJECT_MISMATCH`), and reports `cert()`/`initializeApp()` failures as `FIREBASE_ADMIN_INIT_FAILED`. |
| `src/lib/accountStatus.mjs` | Adds `INVALID_SESSION_CODES`, `isAuthInfrastructureError`, `SESSION_VALIDITY`, and `readActiveSession` (valid / missing / invalid / inactive / unavailable). `verifyActiveSession` keeps main's contract: known credential rejections return `null`, outages propagate so callers answer 503. |
| `src/app/api/auth/session/route.js` | `POST` answers **503** for configuration/outage failures and keeps 401/403 for genuine credential/account rejections. `GET` distinguishes missing/invalid/inactive (401 + clear cookie) from unavailable (503, **cookie preserved**). Unknown errors never grant. All responses `Cache-Control: no-store`. `DELETE` clears the cookie with the same attributes it was set with and revokes refresh tokens; revocation failure still clears the cookie. Secret-free structured diagnostics. |
| `src/app/lib/server-auth.js` | Optional chaining on `request.cookies`, so a request without a cookie jar is "no session" (401) rather than a thrown `TypeError`. |
| `src/app/dashboard/layout.jsx` | Server-side gate: verifies the httpOnly session cookie against an active profile before rendering any `/dashboard` page; every non-valid outcome redirects to `/login?next=/dashboard`. `dynamic = "force-dynamic"`. |
| `src/context/AuthContext.js` | Session errors are tagged and surfaced verbatim; a 5xx no longer signs the user out of a valid Firebase session. Google profile read/create is separated from OAuth failure and reports its own actionable message. |
| `src/app/api/ai-tutor/route.js` | Build-blocking import repair (relative paths → `@/` aliases). `origin/main` already has this fix; it disappears on rebase. |
| `test/account-status-transition.test.mjs` | Stale assertion synced to `origin/main` (profile-lookup failure now asserts propagation, as main already does). |
| `package.json` | Registers `test/p0c-auth.test.mjs` in `npm test`. |

## Behaviour changes (intentional)

| Situation | Before | After |
| --- | --- | --- |
| `FIREBASE_SERVICE_ACCOUNT` missing/invalid | 401, cookie cleared | 503, cookie preserved, `FIREBASE_ADMIN_*` logged |
| Service account for another project | Silently rejected every session | Admin refuses to initialise (fail closed) |
| Auth/Firestore outage during `GET` | 401 + logout | 503, cookie preserved |
| Expired/revoked/disabled/inactive | 401 + clear | 401 + clear (unchanged) |
| `/dashboard` with no valid session | Client-side redirect after render | Server refuses to render the page |
| 503 during sign-in | Signed out, generic message | Server message shown, Firebase session kept for retry |

## Recovery-branch reconciliation (Phase 0)

`recovery/target95-nov-2026-integration` is **not** integrated and **not** published:
`git ls-remote --heads origin` has no such branch, and the merge-base with `origin/main`
is `fbd34178` — i.e. it sits exactly on current main with 10 commits ahead.

Ported into P0-C (auth surface only): the validated service-account module, the named
Admin app, `FIREBASE_ADMIN_*` codes, infra-vs-credential classification, and the
Admin-config/session-route test strategy.

**Not ported** (left untouched, still unintegrated — out of P0-C scope):

| Commit | Subject |
| --- | --- |
| `6ea356dd` | content(isc-xi): port 63 Class XI chapter banks for five ISC subjects |
| `dd984327` | test: port session availability, ISC XI chemistry and Ace intro tests |
| `134837af` | fix: port session cookie, mock test imports and ISC XII topic routing fixes |
| `e8c6627a` | docs(audit): port November 2026 audit sprint records and inventory tooling |
| `de85d3ae` | merge(integration): reconcile the two conflicting files with origin/main |
| `159015a1` | fix(content): correct a wrong MCQ key and align four ISC XI chapter ids |
| `2cddf9f0` | fix(content): bring the ISC XI banks up to the current content schema |
| `788f1076` | docs(audit): record the recovery integration, PR matrix and computer gap |
| `4f953614` | chore: keep the local recovery snapshots out of version control |
| `0fd6415e` | fix(auth): make an Admin SDK failure diagnosable instead of a 401 |

`dd984327` (session-availability tests) and `134837af` (session-cookie port) are the
recovery commits that would otherwise collide with this work; their auth content is
superseded by the tests and route here, but their content/test-port payload remains
unmerged and needs its own review.

## Tests executed (real results)

| Check | Command | Result |
| --- | --- | --- |
| Unit/integration suite | `npm test` | **PASS** — 147 tests, 147 pass, 0 fail (exit 0) |
| New P0-C suite | `node --test test/p0c-auth.test.mjs` | **PASS** — 19/19 (exit 0) |
| Typecheck | `npm run typecheck` | **PASS** (exit 0) |
| Production build | `npm run build` | **PASS** — "Compiled successfully in 5.4s", 325/325 static pages, `/dashboard` dynamic (exit 0) |
| Lint, changed files only | `npx eslint <11 changed paths>` | **PASS** (exit 0) |
| Lint, whole repo | `npm run lint` | **FAIL** — 3 parse errors, all in pre-existing untracked scratch files (`reauthor-chem.mjs`, `test/next-server-shim.mjs`, `test/shim-debug.mjs`); none are P0-C files |

Firestore rules tests were **NOT RUN**: `npm run test:rules` needs the Firebase
emulator (`npx firebase-tools@14`), which requires a download and a JVM that this
environment does not have.

## Not done, deliberately

No merge to `main`, no deployment, no Production environment change, no Firebase data
change, no weakening of `firestore.rules`, no change to the preview project's
configuration.
