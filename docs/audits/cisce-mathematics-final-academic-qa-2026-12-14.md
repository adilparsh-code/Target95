# CISCE Mathematics final academic QA status

**Updated:** 15 December 2026  
**Scope:** ICSE IX, ICSE X, ISC XI and ISC XII Mathematics  
**Latest verified production deployment:** `dpl_GF9BeA1Ur6vDvKiQvV1EvDnGiYLD`  
**Production commit:** `766f747a80eda93aa4e7258da8044904ad45427f`  
**Maths QA fix commit:** `380daca58162be34ef733b24022a2eccdc2499f0`  
**Regression test commit:** `f6f3ccc9d538012c3999a499df3f085c63c0cacc`  
**Status:** 56/56 structural checks and live route smoke tests completed; numerical full-bank independent proof and external academic sign-off remain pending.

## 1. Published inventory — rechecked on latest main

Freshly read all four current Mathematics subject registries after merge of ICSE Class X Physics PR #142.

| Class | Published chapters | Published questions |
|---|---:|---:|
| ICSE IX | 14 | 372 |
| ICSE X | 18 | 396 |
| ISC XI | 17 | 238 |
| ISC XII | 7 | 154 |
| **Total** | **56** | **1,160** |

ISC XI Mathematical Induction remains a supplementary, planned chapter and is not included in the published count.

## 2. Full chapter-file structural audit

Read all 56 published JSON chapter files on `main`, not only samples. Checked:
- each file parses as JSON and has a title and `reviewStatus`;
- every question has an ID, prompt, answer, explanation and practice origin;
- question IDs are unique within each chapter;
- MCQs have valid option arrays and a valid answer index;
- keyed option and authored answer agree using case-insensitive, whitespace-normalized comparison;
- no obvious placeholder tokens such as TODO/FIXME/NaN/undefined.

Results:
- ICSE X 18/18: zero missing required fields, duplicate IDs or normalized MCQ answer/key mismatches.
- ISC XI 17/17: same structural result.
- ISC XII 7/7: same structural result.
- ICSE IX 14/14: required fields and IDs complete; one real answer-text defect found and fixed (see section 3). A few validator-only capitalization differences were normalized-equivalent, not content defects.

This pass is a structural and answer-key consistency audit; it is not a hand proof of every worked numerical solution in all 1,160 questions.

## 3. New defect found and fixed — ICSE IX Compound Interest

Question `icse-9-math-q-ci-02` had an authored answer with uppercase text that did not match the option string under the current strict answer-key representation. The key pointed to the correct second option, but the stored answer string was inconsistent.

- Updated the answer field to exactly match the keyed option.
- Added a dedicated regression test proving the question exists, the selected option equals the normalized answer, and the intended answer text is retained.
- Content commit: `380daca58162be34ef733b24022a2eccdc2499f0`.
- Test commit: `f6f3ccc9d538012c3999a499df3f085c63c0cacc`.

## 4. Existing Mathematics corrections retained

Earlier December QA fixes remain in current main:
- ICSE IX Indices negative-index explanation now distinguishes bases greater than 1 and bases between 0 and 1, including sign behavior for negative bases.
- ISC XI Conic Sections and Introduction to 3D Geometry MCQ answer positions were redistributed, preserving their answer values and explanations.
- Regression coverage remains in `test/boardprep-cisce-mathematics.test.mjs`.

## 5. CI evidence

GitHub Actions run #1268, head `f6f3ccc9d538012c3999a499df3f085c63c0cacc`:
- academic data validation: PASS;
- chapter content audit: PASS;
- internal link audit: PASS;
- application build: PASS;
- unit tests: PASS;
- Firestore rules: PASS.

Run: https://github.com/adilparsh-code/Target95/actions/runs/49325294047

## 6. Production deployment and student-facing route smoke test

Latest production deployment after Physics PR #142:
- Vercel deployment `dpl_GF9BeA1Ur6vDvKiQvV1EvDnGiYLD`;
- state `READY`, target `production`, branch `main`;
- exact production SHA `766f747a80eda93aa4e7258da8044904ad45427f`;
- alias: https://target95.vercel.app.

Protected production access was obtained through the Vercel authorized share-fetch. Correct route structure is `/learn/{board}/{classSlug}/{subjectSlug}/{chapterSlug}`; initial probes against the non-existent `/boardprep/...` route prefix were discarded as invalid probes, not counted as defects.

