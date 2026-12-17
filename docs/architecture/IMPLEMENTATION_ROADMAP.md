# Target95 Implementation Roadmap and Acceptance Criteria

**Baseline:** Architecture v1.0 PR. This roadmap is ordered by dependencies; no phase is complete by virtue of this plan being written.

| Phase | Priority | Work package | Dependencies | Exit criteria |
|---|---|---|---|---|
| 0 Architecture baseline | Done in this docs branch only | Source-backed architecture, route matrix, API/RBAC/security mapping | Repository audit | Docs reviewed; no production mutation |
| 1 Route/contracts inventory | P0 | Machine-readable route registry and API handler contract test | Phase 0 | All 131 page/layout route files grouped/owned; every API path has auth/schema/error metadata; CI detects drift |
| 2 Auth/RBAC hardening | P0 | Central guards, teacher assignment model, bootstrap/cron/CSRF/redirect tests | Phase 1 | Complete public/student/teacher/admin/non-owner test matrix passes; fail-closed behavior |
| 3 Content/learning contracts | P1 | Canonical chapter/question IDs; unified progress/bookmark/practice/mock interfaces | Phases 1–2 | Counts/parity validated; progress idempotent; server grading; no duplicate sources |
| 4 Search lanes | P1 | Local + academic + external adapters with shared response and privacy filters | Phase 3 | Internal lanes work independently; filters correct; private/unpublished content excluded |
| 5 AI Tutor production hardening | P1 | Quota/cost/timeouts/model config/safety/grounding/golden test set | Phases 2–3 | No browser key; quota race safe; typed errors; reviewed tutor quality |
| 6 Screen UX and accessibility | P1 | Shared layouts, controls, empty/error/loading/offline states | Phases 1–5 interfaces | Desktop + 390×844 QA per high-priority family; keyboard/screen reader checks; no console errors |
| 7 Monitoring/release readiness | P1 | Dashboards, alerting, runbooks, preview/prod parity, rollback | Phases 2–6 | Alert simulation; rollback evidence; exact SHA deployment verification; security/academic sign-offs |
| 8 Privacy and scale | P2 | Retention, account export/deletion, load/performance budgets | Phase 7 | Deletion/export end-to-end; data lifecycle approval; measured performance targets |

## Detailed work breakdown

### P0-1 — Route and API registry
- Generate route manifest from App Router filesystem, retaining dynamic parameter patterns.
- Record audience, public/protected, role, entitlement, canonical URL/noindex, source module, test spec.
- Enumerate every API handler and record methods, auth helper, body schema, persistence targets and response codes.
- Add CI check that changed routes/APIs require registry update.

### P0-2 — Access control
- Ensure every privileged route authorizes before Firestore access.
- Add a teacher assignment model (teacher UID -> assigned board/class/subject/content).
- Enforce assignment check in Firestore rules or server service; default deny.
- Audit bootstrap and scheduled blog/cron endpoints.
- Validate same-origin redirects and CSRF/origin controls.
- Add emulator and API contract tests for all four roles and non-owner access.

### P1-1 — Canonical content and learning
- Define content identity and provenance.
- Make one progress event schema and one practice/mock result schema.
- Align BoardPrep, legacy Java/Python, ISC and CBSE adapters.
- Make result counts derive from the exact filtered list; avoid stale hard-coded counts.
- Keep AI-generated content unpublished until teacher/admin review.

### P1-2 — Search
- Common result type and independent local/academic/external lanes.
- Filters before rank; query privacy and source citations.
- Fallback when external lane unconfigured/unavailable.
- Regression for restored search API and keyboard/focus interaction.

### P1-3 — AI Tutor
- Validate provider model/key per environment; no silent provider fallback.
- Rate and cost limits, bounded concurrency, timeout and cancellation.
- Curated content context, visible source and confidence limitations.
- Golden set approved by subject teacher.

### P1-4 — UX and responsive
- Fix dead controls and duplicated dashboards.
- Standardize page shells, breadcrumb and navigation.
- Test 390×844 and desktop; include keyboard and screen-reader smoke.
- Ensure offline/PWA caching excludes private endpoints.

### P1-5 — Production operations
- Structured telemetry + alerts + runbooks.
- Performance and load baseline.
- exact commit/deployment verification, rollback drill.
- independent security and academic approvals.

## Global definition of done
- Scope and acceptance criteria linked to code/tests.
- CI green on exact head SHA.
- No unresolved P0/P1 finding in the touched scope.
- Security and academic review appropriate to the feature.
- Preview uses exact head SHA; browser QA is evidenced, not inferred.
- Production promotion is separately authorized and verified.
