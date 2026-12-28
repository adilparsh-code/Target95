# ICSE Class IX Mathematics — second question recomputation batch

**Baseline content SHA:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Review date:** 21 December 2026  
**Review type:** AI-assisted mathematical recomputation; not independent teacher approval.

## Scope and results

| Chapter | Questions reviewed | Result |
|---|---:|---|
| Rational and Irrational Numbers | 28 | 25 passes, 3 defects |
| Expansions | 30 | 30 passes |
| Factorisation | 30 | 29 passes, 1 defect |
| **Total** | **88** | **84 passes, 4 defects** |

## Defects corrected in PR #210

1. **Rational q03:** two options were irrational, so the MCQ had more than one correct answer. Replaced one option with `√2 × √8 = 4`.
2. **Rational q19:** proof was for `√5 + √3` while the prompt asked `√2 + √3`. Rewrote the proof for the actual expression.
3. **Rational q20:** proof asserted `√15` irrational without showing the argument. Added a prime-divisibility contradiction.
4. **Factorisation q05:** two options represented the same correct unordered pair. Replaced the duplicate distractor.

PR #210: https://github.com/adilparsh-code/Target95/pull/210

## Status limits

- The 84 passes are AI-assisted recomputation, not independent teacher approval.
- Four defects are corrected on a PR branch but not yet merged or deployed.
- 206 ICSE IX questions remain to be recomputed.