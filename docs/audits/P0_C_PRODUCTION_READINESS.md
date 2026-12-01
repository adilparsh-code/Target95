# P0-C — Production Readiness

Date: 2026-11-30
Decision: **NOT READY** — server-side hardening is complete and verified, but staging
end-to-end sign-in has not been observed and the deployment's environment scope could
not be audited from this environment.

## What is ready

- Admin SDK initialisation is validated, pinned to the credential's project, and fails
  closed on a project mismatch, with secret-free `FIREBASE_ADMIN_*` diagnostics.
- `POST /api/auth/session` no longer reports a server misconfiguration or outage as a
  rejected credential (503 vs 401), and never mints a cookie for an unverified or
  inactive account.
- `GET /api/auth/session` separates missing/invalid/inactive (401 + clear) from
  unavailable (503, cookie preserved). Unknown failures never grant.
- Logout clears the httpOnly cookie and revokes refresh tokens; a revocation failure
  still clears the cookie.
- `/dashboard` is gated **server-side** on the verified session cookie; the client
  guard is no longer the only protection.
- Server diagnoses reach the login form, and a 5xx no longer destroys a valid Firebase
  session.
- 147/147 tests, typecheck, production build and scoped lint pass on the branch.

## What is not verified (blockers)

1. **Interactive OAuth has not been executed.** No staging test account and no browser
   session against a preview that contains these commits. Items 18–25 of
   `P0_C_AUTH_QA_MATRIX.md` are BLOCKED, not passing.
2. **The named Preview cannot demonstrate the fix.** `target95-fyzjt0a1x-my-self18.vercel.app`
   serves `1bf78993` on `feature/target95-student-whatsapp-bot`. None of the commits on
   `fix/p0-c-authentication-recovery` are deployed anywhere.
3. **Vercel environment scope is unaudited.** This environment has no Vercel CLI, no
   `.vercel` link and no `VERCEL_*`/`FIREBASE_*` variables, so the following remain
   unproven: `FIREBASE_SERVICE_ACCOUNT` present in Production and Preview; correct
   branch scoping; the production service account's `project_id`; that
   `target95-staging` credentials are not reachable from Production.
4. **Branch is 83 commits behind `origin/main`.** The fixes were written on `5a6db14`;
   main already contains a newer `verifyActiveSession` (propagation) which this branch
   now matches. A rebase onto `fbd34178` (or later) is required before a PR, and the
   conflicts must be resolved by keeping this branch's session semantics **plus**
   main's newer account-status code. Do not force-push or drop main's commits.
5. **Repo-wide lint is red** because of three pre-existing untracked scratch files
   (`reauthor-chem.mjs`, `test/next-server-shim.mjs`, `test/shim-debug.mjs`). They are
   not part of this change and must be deleted or ignored by their owner; deleting them
   here is not authorised.
6. **Firestore rules tests were not executed** (emulator + JVM unavailable). No rules
   were modified by this work.

## Production verification checklist (to run after approval)

Configuration (Vercel dashboard, read-only inspection; never paste secrets into chat):

- [ ] Production and Preview both have `FIREBASE_SERVICE_ACCOUNT` at the correct scope.
- [ ] The Production service account's `project_id` equals the Production
      `NEXT_PUBLIC_FIREBASE_PROJECT_ID`.
- [ ] The Preview/staging branch uses the `target95-staging` project on **both** sides,
      and no staging credential is present in Production.
- [ ] `NEXT_PUBLIC_APP_ENV` is `staging` only on the staging branch.
- [ ] Deploy the branch to an **isolated staging Preview** and confirm the build commit
      SHA equals the branch HEAD.

Functional (staging Preview, one authorised test account):

- [ ] `/login` loads; "Continue with Google" opens and completes OAuth.
- [ ] First sign-in creates `users/{uid}` and the session API answers 200 with
      `Set-Cookie: session=…; HttpOnly; SameSite=Strict`.
- [ ] `GET /api/auth/session` returns `authenticated: true` with the expected role.
- [ ] `/dashboard` loads, and a hard refresh keeps the session.
- [ ] Logout returns 200, clears the cookie, and re-entering `/dashboard` redirects to
      `/login`.
- [ ] After logout, the previous cookie is rejected (401) — revocation took effect.
- [ ] `GET /api/auth/session` with no cookie returns 401; `/dashboard` redirects.
- [ ] A deliberately broken `FIREBASE_SERVICE_ACCOUNT` in a scratch Preview returns
      **503** (not 401) and preserves the cookie.
- [ ] Role checks: a student cannot reach `/admin`; admin/teacher paths behave as before.

Only after these pass: open a PR from `fix/p0-c-authentication-recovery` (rebased on
main) into `main`. Merging and any Production deployment require separate explicit
approval.

## Rollback

All changes are additive or behavioural within the auth surface; reverting the branch
returns the previous cookie/session behaviour. No data migration, no rules change and no
Production configuration change was made, so rollback needs no data work.
