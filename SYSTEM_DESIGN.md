# Target95 System Architecture & Implementation Specification

**Status:** Architecture baseline v1.0 — documentation and implementation-gap specification  
**Baseline:** `main` commit `b07b01fe36db51f922e7a2f6e12e3962b68c426a`  
**Scope:** Current Next.js application, Firebase-backed identity/data, CISCE/CBSE curriculum, student/teacher/admin workflows, AI Tutor, search, learning and operations.  
**Evidence rule:** “Implemented” means code or rules are present in this baseline; it does not imply production configuration, runtime health, independent security approval, or end-to-end QA. “Gap” means the required evidence/implementation was not established in this repository snapshot.

---

## 1. Executive architecture decision

Target95 should remain a **modular Next.js App Router application with server-enforced application services and Firebase as the identity/document-data platform**. Do not introduce a second backend, new database, queue, or microservice split merely to make the diagram look enterprise-grade.

The present architecture is a **modular monolith**:
- Next.js 16 App Router + React 19 UI and server route handlers.
- Firebase Authentication for identity.
- Firebase Admin SDK for trusted server-side authentication, account checks, and privileged Firestore operations.
- Firestore for profiles, curriculum metadata/content-management data, learner activity, and results.
- Static/repository-backed curriculum and question content remains a first-class read source; do not silently migrate or duplicate it into Firestore.
- Vercel hosts Next.js preview/production deployments and scheduled route invocation.
- AI Tutor calls the OpenAI Responses API from a server route; provider secrets stay server-side.
- Search is a set of distinct local/academic/external lanes and must preserve privacy and source provenance.

### Architecture invariants
1. Public curriculum and learning content must remain readable without forcing account creation, unless a particular feature is explicitly private.
2. All protected mutations and privileged reads must be authorized on the server or by Firestore Security Rules. Client-side role checks are UX only.
3. Role, active/disabled status, email verification, entitlements and ownership are trusted only from verified server-managed state, never request body fields.
4. Content source, board, class, subject, chapter, publication status and question identity must remain traceable.
5. The UI must not claim an AI-generated answer when it showed deterministic fallback guidance.
6. No server-side answer key, grading authority, service account, provider key, student private record or teacher-only material may be exposed in client bundles or public search.
7. No migration, destructive schema change, new paid provider, production secret edit, production deployment or content publication is authorized by this documentation task.
8. Existing route compatibility, BoardPrep integration, student privacy, and current Firebase data must be preserved.

## 2. System context and logical boundaries

```text
Learner / Teacher / Admin / Public Visitor
                 |
                 v
       Next.js App Router (Vercel)
       |       |           |
       |       |           +--> Public content / SEO / curriculum routes
       |       +--------------> Client interaction components and hooks
       +----------------------> Server Route Handlers / Server Auth
                                      |
             +------------------------+------------------------+
             |                        |                        |
             v                        v                        v
      Firebase Admin SDK        Content & Search            AI Tutor
      Auth / Firestore          adapters/services           provider API
             |                        |                        |
             v                        v                        v
      Firestore Rules           Static/repo content       OpenAI Responses
      (client data access)      + academic source lanes   (server only)
             |
             v
      User data, sessions, progress, bookmarks,
      practice answers, mock attempts, results

CI: GitHub Actions -> lockfile / data / links / build / unit tests / Firestore emulator tests
Hosting: Vercel Preview + Production (separate environment configuration)
Monitoring: structured logs, provider failures, rate limits, deploy checks (coverage to verify)
```

### Boundaries
- **Presentation:** `src/app/**`, shared components, Stitch home shell, route layouts.
- **Client state and orchestration:** `src/app/hooks/**`, AuthContext and feature hooks.
- **Domain services:** `src/lib/**` (curriculum, BoardPrep adapters, practice, progress, study, entitlements, AI bridge).
- **HTTP service boundary:** `src/app/api/**/route.js`.
- **Identity/session boundary:** Firebase Auth client + `/api/auth/session` + server-auth helpers.
- **Privileged persistence:** Firebase Admin SDK modules; never import these in client components.
- **Client-authorized persistence:** Firestore Web SDK subject to `firestore.rules`.
- **Content sources:** versioned static content/repository, normalized adapters, and explicitly managed Firestore entities. Maintain one canonical owner per content domain.

