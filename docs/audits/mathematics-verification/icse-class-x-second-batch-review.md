# ICSE Class X Mathematics — second question recomputation batch

**Baseline content SHA:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Review date:** 21 December 2026  
**Review type:** AI-assisted mathematical recomputation; not independent teacher approval.

## Scope and results

| Chapter | Questions reviewed | Result |
|---|---:|---|
| Constructions | 22 | 22 recomputed passes |
| Coordinate Geometry: Reflection | 22 | 21 recomputed passes, 1 wording clarification |
| Factorisation of Polynomials | 22 | 22 recomputed passes |
| **Total** | **66** | **65 passes, 1 needs-review** |

The review recomputed numerical answers, checked theorem applications and reviewed explanations against the stated prompts.

## Wording issue

**Question ID:** `icse-10-math-q-cg-07`

The original prompt used “then in the x-axis, then in the y-axis, then in the origin”, while the stored answer treated each reflection independently from the original point. A student could reasonably interpret the prompt as a sequence of transformations, producing a different final image.

The prompt is clarified to say “under each of these reflections separately” in PR #204:
https://github.com/adilparsh-code/Target95/pull/204

No numeric answer was changed. The ledger retains `NEEDS_REVIEW` until the wording fix is accepted and rechecked.

## Status limits

- These 65 passes are AI-assisted recomputation, not independent teacher approval.
- This batch does not replace external teacher review.
- No mobile QA is claimed.
- The first batch's Circles defect remains tracked separately in PR #203.