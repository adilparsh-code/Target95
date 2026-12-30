# Target95 Screen-by-Screen Gap Analysis

**Baseline:** `main` / `b07b01fe36db51f922e7a2f6e12e3962b68c426a`  
**Inventory:** 131 App Router page/layout files grouped into route templates. This is not a claim that 131 independent screen QA runs have passed.

## Legend
- **Present:** route/page source exists.
- **Integration gap:** route exists but end-to-end behavior or contract must be verified.
- **Not proven:** this source audit did not establish live staging behavior or responsive/device QA.

## Public and account screens

| Route/template | Audience | Existing code | Gap / acceptance |
|---|---|---|---|
| `/` | Public | StitchHomeHub home | Verify every CTA; mobile/desktop; accessible navigation |
| `/about`, `/contact`, `/faq` | Public | Page templates | Verify contact behavior, content accuracy and spam/rate controls |
| `/privacy`, `/terms`, `/copyright` | Public | Legal pages | Legal review, source/license consistency |
| `/blog`, `/blog/[category]`, `/blog/[category]/[slug]` | Public | Listing/category/article templates | Published-only read, canonical metadata, editorial workflow |
| `/feature-request`, `/feedback`, `/report-bug` | Public/user | Feedback forms | Server validation, rate limiting, privacy and success/error states |
| `/login`, `/register`, `/forgot-password`, `/verify-email` | Public/account | Firebase Auth context + session API | Full auth lifecycle E2E; safe `next` redirect; verification and revocation |
| Root layout | All | Auth/theme/offline/PWA providers | Hydration, provider boundary, offline cache privacy |

## Board and curriculum screens

| Route/template | Audience | Existing code | Gap / acceptance |
|---|---|---|---|
| `/icse`, `/isc`, `/cbse` | Public/learner | Board landing pages | Correct board/class/subject links and current syllabus metadata |
| `/icse/class-ix`, `/icse/class-x` | Learner | ICSE class routes | Chapter inventory, chapter CTA and publication status |
| `/isc/class-xi`, `/isc/class-xii` | Learner | ISC class routes + topic/project/practicals subroutes | Every official topic linked; data integrity and content review |
| `/isc/artificial-intelligence/[classNumber]` + unit/practice | Learner | Dynamic AI curriculum | Unit IDs, practice coverage, answer validation |
| `/icse/robotics-ai`, `/isc/robotics-ai` | Learner | Robotics/AI routes | Board/class labeling, class-specific coverage |
| `/cbse/class/[classNumber]` and subject/unit | Learner | Dynamic CBSE routes | Subject code and unit resolution, empty states |
| CBSE 083/843 project list/detail | Learner | Class 11/12 project templates | Project rubric, ownership, class/subject compatibility |
| `/learn` through chapter hierarchy | Learner | Four dynamic hierarchy levels | Canonical identity, breadcrumbs, route validation and not-found |
| `/Java`, `/Java/[chapter]`, question/[id] | Learner | Uppercase Java canonical route | Confirm lowercase alias redirect/canonical behavior and no casing collision |
| `/java`, `/java/[chapter]`, question/[id] | Learner | Lowercase alias/route files | Ensure redirects are intentional and no duplicate indexable pages |
| `/python`, `/programming-library` | Learner | Catalogue pages | Functional navigation, syllabus and execution safety |
| `/office`, `/office/[appId]`, chapter | Learner | Office-like module templates | Confirm data boundary and deep-link behavior |

## Student learning screens

| Route/template | Audience | Existing code | Gap / acceptance |
|---|---|---|---|
| `/dashboard`, `/student/dashboard` | Student | Dashboard pages/hooks | Choose canonical route; exact progress parity and role gate |
| `/my-learning`, `/study`, `/study/[slug]`, `/roadmap` | Student | Learning and study modules | Shared chapter identity and progress event model |
| `/question-bank` | Student | Page/layout + question hooks | Filters/search must affect rendered results; board/class scoping |
| `/practice`, `/practice/setup`, `/practice/session`, `/practice/result` | Student | Session flow routes | Owner checks, session recovery, score consistency and expiry |
| `/practice/java` | Student | Java practice | Same shared practice contract as generic practice |
| `/mock-test`, instructions/player/result | Student | UI + server attempt APIs | Server-authoritative duration, question set and grading |
| `/ai-tutor` | Student | AI tutor UI/API bridge | Quotas, error/fallback states, teacher golden-set QA |
| `/analytics` | Student | Analytics route/layout | Metric definitions, privacy, loading and empty states |
| `/bookmarks`, `/profile`, `/settings` | Student | Pages/hooks | Ownership, field allowlist and update/delete semantics |
| `/rewards`, `/daily-challenge` | Student | Gamification hooks/pages | Server authority and anti-cheat validation |
| `/offline` | All | Offline page/service worker | No private cache leakage, stale data notice and retry |

## Admin and teacher screens

| Route/template | Audience | Existing code | Gap / acceptance |
|---|---|---|---|
| `/admin`, `/admin/dashboard` | Admin | Admin layouts/pages | Every loader/API must server-authorize |
| `/admin/analytics` | Admin | Analytics page/API | Aggregate-only data, scope, pagination |
| `/admin/subjects`, `chapters`, `content` | Admin/authorized editor | Content screens/API | Entity allowlist, validation, audit log |
| `/admin/questions`, `question-library`, `programming` | Admin/authorized editor | Question screens/API | Stable IDs, answer key security, publish validation |
| `/admin/generated-questions`, `ai-generator` | Admin/editor | Generation pages/APIs | Human review required before publication |
| `/admin/mock-tests` | Admin | Mock test pages/API | Server-side blueprint integrity and audit |
| `/admin/students`, `/admin/students/[id]` | Admin | Student management pages/API | Least-privilege PII view, audit access |
| `/admin/teachers`, detail | Admin | Teacher management pages/API | Server-only role assignment, assigned-scope model |
| `/admin/blog`, `/admin/study-notes`, settings | Admin | Admin modules | Publish guard, preview, audit, safe config changes |
| `/teacher`, `/teacher/content` | Teacher | Teacher landing/content route | Current rules grant teacher writes to broad content collections; implement class/subject assignment enforcement before wider teacher rollout |

## Cross-screen audit checklist

For each template, record: [ ] route access; [ ] role and entitlement; [ ] canonical source; [ ] loading; [ ] empty; [ ] error; [ ] offline; [ ] keyboard; [ ] screen-reader labels; [ ] 390×844; [ ] desktop; [ ] no console/hydration error; [ ] no unintended horizontal overflow; [ ] links; [ ] analytics; [ ] noindex/canonical; [ ] content correctness.

## Highest-priority screen fixes

1. Auth flows and all protected route/API boundaries.
2. Student dashboard duplication and canonical resume-progress contract.
3. Question Bank filters/search integration.
4. Practice + mock-test attempt lifecycle and result privacy.
5. Teacher content assignment scope and review/publish flow.
6. Local/academic search lanes and filter persistence.
7. 390×844/mobile accessibility across shared route templates.
8. Offline/service-worker cache allowlist.