## 3. Frontend architecture and screen-by-screen gap analysis

The main-branch tree contains **131 page/layout route files**. This is a route-template inventory, not 131 independently validated screens. Dynamic routes are grouped by their shared template.

| Screen family / routes | Current evidence | Required gap / integration validation |
|---|---|---|
| Home `/`, shared root layout, StitchHomeHub | Home route and global providers exist | Verify every CTA reaches a real route; remove misleading “available” claims; keyboard, 390px mobile and desktop visual QA |
| Public information: about, contact, FAQ, privacy, terms, copyright | Route files exist | Content/legal review, form validation and abuse protection; noindex policy for private/submission states |
| Blog list/category/article | Route templates + blog API/scheduler exist | Editorial approval and publication permissions; ensure scheduled jobs are authenticated and idempotent |
| Auth: login, register, reset, verify-email | Auth routes + Firebase Auth and server session exchange exist | E2E lifecycle: register → verify → login → session → logout/revocation; error states and safe return URL validation |
| Board discovery: ICSE, ISC, CBSE | Board route pages exist | Board/class/subject filters and official syllabus mapping; no dead-end subject cards |
| Curriculum hierarchy: `/learn/[board]/[class]/[subject]/[chapter]` | Shared dynamic hierarchy exists | Canonical chapter identity; correct 404, breadcrumbs, back-navigation and published-only content |
| Java and Python catalogues / chapters / question pages | Route templates and content modules exist | Resolve legacy casing aliases; remove duplicate source-of-truth drift; question count must match rendered list |
| ISC/ICSE subject routes, AI/Robotics, projects and practicals | Multiple class/topic/project templates exist | Per-board coverage matrix, content publication status and consistent question/practical experience |
| CBSE class/subject/unit/project routes | Dynamic pages exist for classes 11/12 and subject codes | Verify subject code mapping, empty states, project ownership and syllabus source |
| Question Bank | Page + layout + hooks and search-related code exist | Verify filters are actually wired to displayed list, query semantics and board/class/subject scoping |
| Practice: home/setup/session/result and Java practice | Routes and practice hooks exist | Session ownership, deterministic question selection, resume safety, scoring parity and result privacy |
| Mock Test: instructions/player/result | UI plus server attempt APIs exist | Server owns selected IDs, timer basis and grading; tamper/replay/expiry tests |
| Study, chapter, learning roadmap | Routes and study modules exist | Single progress contract; consistent chapter IDs and completion idempotency |
| AI Tutor | UI/layout, client bridge and server API exist | Provider config, entitlement/rate-limit, safety, fallback labeling, source grounding, latency/error telemetry |
| Dashboard and student dashboard | Multiple dashboard routes and hooks exist | Pick one canonical student landing contract; avoid divergent progress counters |
| Analytics | Student/admin analytics routes and hooks exist | Define metrics and ownership; no cross-student exposure; aggregation cost and retention |
| Bookmarks, profile, settings, rewards, daily challenge | Routes/hooks exist | Verify every collection path and write permission; validate anti-cheat/server authority for rewards |
| Admin dashboard and modules | 20+ admin route templates and admin API handlers exist | Server authorization for every handler, audit trail, bulk operation validation, pagination, teacher-vs-admin boundary |
| Teacher dashboard/content | Teacher routes and Firestore teacher helper exist | Exact teacher permissions, subject/class assignment scope, review/publish workflow |
| Offline/PWA | Offline page, service worker and install prompts exist | Cache allowlist: never cache authenticated APIs, private learner data or AI responses; stale-cache and logout tests |
| Office/programming-library | Separate content/workspace routes exist | Confirm whether these are independent learning tools or embedded modules; permission and route ownership |
| Feedback, feature request, bug report | Public routes exist | Server-side input validation, rate limiting, spam controls and privacy notice |

### Shared screen contract (required)
Every screen must declare: route owner; audience; auth requirement; role/entitlement; canonical data source; loading/empty/error states; mobile breakpoint behavior; accessibility expectations; analytics event names; SEO/indexing state; navigation entry/exit; and test owner.

