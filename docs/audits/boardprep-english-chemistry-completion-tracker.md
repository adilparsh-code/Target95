# BoardPrep — English and Chemistry completion tracker

Date: 12 December 2026. Counts come from the content registries and the chapter files, not from estimates.

## Headline numbers

| Workstream | Subject | Class | Total chapters | Completed | Pending | Questions | Validation | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | English Literature | IX | 11 | 11 | 0 | 63 | Pass | Draft; teacher review pending |
| A | English Literature | X | 11 | 11 | 0 | 84 | Pass | Draft; teacher review pending |
| A | English Language | IX | 11 | 11 | 0 | 165 | Pass | Draft; teacher review pending |
| A | English Language | X | 7 | 7 | 0 | 105 | Pass | Draft; teacher review pending |
| A | **English total** | IX–X | **40** | **40** | **0** | **417** | **Pass** | 1 chapter published, 39 draft |
| B | Chemistry | XI | 15 | 4 | 11 | 88 | Pass | 4 chapters published |
| B | Chemistry | XII | 10 | 10 | 0 | 220 | Pass | 10 chapters published |
| B | **Chemistry total** | XI–XII | **25** | **14** | **11** | **308** | **Pass** | 14 published |
| — | **Combined** | — | **65** | **54** | **11** | **725** | **Pass** | 15 published |

## Progress bars

- English Literature: 22/22 content complete (100%), 1 published (5%).
- English Language: 18/18 content complete (100%), 0 published (0%).
- English overall: 40/40 content complete (100%), 1 published (3%).
- ISC XI Chemistry: 4/15 content complete (27%), 4 published (27%).
- ISC XII Chemistry: 10/10 content complete (100%), 10 published (100%).
- Chemistry overall: 14/25 content complete (56%), 14 published (56%).
- Combined mission: 54/65 content complete (83%), 15 published (23%).

"Completed" means the chapter has a registered, file-backed, schema-valid lesson with outcomes, learning sections and practice questions. It does not mean academically reviewed.

## English — what changed in this cycle

- Added Class IX Notice and Email Writing (15 questions) and Vocabulary and Summary Writing (15 questions).
- Added Class X Vocabulary and Summary Writing (15 questions).
- Moved both integrated Paper 1 mocks out of the composition lesson into their own chapter files (15 questions each).
- Repaired eight Class X question records whose prompt, answer, marks and mistake note sat in the wrong fields.
- Repaired three Class X MCQ records whose answer text did not match the keyed option.
- Replaced six truncated Class X registry blurbs and filled five empty vocabulary lists.
- Added learning outcomes to all 40 chapters.
- Extended `validate:icse-english` so shared chapter files, mismatched MCQ answers, missing outcomes, non-numeric marks, unsupported question types, short blurbs and wrong author attributions fail CI.

## Chemistry — what changed in this cycle

- Added ISC XI Mole Concept and Stoichiometry: 4 learning sections, 2 figures, 6 outcomes, 22 questions.
- Added ISC XI Periodic Table and Periodicity: 4 learning sections, 2 figures, 7 outcomes, 22 questions.
- Added ISC XI Chemical Bonding: 4 learning sections, 2 figures, 7 outcomes, 22 questions.
- Registered and published all three, bringing ISC XI Chemistry to 4 of 15 chapters.
- Audited ISC XII: all 10 registered chapters have files and 22 questions each. Every numerical item in Electrochemistry, Chemical Kinetics and Solutions was recalculated from its stated data and agreed; reaction equations and tests in the three organic chapters were checked against standard chemistry.

## Validation evidence

| Check | Result |
| --- | --- |
| `npm ci` | Exit 0 |
| `npm run validate:data` | Exit 0 |
| `npm run audit:chapters` | Exit 0 |
| `npm run audit:links` | Exit 0 |
| `npm run validate:boardprep` | 191 published chapters, 3,268 questions |
| `npm run validate:icse-english` | 40 chapters, 40 files, 417 questions |
| `npm test` | 271 tests, 268 pass, 3 skipped, 0 fail |
| `npm run lint` | Exit 0 |
| `npm run typecheck` | Exit 0 |
| `npm run build` | Exit 0 |

Browser checks used a production build (`npm start`) on port 3004 through the chat preview hostname:

- ISC XI Mole Concept and Stoichiometry: outcomes, four lessons, figures, key points, exam focus, vocabulary and 22 questions rendered.
- Wrong option: "Not quite. The correct answer is B." plus the explanation and the common mistake.
- "Try again" reset the card; the correct option then produced "Correct." with the explanation.
- ISC XII Electrochemistry: 22 questions, outcomes and vocabulary rendered.
- ISC XI Chemistry subject page listed the four published chapters.
- No console errors, no failed network requests and no horizontal overflow at 390 px.

## Pull requests, CI and deployments

| Item | Fact |
| --- | --- |
| PR #134 `fix/icse-english-pr131-scope` | Open, mergeable (`clean`), head `c474dcb4`, 53 files |
| PR #139 `feat/boardprep-icse-isc-completion` | Open, mergeable (`clean`), head `d045d884`, 72 files |
| PR #134 checks on `c474dcb4` | `validate` success, `firestore-rules` success, Vercel success |
| PR #139 checks on `d045d884` | `validate` success, `firestore-rules` success, Vercel success |
| PR #135 `fix/question-bank-quality` | Open, `dirty` (conflicts with `main`), head `2eb4dda8` |
| PR #141 `fix/question-bank-quality-main-rebased` | Open, head `7bf5f7fb`, `validate` failure |
| Merge or deployment | None. No PR was merged, no production alias changed, nothing deployed by this work. |

Vercel recorded a successful preview deployment for both head commits, but the preview URLs redirect to Vercel authentication, so the deployed previews were not opened. The browser checks above ran against a local production build through the chat preview hostname, not against Vercel.

## Remaining work

1. 11 ISC XI Chemistry chapters have no file: states of matter, chemical thermodynamics, chemical equilibrium, hydrogen, s-block, p-block (13 and 14), transition elements, organic fundamentals, hydrocarbons, alcohols/phenols/ethers, aldehydes/ketones/carboxylic acids.
2. English Literature needs subject-teacher review before publication; 39 of 40 English chapters stay draft.
3. ISC XI Chemistry content has internal QA only; no external subject-expert sign-off exists.
4. PR #135 and PR #141 both cover the Computer Science question bank and neither is merge-ready: #135 conflicts with `main` and #141 fails `validate`. They touch no English or Chemistry file, so they do not conflict with PR #134 or PR #139.
5. PR #134 and PR #139 overlap in `scripts/validate-boardprep-migration.mjs`, which each branch pins to its own published counts (122/2,015 and 191/3,268). Whichever merges second must reconcile that constant.
6. Production still serves the previous build.
