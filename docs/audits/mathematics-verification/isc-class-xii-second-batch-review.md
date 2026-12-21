# ISC Class XII Mathematics — second question recomputation batch

**Baseline content SHA:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Review date:** 21 December 2026  
**Review type:** AI-assisted mathematical recomputation; not independent teacher approval.

## Scope and results

| Chapter | Questions reviewed | Result |
|---|---:|---|
| Linear Programming | 22 | 20 passes, 2 defects |
| Probability | 22 | 21 passes, 1 defect |
| Three-Dimensional Geometry | 22 | 22 passes |
| **Total** | **66** | **63 passes, 3 defects** |

## Findings corrected in PR #214

1. **Linear Programming q03:** a feasible region can be empty when constraints are inconsistent. The prompt now qualifies the polygon statement with “when non-empty”.
2. **Linear Programming q16:** the continuous optimum is ₹270 at fractional quantities. If whole units are required, (4,3) is feasible and gives ₹250; the previous answer incorrectly rejected it.
3. **Probability q19:** the 38% contradiction calculation requires independence of the two truth-telling events. The prompt now states that assumption.

PR #214: https://github.com/adilparsh-code/Target95/pull/214

## Status limits

- 63 passes are AI-assisted recomputation, not independent teacher approval.
- Three defects are corrected on a PR branch but not yet merged or deployed.
- ISC XII has 22 questions remaining to be recomputed.