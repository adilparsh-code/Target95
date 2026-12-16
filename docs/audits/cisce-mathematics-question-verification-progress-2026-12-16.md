# CISCE Mathematics question-level verification progress

**Date:** 16 December 2026  
**Repository:** `adilparsh-code/Target95`  
**Audit branch:** `audit/cisce-maths-1160-question-ledger`  
**Base revision:** `ec35f335e7006c7ede4c2b825d2768c88ac96f1e` (ICSE X Quadratic corrections from PR #159)

## Inventory and current result

| Class | Published chapters | Questions | AI-assisted recomputed-pass | Still needing review |
|---|---:|---:|---:|---:|
| ICSE IX | 14 | 372 | 0 | 372 |
| ICSE X | 18 | 396 | 220 | 176 |
| ISC XI | 17 | 238 | 0 | 238 |
| ISC XII | 7 | 154 | 0 | 154 |
| **Total** | **56** | **1,160** | **220** | **940** |

The CSV ledger contains exactly 1,160 unique question IDs, with 220 `recomputed-pass` and 940 `needs-review` records. The pass status records an AI-assisted teacher-style recomputation, not independent human approval.

## Chapters reviewed in the first ICSE X batch

| Chapter | Questions checked | Result |
|---|---:|---|
| Quadratic Equations | 22 | All 22 answers rechecked; separate lesson correction is in PR #159 |
| GST (Goods and Services Tax) | 22 | All 22 questions checked; two lesson explanation defects corrected |
| Banking | 22 | All 22 questions checked; unknown-term derivation corrected |
| Shares and Dividends | 22 | All 22 questions checked; face-value/market-value ratio typo corrected |
| Linear Inequations | 22 | All 22 questions checked; no mathematical answer defect found |
| Ratio and Proportion | 22 | All 22 questions checked; gas-law assumptions clarified |
| Factorisation of Polynomials | 22 | All 22 questions checked; rational-root theorem scope clarified |
| Matrices | 22 | All 22 matrix operations checked; zero-divisor and product-sum rules corrected |
| Arithmetic Progression | 22 | All 22 term/sum calculations checked; both valid orders included for the three-term AP |
| Coordinate Geometry: Reflection | 22 | All 22 reflection, midpoint, section and line-equation questions checked |
| **Total** | **220** | **220 question-level records marked recomputed-pass** |

## Defects and corrections recorded

1. **Quadratic Equations:** Corrected the parameter classification for `4x² + kx + 9 = 0`; clarified the ICSE-required solution methods and marked sum/product identities as optional enrichment. See PR #159.
2. **GST:** Corrected the breakdown of an invoice reduction: a ₹1,200 taxable-value reduction at 12% saves ₹144 tax (not ₹48); a ₹3,000 reduction saves ₹360. Also clarified that net GST can be negative when available input credit exceeds output tax, particularly when rates differ.
3. **Banking:** Corrected the solution of `1000n + 10n(n+1)/3 = 15800`. The quadratic is `n² + 301n − 4740 = 0 = (n−15)(n+316)`; reject `−316` months and retain `n=15`.
4. **Shares and Dividends:** Corrected `60/96` to `5/8` (not `5/6`); `100/120 = 5/6` remains correct.
5. **Ratio and Proportion:** Specified absolute temperature in kelvin and a fixed amount of gas for the pressure-variation illustration; removed an imprecise road-gradient analogy.
6. **Factorisation of Polynomials:** Clarified that a cubic may leave a quadratic with no real roots, and that non-monic integer cubics require the leading coefficient's divisors in the rational-root candidate denominator.
7. **Matrices:** Replaced the invalid zero-divisor example with two explicitly non-zero compatible matrices whose product is zero. Corrected the sum-of-entries identity for AB so it pairs column sums of A with row sums of B.
8. **Arithmetic Progression:** Added the descending solution as well as the ascending solution for the three-term AP problem; both d = 3 and d = −3 satisfy the stated sum and product.
9. **Coordinate Geometry: Reflection:** All reflections, midpoint/section formulae, gradients and line equations were recomputed; no answer defect was found.

Regression tests were added for the corrected claims. The Linear Inequations chapter had no question-level mathematical defect in this pass.

## What is not complete

- The remaining **940 questions** still require question-by-question mathematical review: ICSE X 176, ICSE IX 372, ISC XI 238 and ISC XII 154.
- A question marked `recomputed-pass` has been checked by the assistant; it is not an independent qualified teacher's approval.
- A qualified external Mathematics teacher has not yet signed the exact reviewed SHA. This approval is **not recorded**.
- The existing interactive sample covers one ICSE X chapter at desktop; browser QA is not yet complete across all four classes. Mobile testing at 390×844 and 320px remains blocked with the available browser viewport controls. The other classes need desktop/mobile interaction tests.
- Fraction rendering still needs a dedicated math renderer evaluation.
- No merge or production publication is included in this progress PR.

## Release gate

Do not mark Mathematics academically signed off or release it until every question has a question-level outcome, all defects are resolved, all four classes pass desktop/mobile QA, and a qualified independent teacher signs the exact final commit.
