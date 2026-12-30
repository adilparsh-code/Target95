# Target95 Integration, API, RBAC and Security Matrix

**Baseline:** `main` / `b07b01fe36db51f922e7a2f6e12e3962b68c426a`

## Frontend to service map

| Feature/UI | Client entry | Server/data boundary | Validation required |
|---|---|---|---|
| Identity | `AuthContext.js` | `/api/auth/session`, Firebase Admin | revoked token, disabled profile, role freshness |
| Admin | `src/app/admin/**`, admin hooks | `/api/admin/**`, `adminGuard` | all methods guard first; no IDOR; audit |
| Teacher | `src/app/teacher/**` | Firestore teacher rules/content services | class/subject assignment enforcement |
| AI Tutor | `useAITutor.js`, `src/lib/aiTutor.js` | `POST /api/ai-tutor` | entitlement, transactional quota, prompt privacy and timeout |
| Mock Test | mock-test pages/hooks | `/api/mock-tests/attempts` and submit handler | server question set, timer integrity, idempotent grading |
| Learning progress | progress/study hooks | Firestore `progress` and user subcollections | one progress identity/contract |
| Bookmarks | bookmark hook | Firestore `bookmarks` | owner-only and stable canonical IDs |
| Curriculum | BoardPrep and subject adapters | static/repo files + curated Firestore collections | source provenance and content parity |
| Search | local/academic/web lanes | search API/service adapters (verify actual deployed handlers) | common response type and strict privacy filters |
| Blog | blog pages/admin | blog APIs + scheduled cron | cron auth, editor role, idempotent publish |

## API handler inventory

| Endpoint | Required guard | Main acceptance |
|---|---|---|
| `POST/GET/DELETE /api/auth/session` | Firebase Admin token/session verification | session create/read/revoke and clear cookie |
| `/api/auth/admin/bootstrap` | one-time operator-controlled bootstrap | replay prevented; no public privilege escalation |
| `/api/admin/overview`, `analytics` | admin only | no cross-role leakage |
| `/api/admin/content/[entity]`, `[id]` | admin or narrowly scoped teacher | entity allowlist, schema validation, audit |
| `/api/admin/questions`, `[id]` | admin/editor role | draft/publication/answer visibility |
| `/api/admin/generated-questions`, `[id]` | admin/editor role | AI output draft-only until human approval |
| `/api/admin/ai-generator` | admin | quota and safe prompt handling |
| `/api/admin/mock-tests`, `[id]` | admin | blueprint validation and audit |
| `/api/admin/students`, `[id]` | admin | minimum PII, access audit |
| `POST /api/ai-tutor` | verified session + entitlement | 401/403/429/503 typed results |
| `POST /api/mock-tests/attempts` | verified student session | server creates attempt and chooses question IDs |
| `POST /api/mock-tests/attempts/[id]/submit` | owner + valid in-progress attempt | server grades, prevents replay and cross-user submit |
| Blog admin/generate/publish | admin/editor | auth, schema, review, no duplicate scheduled publish |
| Blog cron/scheduler | secret/cron authorization | replay safety, lock/idempotency and bounded work |

## RBAC matrix

| Action | Public | Student | Teacher | Admin |
|---|---|---|---|---|
| Read published content | Allow | Allow | Allow | Allow |
| Edit own personal profile fields | Deny | Allow | Allow | Allow |
| Read own progress/practice/bookmarks | Deny | Allow | Allow | Allow |
| Read another student profile/progress | Deny | Deny | Assigned scope only | Allow |
| Create student practice attempt | Deny | Own only | Preview only | Preview only |
| Grade mock test | Deny | Deny | Deny | Server/admin-controlled |
| Edit content | Deny | Deny | Assigned draft scope only | Allow |
| Publish content | Deny | Deny | Explicit grant only | Allow |
| Manage roles/status/entitlements | Deny | Deny | Deny | Allow |
| Read AI Tutor | Deny | Entitled own account | Policy-gated | Policy-gated |

## Firestore rules model (current baseline)
- `users/{uid}`: owner/admin read; new self profile must be student; normal users cannot update role/status/disabled/plan.
- `users/{uid}/aiChats`, practice sessions/answers/statistics: active owner scoped.
- `users/{uid}/mockAttempts`: owner/admin read; client writes denied.
- `subjects`, `chapters`, `topics`, `questions`: active users read; `isTeacher()` creates/updates/deletes (admin or teacher).
- `bookmarks`: owner by document userId; client update denied.
- `progress`: constrained owner completion marker; admin update.
- `mockTests`: active users read, admin writes.
- `results`: owner/admin read; client create denied; admin update/delete.
- `leaderboard`: active user read; admin writes.

**Design correction:** teacher access needs assignment-scoped rules or server-mediated writes before broad live teacher access. Current broad teacher helper is not equivalent to “teacher can only edit assigned subject/class”.

## Security tests to add / keep
- unauthenticated, unverified, inactive, disabled, revoked-session, owner, non-owner, student, teacher, admin.
- API 401/403/404/409/429/503 mapping and IDOR cases.
- Role/profile change invalidates or refreshes session authorization.
- CSRF/origin check for cookie-authenticated mutations.
- admin bootstrap replay and cron request authentication.
- mock submit replay, concurrent submission and forged score rejection.
- AI quota race, oversized prompt, provider timeout, unconfigured key and fallback labeling.
- offline cache does not retain authenticated or sensitive responses.