### Screen acceptance criteria
- No dead CTA, broken internal link, accidental case-sensitive duplicate, or unexpected 404.
- Desktop and 390×844 viewport tested for each high-traffic template; dynamic routes sampled by template and content type.
- Keyboard-only navigation and visible focus; semantic headings, labels, contrast, reduced motion.
- Loading, no-data, permission-denied, offline, and provider-failure states behave intentionally.
- Authenticated views are noindex and do not leak private page data through metadata, cache, logs, or search.
- Route-to-data contract validates board/class/subject/chapter identity and publication state.

## 4. Backend, services and API mapping

### Current API route inventory (24 route handlers)
| Area | Endpoints / handlers | Intended authority |
|---|---|---|
| Session | `POST/GET/DELETE /api/auth/session` | Firebase Admin verifies ID/session tokens, verified email and active profile; httpOnly cookie |
| Admin bootstrap | `/api/auth/admin/bootstrap` | One-time/controlled admin bootstrap; must remain tightly gated and audited |
| Admin overview/analytics | `/api/admin/overview`, `/api/admin/analytics` | Admin only |
| Admin content | `/api/admin/content/[entity]`, `/[id]` | Admin/authorized teacher by explicit policy; entity allowlist and schema validation |
| Admin questions | `/api/admin/questions`, `/[id]` | Admin/authorized teacher; immutable IDs and publication validation |
| Generated questions | `/api/admin/generated-questions`, `/[id]` | Admin/authorized editor; generated content remains draft until human approval |
| AI generator | `/api/admin/ai-generator` | Admin only; quotas, prompt logs without sensitive data, no auto-publish |
| Admin mock tests | `/api/admin/mock-tests`, `/[id]` | Admin only |
| Admin students | `/api/admin/students`, `/[id]` | Admin only; field minimization and audit record |
| AI Tutor | `POST /api/ai-tutor` | Verified session + entitlement + per-user quota; provider key server-side |
| Mock attempts | `POST /api/mock-tests/attempts`, `POST /api/mock-tests/attempts/[id]/submit` | Verified student session; server selects IDs and grades; student cannot write results |
| Blog | admin articles, generate, publish, cron, daily, scheduler | Separate read/write/cron authorization; scheduler secret and idempotent execution required |

### API design standard (adopt for new or materially changed handlers)
- Versioning: preserve current routes for compatibility; introduce `/api/v1` only when a real breaking contract is necessary.
- Request: JSON with explicit schema, maximum body size, allowlisted fields, bounded strings/arrays, validated enums and IDs.
- Response: stable envelope `{ ok, data, error, requestId }`; do not leak internal stack traces or provider raw responses.
- Status: 400 malformed/invalid, 401 no valid identity, 403 valid identity without permission/entitlement, 404 absent resource, 409 state conflict/idempotency, 422 semantically invalid content, 429 quota, 503 unavailable dependency, 500 unexpected server failure.
- Pagination: cursor-based for Firestore lists; enforce maximum page size.
- Idempotency: required for payment-like/attempt-submit/publish/scheduler actions; retry must not double-grade or double-publish.
- Observability: request ID, route, actor UID hash, role, duration, status, provider latency; never log raw passwords, tokens, prompt secrets, full student PII or answer sheets.
- Caching: public immutable curriculum may be cached by content version; personalized/API responses private/no-store unless proven safe.

## 5. Database and content architecture

### Current persistence map
| Data domain | Observed location | Write authority |
|---|---|---|
| Identity/profile | Firebase Auth + `users/{uid}` | User registration creates constrained student profile; server/admin controls role/status/disabled |
| Student AI history | `users/{uid}/aiChats/{chatId}` | Owner-only read/create/delete; updates denied by current rules |
| Practice sessions/answers/statistics | `users/{uid}/activeSessions`, `practiceSessions`, `practiceAnswers`, `practiceStatistics` | Active verified owner |
| Mock attempts | `users/{uid}/mockAttempts/{attemptId}` | Admin SDK creates/grades; owner/admin read |
| Subjects/chapters/topics/questions | top-level Firestore collections + static/repository-backed content adapters | Teacher/admin rules; publication state must be explicit |
| Bookmarks | `bookmarks/{bookmarkId}` | Owner by `userId`; client update denied |
| Completion progress | `progress/{progressId}` | Owner can create constrained markers/delete own; admin can update |
| Mock tests/results | `mockTests/{id}`, `results/{id}` | Admin manages tests; server grading creates results; admin can adjust |
| Leaderboard | `leaderboard/{id}` | Active users read; admin writes |
| AI quota | `users/{uid}/usage/aiTutor` | Admin SDK transaction |
| Static curriculum/questions | versioned files and BoardPrep schemas/adapters | Git-reviewed content; canonical source must be declared per subject |