Live production smoke checks returned rendered page content for all four Maths subject routes and representative chapter routes:
- https://target95.vercel.app/learn/icse/class-9/mathematics — 14 chapters, 372 questions;
- https://target95.vercel.app/learn/icse/class-10/mathematics — 18 chapters, 396 questions;
- https://target95.vercel.app/learn/isc/class-11/mathematics — 17 chapters, 238 questions;
- https://target95.vercel.app/learn/isc/class-12/mathematics — 7 chapters, 154 questions;
- representative chapters checked: Compound Interest, Indices, Quadratic Equations, Conic Sections, Linear Programming.

These are server-rendered route smoke tests. They do not replace interaction testing with a real mobile/desktop browser, including selecting answers, checking feedback, retrying questions, keyboard operation and formula rendering at multiple viewport sizes.

## 7. Remaining release blockers and limits

1. **Independent subject-expert sign-off is not recorded.** `reviewStatus: reviewed` means internal BoardPrep QA only. No independent teacher identity, qualification, scope or signed approval is recorded.
2. **Full numerical solution review is not complete.** The 56 files have structural and answer-key checks, with targeted math corrections from earlier reviews; all 1,160 answers have not been independently re-solved in this pass.
3. **Copyright/originality clearance is incomplete.** Existing provenance statements and source review do not equal a similarity scan or legal review.
4. **Official primary syllabus evidence remains incomplete for ICSE X and ISC XII.** The direct CISCE PDF fetch previously returned HTTP 403; the baselines remain `official-reported` and must not be upgraded without primary-source access.
5. **Desktop/mobile interactive QA is not complete in this pass.** Live HTML was fetched and inspected, but a real interactive browser session was not run.

## 8. Final decision

**56/56 CHAPTER STRUCTURAL QA COMPLETE; MCQ ANSWER-KEY DEFECT FIXED; CI PASS; PRODUCTION ROUTES LIVE; FINAL ACADEMIC RELEASE SIGN-OFF PENDING.**

Do not claim external teacher approval, full manual mathematical proof, copyright clearance or full device-level interactive QA. No new Maths chapters are required by this inventory; keep the current 56 published chapters and supplementary Mathematical Induction unpublished unless a verified syllabus decision changes the scope.


## 9. Interactive desktop QA and keyboard-accessibility remediation — 15 December 2026

A live interactive browser session tested ICSE Class X Mathematics:
- Subject list: 18 chapter cards visible; no desktop horizontal overflow.
- Quadratic Equations opened with learning outcomes, overview, lessons and 22 practice questions.
- Breadcrumb links and Previous/Next chapter navigation worked.
- MCQ option selection, correct/wrong feedback, explanation/common-mistake display and Try again/reset worked.
- Superscripts rendered without clipping. Fractions remain inline text (e.g. 3/2); no KaTeX/MathJax/MathML fraction layout.
- Keyboard observation: no visible focus indicator on radio options; Space-key behavior was not reliable in the observed session.
- Mobile viewport resize to 390x844/320px and browser-console inspection were unavailable in the browser tool and remain unverified.

Browser evidence: https://agent.tinyfish.ai/runs/3c6aec77-0e44-4604-80b8-f4e5d1f79289

### Focus styling fix

Added `focus-visible` outlines to the MCQ radio inputs and the Check answer / Try again buttons in `PracticeCard.jsx`. Added a regression test in `test/boardprep-cisce-mathematics.test.mjs`.

- Source commit: `055831357a3aa8d0384a519dca130c5c43fa2c6f`.
- Test commit: `259be8a8d3847beff180504424ddbd9f17fb7565`.
- GitHub Actions run #1382: PASS (validate, build, unit tests, Firestore rules).

**Deployment limit:** at the time of this update, current main head was `259be8a8d3847beff180504424ddbd9f17fb7565`, while the latest READY production deployment remained `dpl_JDCLCM25JMrKDPeR4PJUinY9JrwA` at `cfa8a37b8ee35bdab9fae3bde93fdc7c830c4347`. GitHub's Vercel status for the accessibility commit reports `build-rate-limit`. Do not claim this fix is live until a later production deployment matches or contains the fix and a fresh browser check is performed.

## 10. Current gate

**STRUCTURAL AUDIT COMPLETE; DESKTOP INTERACTION SAMPLE PASS WITH ACCESSIBILITY FIX COMMITTED AND CI GREEN; MOBILE QA BLOCKED; FULL 1,160-ANSWER MATHEMATICAL RECOMPUTATION AND INDEPENDENT TEACHER SIGN-OFF PENDING.**

Issue tracker: https://github.com/adilparsh-code/Target95/issues/155
