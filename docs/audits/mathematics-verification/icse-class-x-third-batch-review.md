# ICSE Class X Mathematics — third question recomputation batch

**Baseline content SHA:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Review date:** 21 December 2026  
**Review type:** AI-assisted mathematical recomputation; not independent teacher approval.

## Scope and results

| Chapter | Questions reviewed | Result |
|---|---:|---|
| GST (Goods and Services Tax) | 22 | 22 recomputed passes |
| Loci | 22 | 22 recomputed passes |
| Matrices | 22 | 20 recomputed passes, 2 defects |
| **Total** | **66** | **64 passes, 2 defects** |

## Defects found in Matrices

### `icse-10-math-q-mat-20` — wrong general identity

The question used column sums of both A and B to predict the sum of all entries of AB. In general, the correct identity is:

`sum(AB entries) = (column sum 1 of A × row sum 1 of B) + (column sum 2 of A × row sum 2 of B)`.

For the supplied matrices, A's column sums are 5 and 5, while B's row sums are 6 and 8. Therefore the total is 5×6 + 5×8 = 70. The earlier calculation using B's column sums also happened to return 70 because A's two column sums are equal, but it was not a valid general rule.

### `icse-10-math-q-mat-22` — invalid cancellation example

The old example used an invertible non-zero A and C = 0, which does not demonstrate failure of cancellation. The replacement uses non-zero singular A = [[1,2],[2,4]] and non-zero C = [[2,0,2],[-1,0,-1]]. Direct multiplication gives AC = 0. The explanation now correctly notes that cancellation may hold when A is invertible, but not for arbitrary non-zero matrices.

Both corrections and regression tests are in PR #205:
https://github.com/adilparsh-code/Target95/pull/205

## Status limits

- The 64 passes are AI-assisted recomputation, not independent teacher approval.
- Both defects are corrected on a PR branch but not yet merged or deployed.
- This batch does not constitute complete four-class verification or mobile QA.