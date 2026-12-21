# CISCE Mathematics question-level verification progress

**Snapshot:** 21 December 2026  
**Repository:** `adilparsh-code/Target95`  
**Current-main base:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Reviewed content commit:** `83f391f1abbd84e8c8bc7162fed3c1a5d5fcfb58`  
**Audit branch:** `audit/math-icse-question-review-current-main-2026-12-21`

## Inventory and question-level status

| Class | Published chapters | Questions | AI-assisted recomputed-pass | Still needing review |
|---|---:|---:|---:|---:|
| ICSE IX | 14 | 372 | 170 | 202 |
| ICSE X | 18 | 396 | 396 | 0 |
| ISC XI | 17 | 238 | 0 | 238 |
| ISC XII | 7 | 154 | 0 | 154 |
| **Total** | **56** | **1,160** | **566** | **594** |

The ledger contains 1,160 unique question IDs and one record for every currently published question. Of these, 566 have an AI-assisted recomputation record and 594 remain explicitly marked `needs-review`. The `reviewed_commit` field points to the exact content commit above for the 566 reviewed records; pending records have no reviewed commit or reviewer.

**Important:** `recomputed-pass` means an internal AI-assisted check, not independent human teacher approval. No qualified external Mathematics teacher has signed off the exact reviewed SHA.

## Work carried onto current main

Twenty ICSE IX/X chapter JSON files were reconciled onto a fresh branch from current main. Their published question IDs and per-chapter question counts were checked against the prior ledger branch before porting; the IDs remained identical.

### ICSE Class X — 396/396 AI-assisted checks recorded

All 18 published chapters have 22 question-level `recomputed-pass` records. Corrections include:

- Quadratic equations: parameter/discriminant cases and rational-vs-irrational factorisation scope.
- GST: discount-related taxable-value and GST reductions; input-credit/output-tax treatment.
- Banking: recurring-deposit quadratic derivation and rejection of the negative month count.
- Shares and dividends: nominal-value/market-value ratios.
- Linear inequations: solution sets and boundary handling.
- Ratio and proportion: absolute-temperature and fixed-gas assumptions.
- Polynomial factorisation: rational-root conditions for monic and non-monic cubics.
- Matrices: valid non-zero zero-divisor example and product-sum identity.
- Arithmetic progression: both valid orders when the common difference may be positive or negative.
- Coordinate geometry, similarity, loci, circles and constructions: corrected geometric statements, scale factors, construction steps and requested angles.
- Mensuration, trigonometry, statistics and probability: corrected exposed-surface guidance, angle domains, modal-class calculations and checked sample-space answers.

### ICSE Class IX — 170/372 AI-assisted checks recorded

The following six chapters have question-level records marked `recomputed-pass`:

| Chapter | Questions checked |
|---|---:|
| Compound Interest | 28 |
| Expansions | 30 |
| Factorisation | 30 |
| Indices / Exponents | 28 |
| Rational and Irrational Numbers | 28 |
| Simultaneous Linear Equations | 26 |
| **Total** | **170** |

Corrections include annual-compounding assumptions, population rounding, expansion/factorisation examples, exponent domains and equivalent MCQ options, rational/irrational definitions, simultaneous-equation uniqueness criteria and word-problem calculations.

The remaining eight ICSE IX chapters have 202 questions still marked `needs-review`.

## Remaining question-level work

- ICSE IX: 202 questions.
- ISC XI: 238 questions.
- ISC XII: 154 questions.
- **Total remaining: 594 questions.**

The ledger is intentionally conservative: no pending question is marked passed because a chapter-level structural audit succeeded.

## Regression and automated checks

- Added 23 focused ICSE IX/X correction regression tests to `test/boardprep-cisce-mathematics.test.mjs`.
- Existing Mathematics schema/content validators remain in place.
- The current-main PR must pass fresh lint, typecheck, academic data validation, chapter audit, internal-link audit, build, unit tests and Firestore rules tests.
- A ledger validator should ensure the 1,160 ledger IDs match the published question bank exactly, reviewed records carry the reviewed content SHA, and pending records remain unapproved.

## Release blockers

1. Recompute and review the remaining 594 questions; do not infer correctness from a matching answer key or text.
2. Obtain independent approval from a qualified Mathematics teacher. Record their identity, qualification, board/class scope, exact reviewed SHA, question range and explicit decision.
3. Complete desktop and actual 390×844 mobile interactive QA across ICSE IX/X and ISC XI/XII, including formulas, MCQ selection, feedback, explanations, retry, keyboard access and overflow.
4. Resolve any remaining formula-rendering and visual defects.
5. Re-run all validations on the final reviewed SHA.

**Release rule:** Do not claim Mathematics academic sign-off or close issue #155 until all 1,160 questions have defensible question-level outcomes, no high-severity defects remain, student-facing QA passes, and a qualified independent teacher signs the exact final commit. No merge or Production deployment is included in this audit branch.