### Data modeling rules
- Use Firebase Auth UID as the only user primary identity.
- Include `createdAt`, `updatedAt`, and schema/version fields where appropriate.
- Store ownership on the document and verify it against the authenticated UID; never trust client-supplied owner alone.
- Make Firestore document IDs stable and independent from display titles.
- Use explicit `board`, `class`, `subjectId`, `chapterId`, `topicId`, `contentVersion`, `publicationStatus`, and provenance/source fields for content.
- Keep answer keys and grading inputs in server-readable/private content paths; do not expose them in question catalogue responses before submission.
- Define retention, export and deletion workflows for AI chat, practice, mock tests, and account closure before launch.
- Treat Firestore indexes as versioned infrastructure (`firestore.indexes.json`); index changes need CI/emulator validation and a separate deployment approval.

### Source-of-truth decision
1. Version-controlled canonical academic syllabus and authored chapter content remains the source for static BoardPrep content.
2. Firestore stores operational user data and content-management data intentionally authored/managed there.
3. A content adapter normalizes both into a read model; it must not create two editable copies.
4. Every rendered chapter/question has provenance and stable identity.
5. Migration to a new content store requires a documented parity migration, rollback, counts/checksums and teacher sign-off.

## 6. Authentication, roles and permissions

### Authentication lifecycle
1. Firebase Auth registers/signs in the user.
2. Registration creates a constrained profile with default role `student`; email verification is required.
3. Client exchanges a fresh Firebase ID token at `POST /api/auth/session`.
4. Server verifies revocation, email verification and active profile, then creates a secure httpOnly, sameSite=strict cookie.
5. Protected server routes verify the session again and load trusted role/status/entitlement.
6. Logout deletes cookie and attempts refresh-token revocation.
7. Missing/disabled/inactive profile, revoked session or unavailable validation fails closed.

### Role matrix
| Capability | Public | Student | Teacher | Admin |
|---|---:|---:|---:|---:|
| Read published public curriculum | Yes | Yes | Yes | Yes |
| Create own account/profile | No | Yes | Yes via approved flow | Controlled |
| Read own profile/progress/bookmarks | No | Yes | Yes (own) | As needed/admin |
| Practice and submit own work | No | Yes | Optional preview | Preview |
| Read own mock results | No | Yes | No | Yes |
| Use AI Tutor | No | Entitlement-gated | Explicit entitlement/policy | Admin/test policy |
| Read assigned class/student data | No | No | Assigned scope only (must enforce) | Yes |
| Edit assigned content | No | No | Draft/review scope only (must enforce) | Yes |
| Publish curriculum/questions | No | No | Only with explicit publishing grant | Yes |
| Manage roles, account status, entitlements | No | No | No | Yes |
| Manage platform config and audit records | No | No | No | Yes |

**Important code finding:** Firestore rules currently define `isTeacher()` as active admin OR teacher, and allow teacher-level writes to subjects/chapters/topics/questions. The admin API helper shown in this snapshot is explicitly admin-only. A future teacher workflow must be designed as a separate narrow `requireTeacherForAssignment` capability; do not broaden `adminGuard` or trust role values from the browser.

### Mandatory authorization rules
- Centralize server helpers: `getVerifiedSession`, `requireRole`, `requireAdmin`, `requireTeacherForAssignment`, `requireOwner`.
- Every admin API route must use a shared server guard before reading/writing privileged data.
- Teacher requests must bind teacher UID to assigned class/subject/content IDs.
- Role/status/disabled/plan changes must be server-only and audited.
- Firestore rules deny by default; test each collection with unauthenticated, unverified, inactive, student, teacher, admin, owner and non-owner actors.
- Proxy cookie presence is a navigation gate only; it is not authorization. Current `src/proxy.js` itself documents this limitation.
- Safe redirects must only accept same-origin relative paths; prevent open redirects.
- Revocation and account disablement must be reflected in every privileged request, not only at login.

## 7. AI Tutor and AI content integration

