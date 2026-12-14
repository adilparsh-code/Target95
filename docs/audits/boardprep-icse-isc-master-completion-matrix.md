# BoardPrep ICSE + ISC Master Completion Matrix

**Date:** 14 December 2026
**Branch:** `feat/boardprep-icse-isc-completion`
**Base:** `e5ca556d` (merge commit of PR #136 on `main`)
**Data source:** `scripts/audit-boardprep-inventory.mjs`, which reads the live content tree and runs `validateChapterRecord` on every registered file. A machine-readable copy is written to `artifacts/boardprep-inventory.json` (not committed).

## How to read the status

| Status | Meaning |
|---|---|
| NOT_STARTED | A subject is registered in `class.json`, but no chapter has a content file. |
| CONTENT_IN_PROGRESS | Some chapters are published and some registered chapters still have no content file. |
| CONTENT_COMPLETE | Every registered chapter has a file and passes the schema. |
| PUBLISHED | Every registered chapter has a file, passes the schema and is visible to students. It does **not** mean the syllabus was checked against a primary CISCE PDF, or that an external subject expert approved it. |
| ACADEMIC_REVIEW_PENDING | Content exists but no review note is recorded. |
| BLOCKED | A required source or decision is outside this environment. |

## Totals (ICSE + ISC only)

| Metric | Value |
|---|---:|
| Boards | 2 |
| Classes | 4 |
| Registered subjects | 47 |
| Subjects with at least one content file | 21 |
| Registered chapters (including placeholders) | 236 |
| Chapters with a content file | 196 |
| Published chapters | 191 |
| Draft chapters with files | 5 |
| Published questions | 3,202 |
| Published MCQs | 1,096 |
| Chapter files with schema errors | 0 |
| Chapter files on disk with no registry entry | 0 |

The first table below counts every registered chapter, including placeholders that have no file. The second table gives the per-class roll-up.

## Subject matrix

| Board | Class | Subject | Exam year | Syllabus baseline | Registered | Published | Planned (no file) | Questions | MCQs | Status |
|---|---|---|---|---|---|---|---:|---:|---:|---:|---|---|
| ICSE | Class IX | English | 2027 | repository-baseline | 19 | 15 | 4 | 173 | 49 | CONTENT_IN_PROGRESS |
| ICSE | Class IX | History & Civics | 2027 | official-verified | 14 | 14 | 0 | 168 | 44 | PUBLISHED |
| ICSE | Class IX | Mathematics | 2027 | official-verified | 14 | 14 | 0 | 372 | 69 | PUBLISHED |
| ICSE | Class IX | Physics | 2027 | official-verified | 9 | 9 | 0 | 234 | 48 | PUBLISHED |
| ICSE | Class IX | Chemistry | 2027 | official-verified | 6 | 6 | 0 | 84 | 36 | PUBLISHED |
| ICSE | Class IX | Biology | 2027 | official-verified | 11 | 11 | 0 | 132 | 66 | PUBLISHED |
| ICSE | Class IX | Geography | 2027 | official-verified | 11 | 11 | 0 | 131 | 48 | PUBLISHED |
| ICSE | Class IX | Hindi | 2027 | pending | 6 | 6 | 0 | 40 | 24 | PUBLISHED |
| ICSE | Class IX | Computer Applications | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ICSE | Class X | English | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ICSE | Class X | History & Civics | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ICSE | Class X | Mathematics | 2027 | official-reported | 18 | 18 | 0 | 396 | 144 | PUBLISHED |
| ICSE | Class X | Physics | 2027 | official-reported | 8 | 8 | 0 | 176 | 64 | PUBLISHED |
| ICSE | Class X | Chemistry | 2027 | official-reported | 12 | 12 | 0 | 264 | 96 | PUBLISHED |
| ICSE | Class X | Biology | 2027 | official-reported | 14 | 14 | 0 | 145 | 60 | PUBLISHED |
| ICSE | Class X | Geography | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ICSE | Class X | Hindi | 2027 | pending | 5 | 5 | 0 | 33 | 20 | PUBLISHED |
| ICSE | Class X | Computer Applications | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | English | 2027 | official-verified | 5 | 0 | 5 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Mathematics | 2027 | official-verified | 18 | 17 | 1 | 252 | 110 | CONTENT_IN_PROGRESS |
| ISC | Class XI | Physics | 2027 | official-verified | 10 | 0 | 10 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Chemistry | 2027 | official-verified | 9 | 4 | 5 | 110 | 38 | CONTENT_IN_PROGRESS |
| ISC | Class XI | Biology | 2027 | official-verified | 14 | 0 | 14 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Geography | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Hindi | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Computer Science | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | History | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Political Science | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Economics | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Accountancy | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Business Studies | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Commerce | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | English | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Mathematics | 2027 | official-reported | 7 | 7 | 0 | 154 | 56 | PUBLISHED |
| ISC | Class XII | Physics | 2027 | official-reported | 10 | 10 | 0 | 220 | 80 | PUBLISHED |
| ISC | Class XII | Chemistry | 2027 | official-reported | 10 | 10 | 0 | 220 | 80 | PUBLISHED |
| ISC | Class XII | Biology | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Hindi | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Commerce | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Economics | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Accountancy | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Business Studies | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Computer Science | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | History | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Political Science | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Psychology | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Sociology | 2027 | pending | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |

## Per-class roll-up

| Board | Class | Registered subjects | Subjects with content | Registered chapters | Published chapters | Questions |
|---|---|---:|---:|---:|---:|---:|
| ICSE | IX | 9 | 8 | 90 | 86 | 1,334 |
| ICSE | X | 9 | 5 | 57 | 57 | 1,014 |
| ISC | XI | 14 | 3 | 62 | 21 | 384 |
| ISC | XII | 15 | 4 | 27 | 27 | 594 |
| **Total** | | **47** | **20** | **236** | **191** | **3,216** |

The 236 registered chapters include all ISC XI registry entries, including the five official Chemistry units added as file-backed drafts. The 196 chapters with files comprise 191 published chapters and five draft chapters; the remaining 40 registered entries have no chapter file. The planned ISC XI Mathematics induction chapter has a file and 14 questions but is not published; its questions are excluded from the validator's 3,202 published-question count. The five ISC XI Chemistry drafts add 110 questions, making 3,312 questions across all file-backed chapters (excluding the 14-question planned Mathematics file from this published/draft subtotal).

## Chapter-level detail for the published banks

Every published chapter passes `validateChapterRecord` and has a backing file. Five additional file-backed ISC XI Chemistry chapters pass strict structural validation but remain drafts. Chapter counts below are from the registry.

| Board | Class | Subject | Chapters | Files | Notes |
|---|---|---|---:|---:|---|
| ICSE | IX | English | 15 published + 4 planned | 15 | Language entries; prescribed literature not yet covered. |
| ICSE | IX | History & Civics | 14 | 14 | Complete registered bank. |
| ICSE | IX | Mathematics | 14 | 14 | 372 questions; reviewed. |
| ICSE | IX | Physics | 9 | 9 | Complete registered bank. |
| ICSE | IX | Chemistry | 6 | 6 | Complete registered bank. |
| ICSE | IX | Biology | 11 | 11 | Registered and published on 11 December 2026. 12 questions each. |
| ICSE | IX | Geography | 11 | 11 | Complete registered bank. |
| ICSE | IX | Hindi | 6 | 6 | Language skills only. |
| ICSE | X | Mathematics | 18 | 18 | 396 questions; strict 22-question mix. |
| ICSE | X | Physics | 8 | 8 | Published on 11 December 2026; strict 22-question mix. |
| ICSE | X | Chemistry | 12 | 12 | Published on 11 December 2026; strict 22-question mix. |
| ICSE | X | Biology | 14 | 14 | Legacy 9-12 question structure. |
| ICSE | X | Hindi | 5 | 5 | Legacy 5-8 question structure. |
| ISC | XI | Mathematics | 17 published + 1 planned | 18 | 252 questions. |
| ISC | XI | Chemistry | 4 published + 5 draft + 6 planned | 9 | Four chapters published; five new official units are file-backed draft chapters, each with 22 practice questions. Academic approval remains pending. |
| ISC | XII | Mathematics | 7 | 7 | 154 questions. |
| ISC | XII | Physics | 10 | 10 | Published on 11 December 2026; strict 22-question mix. |
| ISC | XII | Chemistry | 10 | 10 | Published on 11 December 2026; strict 22-question mix. |

## What this matrix does not say

- It does not say that any subject is fully syllabus-verified. Every CISCE PDF request from this environment returned HTTP 403 (geo-block), so no primary source was read here.
- It does not say that any chapter passed an external academic review. Internal checks are recorded in each chapter's `reviewNote`.
- It does not count CBSE subjects. The repository also holds 28 CBSE subjects with no BoardPrep chapter files; they are outside this scope.
- It does not claim copyright clearance. See `docs/audits/boardprep-originality-review.md`.

## Next chapter-level work

The largest remaining blocks are the ISC XI sciences (Physics 10, Chemistry 14, Biology 14 chapters with no content) and the ICSE Computer Applications / ICSE X English, History and Geography subjects, which have no registered chapters at all. See `docs/audits/boardprep-icse-isc-execution-progress.md` for the next batch.


## Latest five-chapter ISC XI Chemistry batch (14 December 2026)

The five new file-backed Chemistry chapters remain in `draft` status and are not student-visible. Together they contribute 110 draft questions. The latest-head GitHub Actions run `49150522292` passed both jobs: academic data validation, strict ISC XI Chemistry audit, BoardPrep migration validation, chapter audit, internal-link audit, ESLint, typecheck, production build, unit tests, and Firestore emulator rules tests. This CI pass validates repository structure and build/test health; it is not a substitute for a Chemistry teacher's subject-matter sign-off or real-device browser QA.

Vercel deployment check is currently blocked by the project's deployment-per-day resource limit. No successful preview deployment or mobile/desktop browser QA is claimed for this head. Keep the five draft chapters unpublished until those external checks and independent academic review are complete.
