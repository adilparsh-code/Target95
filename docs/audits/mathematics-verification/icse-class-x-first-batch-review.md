# ICSE Class X Mathematics — first question recomputation batch

**Baseline content SHA:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Review date:** 21 December 2026  
**Review type:** AI-assisted mathematical recomputation; not independent teacher approval.

## Scope

| Chapter | Questions reviewed | Result |
|---|---:|---|
| Arithmetic Progression | 22 | 22 recomputed passes |
| Banking | 22 | 22 recomputed passes |
| Circles | 22 | 21 recomputed passes, 1 defect |
| **Total** | **66** | **65 passes, 1 defect** |

The review checked each question's prompt, stored answer, mathematical reasoning and explanation. For MCQs, the selected option was also checked against the recomputed result.

## Defect found

**Question ID:** `icse-10-math-q-circles-07`

Prompt: AB is a diameter and ∠BAC = 30°. Find ∠BCA.

- The angle subtended by diameter AB at the circumference is a right angle.
- Therefore the requested angle ∠BCA is 90°.
- The 30° given at A makes ∠ABC = 60°.
- The old stored answer incorrectly gave 60° for ∠BCA, confusing the B and C angles.

Correction and regression test are prepared in PR #203:
https://github.com/adilparsh-code/Target95/pull/203

## Status limits

- The 65 passes are AI-assisted recomputation results and are not an independent external teacher's approval.
- The one defect is fixed in the PR branch but not yet merged or deployed.
- The other 330 ICSE X questions have not yet been recomputed in this pass.
- No mobile QA is claimed by this report.

## Ledger update

The question-level ICSE X ledger records these 66 question statuses and the source JSON blob SHA for traceability.