### Current verified design
- Browser calls the internal `POST /api/ai-tutor` route.
- Server verifies user session, checks plan entitlement and Firestore-backed per-user hourly quota.
- Server calls OpenAI Responses API using server-side `OPENAI_API_KEY`; requests structured JSON and sets `store: false`.
- Prompt carries subject, chapter, difficulty and question type; output covers explanation, steps, example, key points, related topics.
- Client bridge distinguishes `source: ai` from deterministic `source: fallback`; unavailable AI is not represented as a real AI response.

### Required production hardening
- Provider/model allowlist and explicit configuration validation; do not assume current model env name/value is valid for every environment.
- Request size, output-token ceiling, timeout, retry budget and circuit-breaker policy.
- Per-account, per-plan and global spend/rate budgets; atomically reserve quota before provider invocation.
- Prompt-injection/data-exfiltration guard: treat user question and retrieved content as untrusted data.
- Curriculum-grounded context must come only from published/authorized content with traceable source IDs.
- Student-safe outputs: no unsupported mark-scheme/date claims, no fabricated execution, clear uncertainty, age-appropriate explanations.
- Moderation/abuse controls, provider failure telemetry and redacted logs.
- No cross-user memory. Student context must be minimized and scoped to their request.
- Teacher/admin review before AI-generated questions or notes become published learning content.

### AI tutor acceptance criteria
- No provider key in client chunks or network response.
- Unauthenticated 401; no entitlement 403; quota 429; provider unconfigured 503; provider failure returns honest typed status.
- Quota concurrency test prevents two simultaneous requests from bypassing limit.
- AI and fallback labels are visibly distinct.
- Golden set across ICSE/ISC/CBSE questions checked by subject teacher for factual correctness and syllabus fit.
- Prompt, model, latency, cost and failure-rate metrics are measured without retaining unnecessary PII.

## 8. Search Engine and learning-module integration

### Search integration model
Keep search lanes independent behind a common server-side adapter:
1. **Local content lane:** indexed published Target95 content, routes, chapters and question metadata.
2. **Academic BoardPrep lane:** normalized board/class/subject/chapter data with strict filters and provenance.
3. **External Web lane:** optional provider-backed results, disabled unless provider and policy are configured.
4. **AI-assisted query interpretation:** optional query rewrite/ranking only; it must not replace deterministic filters or invent citations.

Common result contract:
`{ id, title, snippet, href, board, class, subject, chapter, sourceType, sourceId, published, updatedAt, rank, citations[] }`

Rules:
- Apply board/class/subject/publication/visibility filters before ranking and before returning results.
- Never return private student records, unpublished teacher drafts, admin URLs or answer keys.
- Search results must deep-link to canonical URLs and preserve user-selected filters.
- External lane must return provider attribution and original URL; if unconfigured, expose a clear unavailable state while local lanes continue to work.
- Query logs must avoid raw PII; add opt-out/retention policy.
- Search API should have bounded query length, bounded result count, debouncing/cancellation and rate limits.

### Learning module contract
| Module | Inputs | Outputs / persistence | Integration gap to close |
|---|---|---|---|
| Curriculum navigator | board, class, subject, chapter | canonical route + chapter metadata | one shared route/content identity |
| Theory / notes | published chapter content | viewed/completed markers | content version and completion semantics |
| Question practice | question IDs, difficulty, type | answers, attempts, weak-topic signal | one shared selection/scoring contract |
| Programming practice | language, prompt, constraints | user code/answer and rubric | safe execution strategy; never execute untrusted code in main web process |
| Mock tests | blueprint/config, eligible question IDs | attempt, answer set, server-graded result | server timer/attempt lifecycle and idempotent submit |
| AI Tutor | question + allowed curriculum context | structured tutoring response | citations/grounding and spending guard |
| Bookmarks | stable question/chapter IDs | user-owned saved items | canonical identity across old/new data |
| Progress & revision | completion, performance events | mastery and revision schedule | canonical event model and duplicate prevention |
| Gamification | verified learning events | XP, badges, streak | server authority and anti-cheat |
| Analytics | aggregated learning events | learner/teacher/admin dashboards | privacy, aggregation windows and data minimization |

## 9. Security architecture

