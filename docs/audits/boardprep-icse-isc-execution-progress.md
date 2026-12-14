# BoardPrep ICSE + ISC Execution Progress

**Last updated:** 14 December 2026
**Branch:** `feat/boardprep-icse-isc-completion`
**Base:** `e5ca556d` (`main` after PR #136)

## Batch 1-2 summary

| Batch | Work | Result |
|---|---|---|
| Baseline | Read repository, registries, validators, audit reports and content tree | 47 ICSE/ISC subjects, 236 registered chapters, 136 published at the start |
| Batch 1 | Registered the 11 ICSE IX Biology chapter files that the registry listed without a `file` path, and published them after schema and duplicate checks | +11 chapters, +132 questions |
| Batch 1 | Built the missing ISC XII Chemistry registry (10 chapters), published the bank and corrected the syllabus baseline from `pending` to `official-reported` with the 403 limitation | +10 chapters, +220 questions |
| Batch 1 | Published the ICSE X Physics and ICSE X Chemistry banks, which already passed the strict 22-question check but were marked planned | +20 chapters, +440 questions |
| Batch 2 | Published the ISC XII Physics bank after strict checks and a numerical spot-check | +10 chapters, +220 questions |
| Batch 2 | Wrote and published a new ISC XI Chemistry chapter, Structure of Atom (22 questions, 4 lessons, 3 figures, 7 learning outcomes) | +1 chapter, +22 questions |
| Fix | Removed a duplicate prompt across the haloalkanes and alcohols chapters | 1 defect fixed |
| Docs | Completion matrix, syllabus coverage, originality review, question-bank report and this progress file | 5 documents |

Published chapters rose from **136 to 188**. Published questions rose from **2,168 to 3,202**.

## Progress metrics

There is no official CISCE topic count in the repository, so topic percentages are not reported. A made-up denominator would be misleading.

| Metric | Required | Completed | Pending | Progress |
|---|---:|---:|---:|---:|
| Subjects inventoried | 47 | 47 | 0 | 100% |
| Subjects with at least one published chapter | 47 | 20 | 27 | 43% |
| Registered chapters with a content file | 236 | 189 | 47 | 80% |
| Registered chapters published | 236 | 188 | 48 | 80% |
| Published chapters with a recorded review note | 188 | 108 | 80 | 57% |
| Published questions | No official target | 3,202 | n/a | n/a |
| Syllabus topics mapped to a section | Not extracted (source blocked) | 0 | All | 0% verified |
| Originality review | 188 published chapters | Sampling only | Legal review | See originality report |
| Student-facing QA | Representative routes | 8 routes HTTP-checked, 1 chapter fully interacted with | Remaining subjects | Partial |

## Board-wise status

| Board | Class | Subjects | Published chapters | Questions | Status |
|---|---|---:|---:|---:|---|
| ICSE | IX | 9 | 86 | 1,334 | Strong science and maths coverage; Computer Applications not started |
| ICSE | X | 9 | 57 | 1,014 | Science, maths and biology published; English, History, Geography and Computer Applications not started |
| ISC | XI | 14 | 18 | 274 | Mathematics mostly done; Chemistry started; Physics and Biology registry only |
| ISC | XII | 15 | 27 | 594 | Mathematics, Physics and Chemistry published; other subjects not started |

## Validation

| Check | Result | Evidence |
|---|---|---|
| `npm run validate:boardprep` | PASS | `{"boards":3,"classes":6,"subjects":75,"chapters":188,"questions":3202}`; 188 published + 1 planned file-backed chapter; 0 unregistered files |
| `npm run validate:data` | PASS | exit 0 |
| `npm run audit:math` | PASS | "publication, review limits, notation and MCQ keys are consistent" |
| `npm test` | PASS | 271 tests, 268 pass, 3 skipped, 0 fail |
| `npm run lint` | PASS | exit 0 |
| `npm run typecheck` | PASS | exit 0 |
| `npm run build` | PASS | exit 0, production build |
| Browser QA | PARTIAL | Production build served on the chat preview port. `/learn/isc/class-11/chemistry/structure-of-atom` rendered with learning outcomes, 4 lessons, 3 figure descriptions, 22 practice questions and superscript powers. MCQ correct, incorrect and Try again states worked at 390 px with no console errors and no horizontal overflow. Subject page listed the chapter. Eight other routes returned HTTP 200. |
| Browser QA on every published subject | NOT DONE | Not claimed. |

## Remaining work, by priority

| Priority | Work | Blocker |
|---|---|---|
| P1 | Author the 14 remaining ISC XI Chemistry chapters | Content volume; each needs 22 questions and a review note |
| P1 | Author the 10 ISC XI Physics chapters and 14 ISC XI Biology chapters | No content files exist |
| P1 | Add ICSE IX and X Computer Applications banks | No registry chapters or baseline units recorded |
| P1 | Add ICSE X English, History & Civics and Geography | No registry chapters or baseline units recorded |
| P2 | Map official CISCE topics to chapter sections | CISCE PDFs return HTTP 403 from this network |
| P2 | Independent academic review of the 80 published chapters without a review note | Needs a subject expert |
| P2 | Originality/legal review | Needs a human or legal reviewer |
| P2 | Browser QA across all four classes | Time; the harness works |
| P3 | ISC XII Biology and the ISC commerce/humanities subjects | No content files |

## Next execution batch

1. ISC XI Chemistry: write **Mole Concept and Stoichiometry** and **Periodic Table and Periodicity**, register and publish each with 22 questions.
2. ISC XI Physics: write **Physical World and Measurement** and **Kinematics**.
3. Add registry baseline records for ICSE IX/X Computer Applications so chapter work can start without inventing units.
4. Re-run the full check set and extend the browser QA to one chapter in each newly published subject.

Work stays on the feature branch. It is not merged and not deployed.


## ISC XI Chemistry — current reconciliation (14 December 2026)

The live Chemistry registry contains **15 chapter entries**, not 14. Four entries are published with backing files (Mole Concept and Stoichiometry; Structure of Atom; Periodic Table and Periodicity; Chemical Bonding). Five additional entries are now file-backed draft chapters (Chemical Thermodynamics; Equilibrium; Redox Reactions; Organic Chemistry: Some Basic Principles and Techniques; Hydrocarbons). **Six entries remain planned with no chapter files**:

- States of Matter
- Hydrogen
- s-Block Elements
- p-Block Elements: Groups 13 and 14
- Transition Elements
- Alcohols, Phenols and Ethers
- Aldehydes, Ketones and Carboxylic Acids

The earlier “14 remaining” statement is superseded by this registry-derived count. Five new files now provide 110 draft practice questions. The latest strict chemistry audit passes, but the new content remains in draft pending a Chemistry teacher's sign-off. Do not promote the new files to published based solely on automated checks.


## Latest five-chapter batch and verification (14 December 2026)

Five new ISC XI Chemistry chapters are registered, file-backed and left in `draft`. Each contains 22 questions (110 total). Question IDs and prompts are distinct within each file; required answer/explanation fields and MCQ answer-key consistency pass remote file inspection. Targeted editorial fixes clarified three applied-answer prompts and removed stale MCQ-only fields from two short-answer records.

The strict audit initially caught those stale fields; after correction, latest-head GitHub Actions run `49150522292` completed successfully. Both jobs passed. The validate job included dependency installation, academic data validation, the strict ISC XI Chemistry draft audit, BoardPrep migration validation, chapter-content audit, internal-link audit, lint, typecheck, production build and unit tests. The Firestore rules emulator job also passed.

Vercel preview deployment is blocked by the deployment-per-day quota. Real mobile/desktop browser QA and independent Chemistry-teacher academic approval are outstanding. This report does not declare the five chapters published or release-ready.
