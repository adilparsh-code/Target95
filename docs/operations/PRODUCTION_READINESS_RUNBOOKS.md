# Target95 Production Operations — Readiness Audit and Runbooks

**Snapshot:** 21 December 2026  
**Repository baseline:** `main` at `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Status:** Operational runbooks documented; production monitoring and release acceptance criteria are NOT yet evidenced.

This document is an operational aid, not proof that monitoring, alert delivery, backups, recovery objectives, or production controls have been configured.

## 1. Verified baseline and gaps

| Area | Evidence checked | Status |
|---|---|---|
| Sentry / error monitoring | No Sentry dependency or Sentry configuration found in the inspected main tree/package manifest | Not configured / not evidenced |
| Alert destination and owner | No verified alert sink or on-call owner found in repository evidence | Not verified |
| Structured request logging | Existing routes use direct `console` logging; no shared request-context logger found | Not implemented consistently |
| Product analytics | `src/lib/analyticsEvents.js` and analytics pages exist; this is not equivalent to error monitoring or alerting | Partial; provider and privacy inventory required |
| CI validation | `.github/workflows/validate.yml` and `sync-lockfile.yml` exist; validation includes lint, typecheck, data/link checks, build and tests | Implemented |
| Firestore rules regression | Validation workflow runs emulator-based Firestore rules tests | Implemented in CI |
| Preview / Production isolation | No current verified full environment inventory in this repository snapshot | Must verify in Vercel/Firebase consoles |
| Vercel deployment health | On 21 Dec, new Preview builds reported the daily deployment rate limit | External blocker; do not interpret a prior Preview as validation of a new SHA |
| Performance / AI cost baselines | No approved measurements or budget thresholds found in repository evidence | Not measured |
| Load / resilience tests | No complete auth/search/AI load-test evidence found | Not evidenced |

Do not add a monitoring vendor, claim alerts are active, or claim a named incident owner until an administrator verifies and records the real configuration.

## 2. Incident runbooks

### A. Firebase Auth or session outage

1. Confirm the affected deployment URL and exact Git commit SHA.
2. Check Firebase Authentication and Firestore service health in the owning Google Cloud/Firebase project.
3. Check the deployment's configured project ID and presence/format of the server-only `FIREBASE_SERVICE_ACCOUNT` value. Never paste credentials into GitHub issues, logs, chat, or Preview variables.
4. Check recent changes to session verification, account status, revocation and Admin SDK initialization.
5. Treat verification infrastructure failures as unavailable/retryable. Do not convert an outage into mass sign-out, disable users, or weaken session checks.
6. If a code regression is confirmed, roll back to the last known-good Production deployment using the Vercel dashboard and record both old and new deployment SHAs.
7. Re-test sign-in, session refresh, logout, revoked-session denial and inactive-account denial before restoring traffic.

**Do not:** disable revocation checks, bypass active-profile checks, or broaden Firestore rules as an outage workaround.

### B. Firestore quota, index, or availability errors

1. Identify the exact failing route, operation, error code and timestamp.
2. Check Firestore usage/quota metrics and the deployed index state in the correct Firebase project.
3. For a missing index, create the narrow required composite index through reviewed source/configuration and deploy it through the approved Firebase workflow.
4. Review query pagination, limits and per-user scoping before increasing quotas.
5. Preserve fail-closed authorization. Never use permissive rules to work around a query or index error.
6. Re-run emulator rules tests and the affected route's regression suite.

### C. AI provider outage, rate limit, or unexpected spend

1. Confirm whether the failure is local authentication/entitlement, application quota, provider 429, provider 5xx, timeout, or invalid provider output.
2. Preserve the clearly labelled deterministic fallback when available; never present fallback output as AI-generated.
3. Do not retry unboundedly. Keep request/output limits and per-user quotas in force.
4. If provider credentials or spend are suspected compromised, use the provider console to revoke/rotate the key and review billing/usage; never commit a replacement key.
5. Until a global spend ceiling, usage accounting and a tested provider kill switch are implemented, treat AI Tutor as not fully production-cost-controlled.
6. Verify core published learning remains available without the provider.

### D. Incorrect or unsafe published academic content

1. Record the exact URL, chapter/question ID, published content version and Production deployment SHA.
2. Reproduce the defect against the source data; preserve a copy of the prior content for audit.
3. Correct the source in a reviewed branch and add a regression test/validator.
4. Obtain the required academic review for the subject and level; internal automated checks are not external teacher approval.
5. Re-run content validation, unit tests, build and route smoke tests.
6. Use the approved rollback procedure if the defect creates immediate student harm; otherwise publish only after the normal review gate.

### E. Failed or incorrect Vercel deployment

1. Compare the failed deployment SHA with the approved PR head SHA and the last known-good Production SHA.
2. Distinguish a build failure from a platform rate limit. A rate-limited deployment is not a code pass or code failure.
3. Do not promote a Preview deployment to Production merely because an earlier deployment was READY.
4. If Production is affected, select the last known-good Production deployment in Vercel and use the platform's rollback/promote workflow.
5. Record deployment ID, SHA, environment, status and rollback time.
6. Re-run post-deployment smoke tests against the exact resulting Production SHA.

### F. Suspected unauthorized access or data exposure

1. Preserve timestamps, deployment SHA, route, request IDs (if available), and relevant redacted logs. Do not copy tokens, prompts, answer sheets, email addresses or raw student records into an issue.
2. Restrict the affected route or capability using an existing verified server-side control; do not make client-only hiding changes.
3. Ask the authorized Firebase/provider administrator to revoke affected sessions and rotate exposed credentials using the provider console.
4. Review Firebase Auth events, Firestore access, deployment history and provider usage with least-privilege access.
5. Do not delete evidence or run destructive cleanup while the incident is under investigation.
6. Record affected data categories, containment, notification/legal assessment and recovery decision with the designated incident owner.

## 3. Release verification checklist

For every release, record:

- [ ] Approved PR and exact commit SHA.
- [ ] GitHub Actions validation and Firestore rules checks pass on that exact SHA.
- [ ] Vercel deployment is READY in the intended environment and reports the same SHA.
- [ ] Preview and Production use separate Firebase projects and separate secrets; no Production secrets are copied into Preview.
- [ ] Firestore rules and required indexes are checked read-only in the intended project.
- [ ] Auth, core study, search, AI Tutor and mock-test smoke tests pass for the affected scope.
- [ ] Desktop and 390×844 mobile checks are completed with an actual viewport-emulation harness.
- [ ] Rollback target and responsible operator are recorded.
- [ ] Security and academic/legal approvals required by the release scope are attached.

## 4. Work still required to close issue #172

- Select and configure an error-monitoring provider and a real alert destination.
- Name the operational owner and test an alert end-to-end.
- Implement shared request IDs and structured, PII-redacted logs across API routes.
- Add dashboards/alerts for availability, 5xx, auth/session denials, Firestore quotas/index errors, search latency/empty results, AI latency/cost/429/fallback ratio, mock-test submissions and Web Vitals.
- Measure performance and cost baselines; define and enforce budgets.
- Implement and test global AI spend controls and provider circuit-breaker/kill-switch behavior.
- Verify Preview/Production environment isolation directly in provider consoles.
- Run load/resilience tests for auth, search and AI quotas.
- Exercise critical runbooks and record the real operator, timestamps and outcomes.

**Release rule:** This document does not satisfy the issue's alert simulation, performance/cost budgets, runbook exercise, independent security review, or academic sign-off acceptance criteria. Keep issue #172 open until each is evidenced.