### Implemented controls observed
- Firebase ID token verification and revoked-token check at session creation.
- Email verification and server-managed active profile gate.
- Secure httpOnly / sameSite=strict session cookie (secure in production).
- Firebase Admin SDK held in server-only module.
- Firestore user ownership and role rules; student cannot self-promote or edit status/disabled fields.
- Mock attempts/results protected from direct client writes.
- Admin API helper performs server-side admin guard and strips sensitive fields.
- AI Tutor checks verified session, entitlement and transactional per-user quota.
- HTTP hardening headers configured in Next config.
- Firestore emulator rule tests are present in CI.

### Critical review items (verify/fix before release)
1. Proxy only checks cookie presence; server APIs/rules must always validate signature/revocation/status/role.
2. Audit every API handler for guard-first ordering, methods, input validation, IDOR and response field minimization.
3. Confirm teacher write permissions are restricted to assigned scope; current general teacher collection writes are broader than an assignment-specific policy.
4. Validate `/api/auth/admin/bootstrap` one-time gate, replay protection, operator authorization and audit trail.
5. Verify cron endpoints reject unauthenticated external calls and scheduler is idempotent.
6. Add CSRF/origin checks for cookie-authenticated state-changing APIs; SameSite is not the only control.
7. Add safe `next` redirect validation, content security policy review and rate limits for public submissions.
8. Review service worker cache rules for private API data and logout invalidation.
9. Ensure AI prompts/responses and error details never leak provider secrets or sensitive user data.
10. Establish dependency scanning, secret scanning, artifact provenance and independent code review.
11. Define account deletion/export, data retention and incident response.
12. Verify Vercel environment separation and secrets without exposing values in logs or PR comments.

### Security release gates
- No unresolved P0/P1 security finding.
- Firestore emulator matrix passes.
- All privileged APIs have automated 401/403/IDOR tests.
- Admin/teacher bootstrap and role-change paths independently reviewed.
- No secret in repository history, source maps, logs or client bundle.
- Production DB/rules/index state read-only verified before release.

## 10. Scalability, reliability and performance

- **Application:** keep route pages server-rendered by default; use client components only for interactive leaves. Avoid duplicating client-side curriculum payloads.
- **Content:** static/repository content is versioned and CDN-cacheable; use lazy loading and route-level chunking for large question/diagram libraries.
- **Firestore:** paginate, constrain compound queries, add indexes only from measured query plans, avoid unbounded collection reads and hot counter documents.
- **AI:** strict timeouts, per-user and global rate caps, spend ceilings, concurrency-aware quota, provider circuit breaker and deterministic fallback.
- **Search:** start with bounded local/indexed search; add external provider only after privacy, cost and availability design. Use cache for public content and no cache for personalized results.
- **Background work:** existing scheduled blog route is a cron entry; for future long-running jobs use an explicit idempotent job ledger/queue only when workload requires it. Do not add a queue speculatively.
- **Resilience:** graceful degraded state for AI/external search; core published learning should remain available during provider outage.
- **Targets to establish (not current measured SLAs):** p75 public route LCP <2.5s on agreed mobile test profile; p95 local search <700ms; AI request p95 <12s or clear timeout state; server API error rate <1% excluding expected 4xx. Measure before claiming.

## 11. Monitoring, analytics and operations

### Required signals
- Availability: route/API health, build/deploy status, 5xx rate.
- Auth: session creation/verification failures, revoked/disabled account denials, role-denial anomalies.
- Learning: content 404, question render errors, practice submit failures, mock submit conflicts.
- Search: lane latency, empty-result ratio, provider error, filter correctness.
- AI: request volume, token/cost estimate, latency, 401/403/429/5xx, provider configuration, fallback ratio.
- Firestore: read/write volume, transaction retries, denied requests, index errors and quota.
- Frontend: uncaught exceptions, hydration failures, route transition errors, web vitals.
- Security: repeated authorization failures, bootstrap attempts, unusual admin export and rate-limit events.

### Logging policy
Structured JSON with request ID, route, deployment SHA, environment, latency, status and pseudonymous actor key. Exclude access tokens, ID/session cookies, provider keys, passwords, raw student PII, full prompts and answer sheets. Restrict production logs by role and retention.

### Operational runbooks required
- Firebase/Auth outage and session revocation.
- Firestore permission/index/quota failures.
- OpenAI provider outage/limit exhaustion.
- Search provider outage while local lane remains healthy.
- Bad content publication and rollback.
- Vercel bad deployment rollback.
- Suspected student data exposure and incident response.

