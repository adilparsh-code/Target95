# Target95 Release Dashboard

**Snapshot date:** 22 December 2026 (IST)  
**Repository:** `adilparsh-code/Target95`  
**Default branch:** `main`  
**Snapshot main HEAD:** `876733541fa62a62cc66a5ede7e8536001a91e62`  
**Release decision:** **NOT READY — release gates remain open**

> This is a manually refreshed evidence-based snapshot, not a live dashboard or proof of production state. Refresh the linked GitHub PRs, Actions, Vercel and Firebase state before making a release decision. Do not infer completion from a merged PR alone.

## Executive status

| Workstream | Evidence as of snapshot | Status | Release implication |
|---|---|---|---|
| Main branch | HEAD includes merge of PR #224 (Web Engine API and keyboard-accessible search dialog) | Current snapshot captured | Verify exact deployed SHA separately |
| Mathematics | PR #215 merged; CI run #1639 reported passing in its PR record | Corrections merged | Independent teacher sign-off and full desktop/mobile QA remain required |
| Mathematics audit trail | PR #202 is draft; PR #199 is draft and reports 594 questions still needing question-level recomputation in its audit scope | In progress | Do not claim all 1,160 questions independently verified |
| English | PR #218 open; GitHub reports merge conflict / not mergeable | Blocked | Resolve conflict, rerun checks and verify 2028 syllabus mapping |
| Accountancy | PR #201 open and mergeable | Review pending | Academic review and CI required before merge/publication |
| Student activity / admin | PR #225 open and mergeable | Review / validation pending | Firestore index, CI and Preview browser verification required |
| Search | PR #224 merged into main | Core API/dialog merged | Learning-module parity/integration and browser QA tracked separately in issue #169 |
| Legal / brand | PR #192 draft, not mergeable | Review pending | Verify contact mailbox, actual data practices, child-data/grievance process and qualified Indian legal review |
| Operations | PR #197 draft | Documentation added | Monitoring/alert delivery, budgets, environment isolation, load/resilience tests and independent review are still open |
| Android | PR #148 draft, not mergeable | Foundation only | Physical-device, auth-flow, policy, branding, security and release-AAB gates remain |
| Responsive/accessibility QA | Issue #171 remains open | Not signed off | Evidence required at desktop and real 390×844 mobile viewport |
| AI Tutor | Issue #170 remains open | Hardening pending | Grounding, quota/concurrency, spend limits, injection tests and teacher-reviewed golden set required |
| Production readiness | Issue #172 remains open | Not signed off | Monitoring, measurable budgets, deployment SHA, rollback and independent reviews required |

## Active pull requests to track

| PR | Scope | Snapshot state | Next action |
|---|---|---|---|
| [#225](https://github.com/adilparsh-code/Target95/pull/225) | Admin student login/activity monitoring | Open, mergeable | Review privacy/security, deploy index in the correct environment, run CI and Preview browser QA |
| [#218](https://github.com/adilparsh-code/Target95/pull/218) | ICSE IX / ISC XI–XII English 2028 updates | Open, merge conflict | Rebase/sync with main, resolve conflict, validate counts and official syllabus alignment |
| [#202](https://github.com/adilparsh-code/Target95/pull/202) | Mathematics question-level ledgers | Draft, mergeable | Reconcile with merged corrections; obtain independent teacher sign-off and finish QA |
| [#199](https://github.com/adilparsh-code/Target95/pull/199) | Mathematics audit reconciliation | Draft, merge conflict | Reconcile/close duplication only after preserving audit evidence and resolving remaining review rows |
| [#201](https://github.com/adilparsh-code/Target95/pull/201) | ISC XI/XII Accountancy 2028 | Open, mergeable | Complete academic review, CI and content/navigation QA |
| [#192](https://github.com/adilparsh-code/Target95/pull/192) | Legal and brand protection pages | Draft, merge conflict | Sync with main; verify factual policy statements and obtain legal review |
| [#197](https://github.com/adilparsh-code/Target95/pull/197) | Production runbooks/readiness documentation | Draft, mergeable | Keep operational acceptance criteria open until controls are tested |
| [#148](https://github.com/adilparsh-code/Target95/pull/148) | Android Capacitor foundation | Draft, merge conflict | Keep draft; complete Android-specific release gates before merge |

**Recently merged:** [PR #224](https://github.com/adilparsh-code/Target95/pull/224) — Web Engine API and keyboard-accessible search dialog. Its merge does not by itself close the broader search integration and parity requirements in [issue #169](https://github.com/adilparsh-code/Target95/issues/169).

## Priority release gates

### P0 — Academic correctness
- [ ] Reconcile Mathematics PRs #199 / #202 against merged correction PR #215.
- [ ] Obtain qualified independent Mathematics teacher approval against the exact reviewed content SHA.
- [ ] Complete the remaining Mathematics question-level recomputation and record reviewer identity/evidence; AI-assisted recomputation is not independent teacher approval.
- [ ] Refresh Biology and Physics class/subject inventories from current repository content; do not reuse stale completion claims.
- [ ] Verify all intended subject content against the applicable official CISCE syllabus and keep unreviewed content unpublished.

### P1 — Product, security and data integrity
- [ ] Complete search parity/integration requirements in issue #169 without exposing answer keys or private data.
- [ ] Review PR #225 student activity collection, admin-only access, retention/privacy wording, Firestore index and rules; validate in Preview.
- [ ] Complete AI Tutor hardening in issue #170: grounding, injection/data-exfiltration tests, concurrency-safe quotas, global spend limits, bounded retries/timeouts and teacher-reviewed golden set.
- [ ] Verify role/ownership/teacher-assignment authorization boundaries (issue #168).

### P2 — Browser, mobile and accessibility QA
- [ ] Complete issue #171 route-family QA with exact commit SHA and retained evidence.
- [ ] Test desktop and actual 390×844 mobile viewport; include keyboard-only operation, focus/escape behavior, touch targets, overflow, loading/error/empty/unauthorized states and console/hydration errors.
- [ ] Verify internal links, redirects, noindex on private routes and service-worker exclusion of authenticated/private responses.

### P3 — Operations, legal and release engineering
- [ ] Complete issue #172: alert delivery test, measured/enforced performance and cost budgets, Preview/Production isolation, load/resilience tests, rollback exercise and independent review.
- [ ] Complete legal/brand review: verified support contact, real data practices, child-data/consent and grievance process; obtain qualified Indian legal review.
- [ ] For Android PR #148, complete physical-device auth/deep-link/network-loss tests, Play policy/privacy review, approved branding and signed AAB gates.
- [ ] Verify exact approved commit SHA in Vercel Production, run post-deploy smoke tests and document rollback readiness.
- [ ] Obtain explicit production release approval; no production promotion is authorized by this dashboard.

## Decision rule

Target95 may be marked **release-ready** only when every applicable P0 and P1 gate is evidenced on the intended release commit, desktop/mobile QA is signed off, operational and legal requirements are reviewed, and the exact deployed SHA is verified. Any unverified item remains **OPEN**, not assumed complete.

## Refresh procedure

1. Refresh open PRs and issues from GitHub; record state, mergeability, latest head SHA and checks.
2. Inspect latest CI runs for the exact PR head / release commit.
3. Verify Vercel Preview and Production deployment SHAs and Firebase index/rules state in their respective consoles.
4. Update this snapshot with evidence links and the refresh timestamp.
5. Never describe a CI pass, merged PR, Preview build or documentation-only change as a Production deployment.

---
*Prepared as a documentation-only release-tracking baseline. No application code, Firebase configuration, production data or deployment was changed.*
