# ICSE Class IX Mathematics — fourth question recomputation batch

**Baseline content SHA:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Review date:** 21 December 2026  
**Review type:** AI-assisted mathematical recomputation; not independent teacher approval.

## Scope and results

| Chapter | Questions reviewed | Result |
|---|---:|---|
| Triangles | 26 | 25 passes, 1 defect |
| Rectilinear Figures | 24 | 22 passes, 2 defects |
| Statistics | 24 | 22 passes, 1 defect, 1 needs-review |
| **Total** | **74** | **69 passes, 4 defects, 1 needs-review** |

## Findings corrected in PR #212

1. **Triangles q22:** the old SSA counterexample used the angle included between the two given sides (SAS), so it did not demonstrate ambiguity. Replaced with a valid SSA example where the sine rule yields two triangles.
2. **Rectilinear Figures q12:** the diagonal-bisection proof used incorrect angle correspondence. Replaced with an ASA proof using triangles AOB and COD around the diagonal intersection.
3. **Rectilinear Figures q15:** replaced an unclear construction argument with the direct area proof for the same base and perpendicular height.
4. **Statistics q09:** both 4 and 7 occur three times; the distribution is bimodal. Answer now states both modes.
5. **Statistics q17:** quartile conventions differ for small data sets. Prompt now specifies the median-of-halves method; Q1 = 56 and Q3 = 74.5.

PR #212: https://github.com/adilparsh-code/Target95/pull/212

## Status limits

- 69 passes are AI-assisted recomputation, not independent teacher approval.
- Four defects and one convention clarification are corrected on a PR branch but not yet merged or deployed.
- 52 ICSE IX questions remain to be recomputed.