**Current evidence limitation:** Repository has analytics modules and deployment workflows, but this audit did not verify an end-to-end Sentry/Datadog/Cloud Logging alert path or an operational on-call runbook. Treat observability as partially specified, not complete.

## 12. Deployment and environment architecture

### Environments
| Environment | Purpose | Data/secrets |
|---|---|---|
| Local | Developer iteration | Emulator/demo data; no production service account |
| CI | Deterministic validation | Minimal test-only credentials; Firestore emulator |
| Preview | PR verification | Staging Firebase project and staging AI/provider credentials with strict spend caps |
| Production | Public service | Production Firebase and provider credentials; protected deployment approval |

### Deployment flow
1. Feature branch -> pull request.
2. CI: lockfile dry-run, dependency install, academic data validation, chapter/link audits, build, unit tests, Firestore emulator tests.
3. Vercel Preview for exact PR head SHA.
4. Code review + academic review + security review + desktop/mobile QA.
5. Merge approved PR to main.
6. Production deploy only through protected production workflow/authorized promotion.
7. Post-deploy smoke tests and rollback decision.

### Hard rules
- Preview and Production environment variables are distinct; never copy production secrets into Preview.
- Secrets are never printed or committed.
- Database/rules/index deployment is separate from application deploy and has explicit migration/rollback notes.
- Verify deployment commit SHA matches approved PR head/merge commit.
- No deploy claim based only on a successful GitHub build.
- Vercel Hobby deployment limits must not be bypassed through unintended repeated deployment attempts.

## 13. Architecture gap register and priorities

| ID | Priority | Gap | Exit evidence |
|---|---|---|---|
| A-01 | P0 | Legacy docs conflict with current Firebase/API architecture | Reconciled authoritative docs and links |
| A-02 | P0 | Full route-to-auth and role access matrix not yet proven | Automated route/API authorization inventory + regression |
| A-03 | P0 | Teacher assignment-scope model not established | Explicit schema/rules/API guard and emulator matrix |
| A-04 | P0 | Admin bootstrap + cron endpoint security review | Exact-head security review and tests |
| A-05 | P1 | 131 route templates have no consolidated screen acceptance ledger | Route-family matrix, owners and QA evidence |
| A-06 | P1 | Search lanes and result contract need implementation parity validation | Contract tests per lane and privacy tests |
| A-07 | P1 | AI cost, timeout, concurrency and grounding gates incomplete/unevidenced | Load/quota/golden-set tests and spend limits |
| A-08 | P1 | Canonical curriculum/question source ownership can drift | Registry and migration parity tests |
| A-09 | P1 | Monitoring/alerting/runbooks not verified end-to-end | Live alert test, runbooks and dashboards |
| A-10 | P1 | Real 390×844 and keyboard QA not established across templates | Playwright/device evidence by route family |
| A-11 | P2 | Retention/export/deletion workflow not established | Privacy-reviewed lifecycle implementation |
| A-12 | P2 | Measured performance budgets/SLAs not baselined | Lighthouse/Web Vitals and load-test baseline |

## 14. Implementation roadmap, dependencies and acceptance criteria

### Phase 0 — Architecture baseline (this PR)
**Deliverables:** system architecture, screen gap matrix, API/RBAC/data/security mappings, roadmap and acceptance criteria.  
**Depends on:** repository audit.  
**Acceptance:** source-linked current-state statements; implemented/gap/planned labels; no production mutation.

### Phase 1 — Route and contract inventory (P0)
**Work:** enumerate every page/layout, route protection, APIs, Firestore collections/rules, canonical source. Add machine-readable route inventory and contract tests.  
**Depends on:** Phase 0.  
**Acceptance:** all route families have audience/auth/role/data/SEO/mobile/test metadata; every API has method + guard + schema + error contract; CI checks inventory drift.

### Phase 2 — Identity and RBAC hardening (P0)
**Work:** central server auth helpers; verify revocation/status/role on each server call; teacher assignment policy; bootstrap/cron/CSRF/redirect review.  
**Depends on:** Phase 1.  
**Acceptance:** student cannot escalate, read another student, mutate protected results, or edit unassigned content; admin/teacher/student/public emulator/E2E matrix passes; unauthorized paths fail closed.

