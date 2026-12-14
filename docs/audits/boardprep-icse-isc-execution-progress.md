# BoardPrep ICSE + ISC Execution Progress

**Last updated:** 14 December 2026  
**Branch:** `feat/boardprep-icse-isc-completion`  
**Integrated base:** `main` at `316f7f99`; current feature head is `dfadce5d`.

## Completed batches

| Work | Result |
|---|---|
| ICSE IX Biology | Registered and published 11 file-backed chapters (+132 questions). |
| ISC XII Chemistry | Created the 10-chapter registry and published the 10-chapter bank (+220 questions). |
| ICSE X Physics and Chemistry | Published 8 Physics and 12 Chemistry chapters after strict structural checks. |
| ISC XII Physics | Published 10 chapters after strict checks and numerical spot-checks. |
| ISC XI Chemistry | Four chapters remain published; five additional official registry entries now have complete file-backed draft chapters (22 questions each, 110 total). |
| Quality tooling | Added inventory, strict Chemistry audit and migration validation; CI now runs the live inventory audit. |
| Main integration | Current `main` was integrated into this feature branch; current main is an ancestor and PR mergeability has recovered. |

## Live content inventory

Source: `node scripts/audit-boardprep-inventory.mjs` in GitHub Actions run [#1257](https://github.com/adilparsh-code/Target95/actions/runs/49306999623).

| Metric | Current value |
|---|---:|
| ICSE/ISC registered subjects | 47 |
| Subject registry files present | 21 |
| Registered chapters | 230 |
| Published chapters | 191 |
| Draft chapters | 5 |
| Planned chapters | 34 |
| Chapters with files | 197 |
| Questions across all file-backed chapters | 3,413 |
| MCQs across all file-backed chapters | 1,166 |
| Published questions | 3,289 |
| Published MCQs | 1,122 |
| Missing chapter files | 0 |
| Schema-failing chapter files | 0 |
| Orphan chapter files | 0 |

The 197 file-backed chapters comprise 191 published, five draft and one planned Mathematics induction chapter. Of the 34 planned registry entries, 33 do not yet have chapter files. Inventory question totals include published, draft and planned file-backed content. Published-only totals are shown separately.

## Class-wise roll-up

| Board | Class | Registered chapters | Published | Draft | Planned | File-backed questions | MCQs |
|---|---|---:|---:|---:|---:|---:|---:|
| ICSE | IX | 90 | 86 | 0 | 4 | 1,334 | 384 |
| ICSE | X | 57 | 57 | 0 | 0 | 1,035 | 384 |
| ISC | XI | 56 | 21 | 5 | 30 | 450 | 182 |
| ISC | XII | 27 | 27 | 0 | 0 | 594 | 216 |
| **Total** | | **230** | **191** | **5** | **34** | **3,413** | **1,166** |

## ISC XI Chemistry status

The live Chemistry registry has **nine** entries: four published and five file-backed drafts. There are no remaining planned entries in this subject registry.

Published chapters:
- Mole Concept and Stoichiometry
- Structure of Atom
- Periodic Table and Periodicity
- Chemical Bonding

Draft chapters (22 questions each; 110 questions total):
- Chemical Thermodynamics
- Equilibrium
- Redox Reactions
- Organic Chemistry: Some Basic Principles and Techniques
- Hydrocarbons

The strict audit passes for all nine files. The five new chapters remain `draft`: question structure, answer fields, prompt uniqueness and MCQ key consistency are not the same as a teacher's academic sign-off. Chemistry equations, numerical solutions, syllabus mapping, question quality and figures still require subject-teacher review.

## Latest automated validation

GitHub Actions run [#1257](https://github.com/adilparsh-code/Target95/actions/runs/49306999623) passed on `dfadce5db5426742f9ac6a9fc5b4811637c2fb7f`.

| Check | Result |
|---|---|
| Academic data validation | PASS |
| Strict ISC XI Chemistry draft audit | PASS |
| Live BoardPrep inventory | PASS |
| BoardPrep migration validation | PASS |
| Chapter content audit | PASS |
| Internal-link audit | PASS |
| ESLint | PASS |
| TypeScript typecheck | PASS |
| Production build | PASS |
| Unit tests | PASS — 272 passed, 0 failed |
| Firestore emulator rules tests | PASS |

CI success establishes automated structural, test and build health; it is not a full academic review or a substitute for real-device QA.

## Preview and browser QA

- Latest Vercel Preview for commit `dfadce5` is Ready: https://target95-r55lnlua5-my-self18.vercel.app.
- On earlier head `f888066`, desktop interactive browser checks covered the home page, ISC XI Chemistry subject page and four published Chemistry chapter routes. Wrong-answer, retry and correct-answer flows passed on two chapter routes; no console errors, failed requests or desktop horizontal overflow were observed.
- On the latest preview, the home page and Chemistry subject page returned HTTP 200.
- The five new draft chapters are intentionally absent from the student-facing list; their direct routes remain unavailable while their registry status is `draft`.
- Mobile viewport, touch and mobile overflow QA remain **unverified**. The browser session used for the interactive pass could not resize its viewport.
- The latest interactive desktop pass was not rerun after the last workflow-only commit; the static latest-preview HTTP check passed.

## Remaining release gates

| Priority | Work | Current state |
|---|---|---|
| P1 | Chemistry teacher review of five draft chapters | Pending; no teacher sign-off recorded |
| P1 | Mobile viewport and touch QA | Pending |
| P2 | Latest-head desktop interactive regression after the workflow-only update | Pending |
| P2 | Official CISCE primary-source syllabus cross-check | Limited: CISCE PDF retrieval returned HTTP 403 in this environment |
| P2 | Broader academic and originality/legal review | Human review required |
| P3 | Author ISC XI Physics and Biology content | 10 Physics and 14 Biology registry chapters currently have no content files |

The five ISC XI Chemistry draft chapters must not be published or promoted based only on automated checks. PR #139 remains open; no PR merge, production deployment or chapter publication was performed.
