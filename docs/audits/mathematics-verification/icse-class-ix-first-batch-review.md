# ICSE Class IX Mathematics — first question recomputation batch

**Baseline content SHA:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Review date:** 21 December 2026  
**Review type:** AI-assisted mathematical recomputation; not independent teacher approval.

## Scope and results

| Chapter | Questions reviewed | Result |
|---|---:|---|
| Circle | 24 | 22 passes, 2 defects |
| Compound Interest | 28 | 26 passes, 1 defect, 1 needs-review |
| Coordinate Geometry | 26 | 25 passes, 1 defect |
| **Total** | **78** | **73 passes, 4 defects, 1 needs-review** |

## Findings prepared for correction in PR #209

1. **Circle q15:** explanation claimed that halving the chord doubles the perpendicular distance, contradicting its own calculation. In the given 7-24-25 case, the distance remains 7 cm.
2. **Circle q16:** converse cyclic-quadrilateral proof compared the wrong angle. Correct proof compares ∠BCD′ with ∠BCD to show D′ = D.
3. **Compound Interest q02:** first-year equality is because both methods calculate interest on the original principal in year one; option and explanation made this precise.
4. **Compound Interest q12:** compound-growth model gives 28,121.60; practical population estimate is approximately 28,122 people.
5. **Coordinate Geometry q16:** distinct parallel lines with different intercepts are an inconsistent pair, not a consistent pair.

PR #209: https://github.com/adilparsh-code/Target95/pull/209

## Status limits

- 73 passes are AI-assisted recomputation, not independent teacher approval.
- Four defects and one precision clarification are corrected on a PR branch but not yet merged or deployed.
- This is a first batch only; 294 ICSE IX questions remain to be recomputed.