# BoardPrep ICSE + ISC Master Completion Matrix

**Date:** 14 December 2026
**Branch:** `feat/boardprep-icse-isc-completion`
**Base:** `316f7f99` (current `main`, integrated into this feature branch)
**Data source:** `scripts/audit-boardprep-inventory.mjs`, which reads the live content tree and runs `validateChapterRecord` on every registered file. A machine-readable copy is written to `artifacts/boardprep-inventory.json` (not committed).

## How to read the status

| Status | Meaning |
|---|---|
| NOT_STARTED | A subject is registered in `class.json`, but no chapter has a content file. |
| CONTENT_IN_PROGRESS | Some chapters are published and some registered chapters still have no content file. |
| CONTENT_COMPLETE | Every registered chapter has a file and passes the schema. |
| PUBLISHED | Every registered chapter has a file, passes the schema and is visible to students. It does **not** mean the syllabus was checked against a primary CISCE PDF, or that an external subject expert approved it. |
| ACADEMIC_REVIEW_PENDING | Content exists, but subject-teacher academic review and sign-off are outstanding. |
| BLOCKED | A required source or decision is outside this environment. |

## Totals (ICSE + ISC only)

| Metric | Value |
|---|---:|
| Boards | 2 |
| Classes | 4 |
| Registered subjects | 47 |
| Subject registry files present | 21 |
| Registered chapters | 230 |
| Chapters with a content file | 197 |
| Published chapters | 191 |
| Draft chapters with files | 5 |
| Planned chapters | 34 |
| Total questions in file-backed chapters | 3,413 |
| Total MCQs in file-backed chapters | 1,166 |
| Registered chapters without a file | 33 |
| Published questions | 3,289 |
| Published MCQs | 1,122 |
| Chapter files with schema errors | 0 |
| Chapter files on disk with no registry entry | 0 |

The subject table separates published, draft and planned records. Question/MCQ totals in this table include every file-backed chapter, including draft and planned files; published-only totals are shown above.

## Subject matrix

| Board | Class | Subject | Exam year | Syllabus baseline | Registered | Published | Draft | Planned | Questions in files | MCQs in files | Status |
|---|---|---|---:|---|---:|---:|---:|---:|---:|---:|---|
| ICSE | Class IX | English | 2027 | repository-baseline | 19 | 15 | 0 | 4 | 173 | 49 | CONTENT_IN_PROGRESS |
| ICSE | Class IX | History & Civics | 2027 | official-verified | 14 | 14 | 0 | 0 | 168 | 44 | PUBLISHED |
| ICSE | Class IX | Mathematics | 2027 | official-verified | 14 | 14 | 0 | 0 | 372 | 69 | PUBLISHED |
| ICSE | Class IX | Physics | 2027 | official-verified | 9 | 9 | 0 | 0 | 234 | 48 | PUBLISHED |
| ICSE | Class IX | Chemistry | 2027 | official-verified | 6 | 6 | 0 | 0 | 84 | 36 | PUBLISHED |
| ICSE | Class IX | Biology | 2027 | official-verified | 11 | 11 | 0 | 0 | 132 | 66 | PUBLISHED |
| ICSE | Class IX | Geography | 2027 | official-verified | 11 | 11 | 0 | 0 | 131 | 48 | PUBLISHED |
| ICSE | Class IX | Hindi | 2027 | pending | 6 | 6 | 0 | 0 | 40 | 24 | PUBLISHED |
| ICSE | Class IX | Computer Applications | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ICSE | Class X | English | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ICSE | Class X | History & Civics | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ICSE | Class X | Mathematics | 2027 | official-reported | 18 | 18 | 0 | 0 | 396 | 144 | PUBLISHED |
| ICSE | Class X | Physics | 2027 | official-reported | 8 | 8 | 0 | 0 | 176 | 64 | PUBLISHED |
| ICSE | Class X | Chemistry | 2027 | official-reported | 12 | 12 | 0 | 0 | 285 | 96 | PUBLISHED |
| ICSE | Class X | Biology | 2027 | official-reported | 14 | 14 | 0 | 0 | 145 | 60 | PUBLISHED |
| ICSE | Class X | Geography | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ICSE | Class X | Hindi | 2027 | pending | 5 | 5 | 0 | 0 | 33 | 20 | PUBLISHED |
| ICSE | Class X | Computer Applications | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | English | 2027 | official-verified | 5 | 0 | 0 | 5 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Mathematics | 2027 | official-verified | 18 | 17 | 0 | 1 | 252 | 110 | CONTENT_IN_PROGRESS |
| ISC | Class XI | Physics | 2027 | official-verified | 10 | 0 | 0 | 10 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Chemistry | 2027 | official-verified | 9 | 4 | 5 | 0 | 198 | 72 | ACADEMIC_REVIEW_PENDING |
| ISC | Class XI | Biology | 2027 | official-verified | 14 | 0 | 0 | 14 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Geography | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Hindi | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Computer Science | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | History | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Political Science | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Economics | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Accountancy | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Business Studies | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XI | Commerce | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | English | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Mathematics | 2027 | official-reported | 7 | 7 | 0 | 0 | 154 | 56 | PUBLISHED |
| ISC | Class XII | Physics | 2027 | official-reported | 10 | 10 | 0 | 0 | 220 | 80 | PUBLISHED |
| ISC | Class XII | Chemistry | 2027 | official-reported | 10 | 10 | 0 | 0 | 220 | 80 | PUBLISHED |
| ISC | Class XII | Biology | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Hindi | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Commerce | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Economics | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Accountancy | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Business Studies | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Computer Science | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | History | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Political Science | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Psychology | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |
| ISC | Class XII | Sociology | 2027 | pending | 0 | 0 | 0 | 0 | 0 | 0 | NOT_STARTED |

