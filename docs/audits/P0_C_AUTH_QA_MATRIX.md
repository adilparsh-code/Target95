# P0-C — Authentication QA Matrix

Legend: **PASS** = executed and observed · **FAIL** = executed and failed · **BLOCKED** = cannot execute here · **NOT RUN** = not attempted.

## A. Server-side authentication (executed)

| # | Scenario | Status | Evidence |
| --- | --- | --- | --- |
| 1 | Valid, verified, active session is accepted (revocation checked) | **PASS** | `GET returns the verified identity with revocation checking on`; `checkRevoked=true` asserted |
| 2 | Missing cookie → 401 | **PASS** | `GET separates a missing cookie (401)…` |
| 3 | Expired session cookie → 401 + cookie cleared | **PASS** | `GET rejects expired, revoked and inactive sessions…` (`auth/session-cookie-expired`) |
| 4 | Revoked session cookie → 401 + cookie cleared | **PASS** | same test (`auth/session-cookie-revoked`) |
| 5 | Disabled Auth user → 401 | **PASS** | `isAuthInfrastructureError…` classification + `auth/user-disabled` → invalid |
| 6 | Unverified email cannot get a session | **PASS** | `POST refuses an unverified email or an inactive profile…` (403, no cookie) |
| 7 | Inactive/missing profile → denied | **PASS** | same test; `readActiveSession` returns `inactive` or `invalid` |
| 8 | Unconfigured/malformed Admin SDK → 503, cookie preserved | **PASS** | `POST reports every Admin SDK configuration failure as 503…` (all 7 codes); `GET separates…` asserts no `Set-Cookie` on 503 |
| 9 | Auth/Firestore outage → 503, never a logout | **PASS** | `POST reports Auth and Firestore outages as 503`; `GET rejects…` (gRPC 14) |
| 10 | Unknown error never grants access | **PASS** | `readActiveSession never grants on an uncertain result` |
| 11 | Valid session mints an httpOnly, SameSite=Strict, 7-day cookie | **PASS** | `POST mints an httpOnly session cookie…` (`HttpOnly`, `SameSite=Strict`, `Max-Age=604800`, `Secure` only in production) |
| 12 | Personalised session responses are not cacheable | **PASS** | `Cache-Control: no-store` asserted on `POST` and `GET` |
| 13 | Logout clears the cookie and revokes refresh tokens | **PASS** | `DELETE clears the cookie and revokes refresh tokens` |
| 14 | Logout still clears the cookie when revocation fails | **PASS** | `DELETE clears the cookie even when revocation fails…` |
| 15 | Service-account project mismatch fails closed | **PASS** | `a project mismatch is detectable and fails closed` |
| 16 | Twice-escaped `private_key` is repaired; non-PEM rejected | **PASS** | `parseServiceAccount repairs…` |
| 17 | Diagnostics never echo key material | **PASS** | assertions in `parseServiceAccount lists only the missing field names` and the mismatch test |

## B. Browser / interactive end-to-end (blocked)

| # | Scenario | Status | Blocker |
| --- | --- | --- | --- |
| 18 | `/login` page loads on the staging Preview | **BLOCKED** | No browser session against Vercel, and the given Preview (`target95-fyzjt0a1x-my-self18.vercel.app`) serves commit `1bf78993` on `feature/target95-student-whatsapp-bot`, which does **not** contain these fixes |
| 19 | "Continue with Google" opens the OAuth popup and completes | **BLOCKED** | Requires an interactive Google account; no authorized staging test account provided |
| 20 | First-time Google user gets a `users/{uid}` profile | **BLOCKED** | Depends on 19; ordering verified by code review only (profile before session in the live provider; rules permit the create) |
| 21 | Session cookie is created in a real browser and `GET` returns authenticated | **BLOCKED** | Depends on 19/20; the server half is PASS (tests 1, 11) |
| 22 | Dashboard opens after login, refresh keeps the session | **BLOCKED** | Depends on 21; the server gate itself is covered by tests 1–3 |
| 23 | Logout in the browser clears the session and re-entry is refused | **BLOCKED** | Server half PASS (13, 14) |
| 24 | Anonymous navigation to `/dashboard` is refused | **PASS (server) / BLOCKED (browser)** | The layout redirect is deterministic given no cookie; not observed in a browser |
| 25 | Role restrictions (student/teacher/admin) remain effective | **PASS (server)** | `requireRole`/`requireAdmin` unchanged; `GET` returns the derived role. No role-change regression introduced |

## C. Vercel configuration audit (Phase 2 — blocked)

| # | Check | Status | Note |
| --- | --- | --- | --- |
| 26 | `FIREBASE_SERVICE_ACCOUNT` present in Production and Preview | **BLOCKED** | No Vercel CLI, no `.vercel` project link, no `VERCEL_*`/`FIREBASE_*` variables in this environment |
| 27 | Variable scope and branch scope correctness | **BLOCKED** | Same |
| 28 | Service-account JSON validity and `project_id` | **BLOCKED** for the deployed value; **PASS** as code | The runtime now validates shape, PEM markers and project match, and refuses to start otherwise (tests 15–17) |
| 29 | Admin SDK initialises in the deployed runtime | **BLOCKED** | Same as 26 |
| 30 | Staging isolated from Production (`target95-staging`, `NEXT_PUBLIC_APP_ENV=staging`) | **BLOCKED** | Cannot read either environment's variables; no cross-environment request made |

## D. Repository-level checks

| Check | Status | Result |
| --- | --- | --- |
| `npm test` | **PASS** | 147/147, exit 0 |
| `npm run typecheck` | **PASS** | exit 0 |
| `npm run build` | **PASS** | exit 0, 325/325 pages |
| `npx eslint` (changed files) | **PASS** | exit 0 |
| `npm run lint` (repo) | **FAIL** | 3 parse errors in pre-existing untracked scratch files; none P0-C |
| `npm run test:rules` (Firestore emulator) | **NOT RUN** | Requires emulator download + JVM, unavailable here |
| Browser click-through (Playwright) | **NOT RUN** | Out of scope without a staging preview carrying these fixes |

## Honest summary

The **server-side** authentication contract is verified by 19 executable tests: identity
is proven server-side, outages are separated from rejections, cookies are only cleared
when the credential really was rejected, and configuration failures are diagnosable and
fail closed. The **interactive** OAuth journey (items 18–25) has **not** been observed in
a browser and is reported as BLOCKED, not as passing.