### Phase 3 — Content and learning integration (P1)
**Work:** canonical ID registry; static/Firestore adapter contract; unify question filters, learning progress, bookmarks, practice and mock lifecycle.  
**Depends on:** Phase 1 + Phase 2 guards.  
**Acceptance:** no duplicate source of truth; chapter and question counts reconcile; progress idempotent; server authoritative grading; route navigation and filters persist correctly.

### Phase 4 — Search Engine integration (P1)
**Work:** shared result schema, independent local/academic/web lanes, filter-first privacy enforcement, attribution and provider fallback.  
**Depends on:** Phase 3 content identity.  
**Acceptance:** both internal lanes work without external provider; board/class/subject filters are regression tested; no unpublished/private content leaks; provider outage does not break local search.

### Phase 5 — AI Tutor hardening (P1)
**Work:** provider configuration/model allowlist; concurrency-aware quota; spend budget; safety/grounding; timeouts; structured telemetry and teacher golden set.  
**Depends on:** Phase 2 auth + Phase 3 content identity.  
**Acceptance:** 401/403/429/503 semantics pass; no client key; quota cannot be bypassed concurrently; fallback clearly labelled; teacher-reviewed golden set reaches agreed score.

### Phase 6 — Screen UX, accessibility and responsive QA (P1)
**Work:** repair dead controls, align Stitch shell across core route families, improve empty/error/offline/loading states, accessibility.  
**Depends on:** stable route/data contracts.  
**Acceptance:** desktop + 390×844 QA for high-priority templates, keyboard and screen-reader smoke checks, no console/hydration errors, no unexpected horizontal overflow.

### Phase 7 — Observability and production readiness (P1)
**Work:** dashboards, alerting, runbooks, retention, performance budgets, preview/prod parity and rollback.  
**Depends on:** Phases 2–6.  
**Acceptance:** simulated alerts fire, rollback tested, deployment SHA verified, Firebase rules/index state reviewed, independent security and academic approvals recorded.

### Phase 8 — Privacy lifecycle and scale (P2)
**Work:** account export/deletion, retention automation, load/cost testing, data lifecycle review.  
**Depends on:** stable telemetry and ownership contracts.  
**Acceptance:** deletion/export validated end-to-end; retention documented; measured load and performance targets met.

## 15. Definition of Done

A phase is complete only when:
- Code and documentation agree with the exact target commit.
- CI required checks pass on the exact PR head.
- Automated tests cover success, denial, failure and race/retry paths.
- Security/privacy and academic review are recorded where relevant.
- Preview deployment points to the exact PR head SHA and high-priority desktop/mobile QA evidence exists.
- No unresolved P0/P1 issue remains within the phase scope.
- Rollback and operational owner are named.
- Production is not considered complete until protected deployment and post-deploy verification are separately evidenced.

## 16. Source evidence and audit basis

This specification was derived from the `main` tree at `b07b01fe36db51f922e7a2f6e12e3962b68c426a`, including:
- `package.json` — Next.js/React/Firebase dependencies and validation scripts.
- `src/app/**` — 131 page/layout route files at this baseline.
- `src/app/api/**` — 24 API route handlers.
- `src/app/context/AuthContext.js` — Firebase Auth client lifecycle and session exchange.
- `src/app/api/auth/session/route.js` — verified ID token, active-profile checks and httpOnly cookie.
- `src/app/api/admin/_helpers.js` — server-side admin authorization helper.
- `src/app/api/ai-tutor/route.js` and `src/lib/aiTutor.js` — server AI path and explicit client fallback.
- `src/app/api/mock-tests/attempts/route.js` — server-selected questions and Admin SDK attempt creation.
- `src/proxy.js` — protected route prefix gate; cookie presence is not role authorization.
- `firestore.rules` — active verified account, owner, admin/teacher and protected result rules.
- `next.config.mjs`, `firebase.json`, `vercel.json`, `.github/workflows/validate.yml` — hosting headers, Firestore config, cron and CI.

### Known documentation debt
The legacy `PROJECT_CONTEXT.md` describes a static-only app with no backend/auth/database, and `AGENTS.md` names an older Next.js/Firebase-future stack. Those statements conflict with the inspected code at this baseline. They must be reconciled in a follow-up documentation patch; this PR is the new consolidated architecture baseline.