## Per-class roll-up

| Board | Class | Registered subjects | Registered chapters | Published | Draft | Planned | Questions in files | MCQs in files |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| ICSE | IX | 9 | 90 | 86 | 0 | 4 | 1,334 | 384 |
| ICSE | X | 9 | 57 | 57 | 0 | 0 | 1,035 | 384 |
| ISC | XI | 14 | 56 | 21 | 5 | 30 | 450 | 182 |
| ISC | XII | 15 | 27 | 27 | 0 | 0 | 594 | 216 |
| **Total** | | **47** | **230** | **191** | **5** | **34** | **3,413** | **1,166** |

The live inventory contains 230 registered chapters: 191 published, five draft and 34 planned. The 197 file-backed chapters comprise 191 published, five draft and one planned ISC XI Mathematics induction chapter; 33 planned entries have no file. The published bank contains 3,289 questions and 1,122 MCQs. File-backed chapters across all statuses contain 3,413 questions and 1,166 MCQs. The five ISC XI Chemistry drafts account for 110 questions and 38 MCQs; the planned Mathematics induction file contributes 14 questions and six MCQs.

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
| ISC | XI | Chemistry | 4 published + 5 draft | 9 | All nine registered entries are file-backed. The five new chapters have 22 questions each; subject-teacher academic approval remains pending. |
| ISC | XII | Mathematics | 7 | 7 | 154 questions. |
| ISC | XII | Physics | 10 | 10 | Published on 11 December 2026; strict 22-question mix. |
| ISC | XII | Chemistry | 10 | 10 | Published on 11 December 2026; strict 22-question mix. |

## What this matrix does not say

- It does not say that any subject is fully syllabus-verified. Every CISCE PDF request from this environment returned HTTP 403 (geo-block), so no primary source was read here.
- It does not say that any chapter passed an external academic review. Internal checks are recorded in each chapter's `reviewNote`.
- It does not count CBSE subjects. The repository also holds 28 CBSE subjects with no BoardPrep chapter files; they are outside this scope.
- It does not claim copyright clearance. See `docs/audits/boardprep-originality-review.md`.

## Next chapter-level work

Remaining large blocks include ISC XI Physics (10 registered chapters) and Biology (14), plus ISC XI English (5) and ICSE Computer Applications / ICSE X English, History and Geography, which still need syllabus baselines and/or chapter files. ISC XI Chemistry has no remaining planned registry entries: all nine entries have backing files, but five remain drafts pending academic review.


## Latest five-chapter ISC XI Chemistry batch (14 December 2026)

Five new ISC XI Chemistry chapters remain `draft` and are not student-visible. Together they contribute 110 questions (38 MCQs). GitHub Actions run [#1257](https://github.com/adilparsh-code/Target95/actions/runs/49306999623) passed on commit `dfadce5db5426742f9ac6a9fc5b4811637c2fb7f`: academic data validation, strict Chemistry draft audit, live inventory audit, migration validation, chapter and internal-link audits, lint, typecheck, production build, unit tests and Firestore emulator tests. The inventory reported 230 registered chapters, 191 published, five draft, 34 planned, 197 file-backed, 3,413 file-backed questions, zero missing files, zero schema failures and zero orphan files.

The latest Vercel Preview for this commit is Ready: https://target95-r55lnlua5-my-self18.vercel.app. The desktop interactive browser pass was performed on an earlier head (`f888066`): the homepage, Chemistry subject page and four published chapter routes rendered; wrong-answer/retry/correct-answer interactions passed on two chapters; no console errors, failed requests or desktop horizontal overflow were observed. The latest preview homepage and Chemistry subject page also returned HTTP 200. The five draft chapter routes correctly remain unavailable to students. Mobile viewport and touch-interaction QA is still unverified because the browser session could not resize its viewport. No Chemistry teacher has signed off. Keep the five drafts unpublished until mobile QA and subject-teacher review are complete.
