# Teacher-style academic review: ICSE Class X Quadratic Equations

**Date:** 15 December 2026  
**Repository:** `adilparsh-code/Target95`  
**Chapter route:** `/learn/icse/class-10/mathematics/quadratic-equations`  
**Base revision:** `b07b01fe36db51f922e7a2f6e12e3962b68c426a`  
**Review type:** Focused AI-assisted teacher-style review; not an independent external subject-teacher sign-off.

## Syllabus reference

The official CISCE ICSE Mathematics syllabus for Examination Year 2027 lists the quadratic-equations scope as:
- Nature of roots using the discriminant.
- Solving quadratic equations by factorisation.
- Solving quadratic equations using the formula.
- Simple quadratic-equation problems.

Official source: https://cisce.org/wp-content/uploads/2025/03/12.-ICSE-Mathematics-26.pdf (Class X, Algebra, Quadratic Equations).

## Review coverage

- Read the live chapter page and its source JSON.
- Reviewed all 8 lesson sections, worked examples, key points, exam focus, vocabulary and all 22 practice items.
- Checked the 8 MCQs' keyed option against their answer text: no mismatch found.
- Rechecked the worked arithmetic and the answer explanations in the displayed chapter.
- Confirmed that the core topic coverage matches the listed ICSE 2027 quadratic-equations bullets.

## Findings and corrections prepared in this PR

1. **Incorrect parameter classification (mathematical defect).** For `4x² + kx + 9 = 0`, the old text claimed every other value of `k` gives a positive discriminant. Since `D = k² − 144`, the correct cases are:
   - `k < −12` or `k > 12`: two distinct real roots.
   - `k = −12` or `k = 12`: equal real roots.
   - `−12 < k < 12`: no real roots.
   The lesson example now states all three cases and includes numerical checks.

2. **Syllabus boundary.** The key points listed completing the square as a method, although this chapter does not teach it and the explicit ICSE 2027 quadratic-equations bullets list factorisation and the quadratic formula. The key points now name the two listed methods and avoid presenting completing the square as a required method.

3. **Optional enrichment.** Sum-and-product-of-roots identities are useful, but they are not separately listed in the official quadratic-equations bullets. The section and learning outcome are now marked as optional enrichment so students can distinguish required syllabus work from extension material.

4. **Rationality qualification.** The practice item about a discriminant of 25 now specifies rational coefficients before concluding that the roots are rational. The rational-factorisation question now explicitly states its integer-coefficient setting.

5. **Editorial clarity.** Replaced the malformed vocabulary label `Invalid √(context)` with `Inadmissible root`, fixed the malformed exam-focus phrase, and refined the statement about the quadratic formula.

## Validation added

A regression test now protects:
- The three correct `k)-ranges for the parameterised quadratic.
- The required syllabus methods and the optional-enrichment label.
- The rational-coefficient condition for the rational-roots question.
- The corrected terminology.

The existing bank contains 22 questions, including 8 MCQs. Their keyed option and answer text were programmatically compared; all 8 matched.

## Remaining gates

- This review is not an independent qualified teacher's sign-off. A named teacher must still review the exact commit and record approval.
- No claim is made that all 1,160 questions across all four Mathematics classes have been mathematically recomputed.
- The earlier desktop interaction sample covered ICSE Class X Quadratic Equations. Mobile viewport QA remains blocked by the available browser tooling.
- Fractions still render as plain text rather than a dedicated math renderer; this is a presentation enhancement, not a mathematical answer defect.
- This PR has not been merged or deployed. Production must be rechecked after an approved merge and successful deployment.

## Current decision

**Focused chapter review: corrections prepared.**  
**Academic sign-off: pending.**  
**Production release: not approved by this review.**
