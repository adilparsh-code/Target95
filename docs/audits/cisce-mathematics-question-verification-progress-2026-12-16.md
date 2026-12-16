# CISCE Mathematics question-level verification progress

**Date:** 16 December 2026  
**Repository:** `adilparsh-code/Target95`  
**Audit branch:** `audit/cisce-maths-1160-question-ledger`  
**Base revision:** `ec35f335e7006c7ede4c2b825d2768c88ac96f1e` (ICSE X Quadratic corrections from PR #159)

## Inventory and current result

| Class | Published chapters | Questions | AI-assisted recomputed-pass | Still needing review |
|---|---:|---:|---:|---:|
| ICSE IX | 14 | 372 | 0 | 372 |
| ICSE X | 18 | 396 | 396 | 0 |
| ISC XI | 17 | 238 | 0 | 238 |
| ISC XII | 7 | 154 | 0 | 154 |
| **Total** | **56** | **1,160** | **396** | **764** |

The CSV ledger contains exactly 1,160 unique question IDs, with 396 `recomputed-pass` and 764 `needs-review` records. All 396 ICSE X question entries have been checked by the assistant in an AI-assisted teacher-style recomputation. This is not independent human teacher approval.

## ICSE Class X — completed question-level review

All 18 published chapters and all 396 questions have an individual `recomputed-pass` record:

| Chapter | Questions checked | Result |
|---|---:|---|
| Quadratic Equations | 22 | All 22 answers rechecked; parameter-case and syllabus-scope corrections are in PR #159 |
| GST (Goods and Services Tax) | 22 | All calculations checked; discount-tax and input-credit lesson explanations corrected |
| Banking | 22 | All answers checked; recurring-deposit unknown-term derivation corrected |
| Shares and Dividends | 22 | All answers checked; nominal/market-value ratio explanation corrected |
| Linear Inequations | 22 | All 22 solution sets, boundary values and domain restrictions checked |
| Ratio and Proportion | 22 | All answers checked; gas-law assumptions clarified |
| Factorisation of Polynomials | 22 | All answers checked; rational-root theorem and cubic factorisation scope clarified |
| Matrices | 22 | All matrix operations checked; zero-divisor and product-sum rules corrected |
| Arithmetic Progression | 22 | All terms and sums checked; both valid directions included in the three-term AP answer |
| Coordinate Geometry: Reflection | 22 | All reflections, midpoint, section and line-equation answers checked |
| Similarity | 22 | All BPT, area-scale and map-scale calculations checked; equal-area MCQ corrected to 1:1 |
| Loci | 22 | All standard loci, intersections and coordinate checks verified; construction instructions corrected |
| Circles | 22 | All circle-theorem calculations checked; semicircle question's requested angle corrected to 90° |
| Constructions | 22 | All construction conditions and proofs checked; pencil-lift/protractor guidance and intersection selection corrected |
| Mensuration: Cylinder, Cone and Sphere | 22 | All formula, combined-solid and conversion calculations checked; exposed surface-area guidance corrected |
| Trigonometry: Identities and Heights & Distances | 22 | All ratios, identities and application questions checked; acute-angle domain and co-function example corrected |
| Statistics | 22 | All mean, median, mode and ogive calculations checked; grouped-mode data and example corrected |
| Probability | 22 | All sample-space, event, complement and conditional-draw answers checked; no answer defect found |
| **Total** | **396** | **396 question-level records marked recomputed-pass** |

## Defects and corrections recorded

1. **Quadratic Equations:** Corrected the parameter classification for `4x² + kx + 9 = 0`; clarified the ICSE-required solution methods and marked sum/product identities as optional enrichment. See PR #159.
2. **GST:** Corrected the breakdown of an invoice reduction: a ₹1,200 taxable-value reduction at 12% saves ₹144 GST; a ₹3,000 reduction saves ₹360. Clarified that net GST can be negative when available input credit exceeds output tax, especially when rates differ.
3. **Banking:** Corrected `1000n + 10n(n+1)/3 = 15800` to `n² + 301n − 4740 = 0 = (n−15)(n+316)`; reject −316 months and retain n = 15.
4. **Shares and Dividends:** Corrected `60/96 = 5/8` (not 5/6); `100/120 = 5/6` remains correct.
5. **Ratio and Proportion:** Specified absolute temperature in kelvin and a fixed amount of gas for the pressure-variation illustration.
6. **Factorisation of Polynomials:** Clarified that a cubic may leave a quadratic with no real roots; non-monic integer cubics require leading-coefficient divisors in the rational-root candidate denominator.
7. **Matrices:** Replaced an invalid zero-divisor example with two non-zero compatible matrices whose product is zero. Corrected the sum-of-entries identity for AB to pair column sums of A with row sums of B.
8. **Arithmetic Progression:** Included both valid progressions for the three-term problem: 5, 8, 11 and 11, 8, 5 (d = ±3).
9. **Similarity:** Corrected the equal-area scale factor from 1:4 to 1:1; fixed the 18 km / 1:60000 map-conversion check; clarified equal-intercept wording for parallel lines.
10. **Loci:** Removed the incorrect claim that a pencil cannot be lifted between construction steps and clarified that measurement is not a geometric proof.
11. **Circles:** Corrected the requested angle in the semicircle question: ∠BCA = 90°; ∠ABC is the 60° angle.
12. **Constructions:** Corrected ruler-and-compass instructions: pencil lifting between steps is permitted, protractor use is not part of the construction, and the relevant intersection on the triangle-sum construction is specified.
13. **Mensuration:** Corrected the cylinder diagram label to 2πr (base circumference) and clarified that total surface area includes every exposed flat and curved surface.
14. **Trigonometry:** Added the acute-angle condition to the tanθ = 4/3 question and corrected tan50° = cot40° in the complementary-angle example.
15. **Statistics:** Corrected a mode worked example that used frequencies from a different table; revised the multi-part data to have an interior modal class, then recomputed mean 34, median 35 and mode ≈36.67.
16. **Probability:** All 22 answers, including without-replacement and complementary-event calculations, were checked; no mathematical answer defect was found.

Regression tests were added for all corrected lesson and question defects.

## Remaining work and release gates

- **ICSE Class X:** Question-level review complete (396/396). Independent human teacher sign-off and full desktop/mobile QA remain outstanding.
- **ICSE Class IX:** 372 questions still need review.
- **ISC Class XI:** 238 questions still need review.
- **ISC Class XII:** 154 questions still need review.
- Total remaining question-level review: **764 questions**.
- A question marked `recomputed-pass` is an AI-assisted check, not an independent qualified teacher's approval. A qualified external Mathematics teacher has not signed the exact reviewed SHA; approval is **not recorded**.
- Existing interactive sample covers only one ICSE X chapter at desktop. Four-class desktop/mobile QA is incomplete. 390×844 and 320px mobile viewport checks remain blocked by the available browser tooling.
- Fractions still need a dedicated math-renderer review.
- No merge or production publication is included in this progress PR.

## Release gate

Do not mark Mathematics academically signed off or release it until every question has a question-level outcome, all defects are resolved, all four classes pass desktop/mobile QA, and a qualified independent teacher signs the exact final commit.
