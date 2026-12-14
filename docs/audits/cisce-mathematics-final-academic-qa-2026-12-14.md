# CISCE Mathematics final academic QA status

**Date:** 14 December 2026  
**Scope:** ICSE IX, ICSE X, ISC XI and ISC XII Mathematics  
**Production baseline:** `fff2d8855440960fc748f262cad52c5cc81e2376`  
**Status:** Content inventory and automated checks verified; academic release sign-off remains pending.

## 1. Scope and registry verification

Freshly read the four production subject registries on `main`:

| Class | Published chapters | Status |
|---|---:|---|
| ICSE IX | 14 | All registered as listed + published |
| ICSE X | 18 | All registered as listed + published |
| ISC XI | 17 | 17 listed chapters published; Mathematical Induction is supplementary and remains planned |
| ISC XII | 7 | All 7 published |
| **Total** | **56** | Published |

The supplementary ISC XI Mathematical Induction chapter is intentionally not included in the published count and must remain outside student navigation until the product explicitly supports supplementary resources.

Question-bank totals in the prior audited release record are 1,160 published questions. This is an existing audited count, not a fresh manual re-solve of all answers in this pass.

## 2. Corrections made during this final QA pass

### ICSE IX — Indices

Found a false blanket statement in the Negative Indices lesson: it said the value is always less than 1. This is false for a positive base between 0 and 1 (for example, ½⁻² = 4). Corrected the lesson to distinguish:
- positive base greater than 1: value is between 0 and 1;
- positive base strictly between 0 and 1: value is greater than 1;
- negative base: sign also depends on exponent parity.

Added a regression test:
`negative-index explanation does not claim every result is below one`.

Commits:
- Content: `7cf40ab074120e8c29998d681e0f3547dfc8dd16`
- Regression test: `17cbb48da4087a53a094f09a982f5ee0dedfefe0`

CI run `49274926938`: PASS (validate and Firestore rules).

### ISC XI — Conic Sections and 3D Geometry

Found that all seven MCQs in each of these two chapters used answer index 0. The answer values and explanations were consistent, but the answer-position pattern created avoidable test-taking bias.

Reordered distractors while preserving each correct answer and its explanation, and updated `correctIndex` for all 14 MCQs. Verified after the edit that the keyed option equals the authored answer for every changed MCQ.

Commits:
- Conic Sections: `ed5964365a11b4bde2c26b8a1e473b22a9fec17c`
- Introduction to 3D Geometry: `fff2d8855440960fc748f262cad52c5cc81e2376`

CI:
- Conic run `49275275751`: PASS
- 3D Geometry run `49275283639`: PASS

## 3. Additional targeted inspection

Read the actual chapter JSON for:
- ICSE IX: Compound Interest, Triangles, Logarithms, Indices;
- ICSE X: Quadratic Equations, Arithmetic Progression, Ratio and Proportion;
- ISC XI: Conic Sections, Introduction to 3D Geometry;
- ISC XII: Linear Programming, Calculus.

For these sampled records, verified chapter identity, `reviewStatus`, question identifiers, MCQ answer-to-key agreement, presence of answers and practice origin, and absence of LaTeX delimiters/NaN text in the sampled JSON. This was a targeted sample, not a per-question independent proof of every numerical solution.

## 4. Current technical and deployment evidence

- Latest Mathematics content commit: `fff2d8855440960fc748f262cad52c5cc81e2376`.
- Vercel deployment: `dpl_BuDdhoAUS5P7B5Mn5Rr6kgqUA82i`.
- Deployment state: `READY`.
- Deployment target: `production`.
- Vercel metadata commit SHA exactly matches `fff2d8855440960fc748f262cad52c5cc81e2376`.
- Production alias includes `https://target95.vercel.app`.
- CI runs for the three Maths corrections above passed.

## 5. Release blockers and limits — do not mark as signed off

1. **Independent subject-expert sign-off is not recorded.** Current `reviewStatus: reviewed` means internal BoardPrep review, not approval by an independent qualified Mathematics teacher. No expert identity, qualification, scope or signed record exists.
2. **Copyright/originality clearance is not complete.** Existing provenance notes and sample reading are not a plagiarism scan or legal review. No copyright clearance is claimed.
3. **Fresh live browser QA was blocked by Vercel deployment protection.** Fetch attempts against the production deployment and the four Mathematics routes returned `login_required`. Thus desktop Chrome, mobile browser, live chapter navigation, quiz interaction and formula rendering were not freshly observed in this run.
4. **Official primary syllabus documents:** the ICSE X and ISC XII syllabus baselines remain `official-reported` where the direct CISCE PDFs were blocked with HTTP 403. Do not upgrade these to `official-verified` without primary-source evidence.

## 6. Final decision

**CONTENT COMPLETE; TECHNICAL CI PASS; PRODUCTION DEPLOYMENT READY; FINAL ACADEMIC RELEASE SIGN-OFF PENDING.**

Do not describe the 56 chapters as independently expert-approved or copyright-cleared. Do not add chapters unless a verified syllabus gap is identified. The next gate is independent Maths teacher review plus access-enabled desktop/mobile student-facing QA and an originality review.
