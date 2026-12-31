# ICSE Class X Mathematics — fifth question recomputation batch

**Baseline content SHA:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Review date:** 21 December 2026  
**Review type:** AI-assisted mathematical recomputation; not independent teacher approval.

## Scope and results

| Chapter | Questions reviewed | Result |
|---|---:|---|
| Linear Inequations | 22 | 22 recomputed passes |
| Similarity | 22 | 21 recomputed passes, 1 defect |
| Mensuration: Cylinder, Cone and Sphere | 22 | 22 recomputed passes |
| **Total** | **66** | **65 passes, 1 defect** |

## Defect found

**Question ID:** `icse-10-math-q-sim-16`

The question asks for the linear scale factor of two similar triangles with equal areas. The explanation correctly says the linear factor is 1, but the stored answer said `1:4` and no option offered `1:1`.

Since area ratio is the square of the linear scale ratio, equal areas give side ratio `1:1`. The option, correct index, answer and explanation are corrected in PR #206:
https://github.com/adilparsh-code/Target95/pull/206

## Status limits

- The 65 passes are AI-assisted recomputation, not independent teacher approval.
- The one defect is fixed on a PR branch but not yet merged or deployed.
- This batch does not constitute full four-class verification or mobile QA.