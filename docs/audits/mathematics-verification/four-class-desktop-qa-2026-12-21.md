# CISCE Mathematics — four-class desktop QA

**Date:** 21 December 2026  
**Live production commit:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Deployment:** `dpl_2AGCQ5XYuEdQAZb9kRP23UccbP6k` — READY  
**Browser run:** https://agent.tinyfish.ai/runs/e1fb31cd-d00f-47b7-8b2d-b203d45e741e

## Viewport and limits

- Actual browser viewport was approximately 980–1024px wide × 768–1000px tall.
- Exact 1440×900 could not be set.
- Mobile device emulation was unavailable; 390×844 and 320px are BLOCKED.
- Browser console inspection was unavailable; console errors cannot be certified absent.
- Failed requests: none observed during navigation.
- Horizontal overflow: none observed at the actual desktop viewport.

## Class-level observations

| Class | Subject route | Chapter tested | Interaction |
|---|---|---|---|
| ICSE IX | `/learn/icse/class-9/mathematics` | Compound Interest | MCQ selection, Check answer, correct feedback/explanation, Try again passed |
| ICSE X | `/learn/icse/class-10/mathematics` | Circles | MCQ selection, Check answer, correct feedback/explanation, Try again passed |
| ISC XI | `/learn/isc/class-11/mathematics` | Limits | MCQ selection, Check answer, correct feedback/explanation, Try again passed |
| ISC XII | `/learn/isc/class-12/mathematics` | Calculus | MCQ selection, incorrect feedback with correct answer/explanation, Try again passed |

Published counts matched the subject registries:
- ICSE IX: 14 chapters / 372 questions.
- ICSE X: 18 chapters / 396 questions.
- ISC XI: 17 chapters / 238 questions.
- ISC XII: 7 chapters / 154 questions.

Breadcrumbs and previous/next navigation were present and worked in the tested chapter paths. No horizontal overflow was observed.

## Rendering and accessibility observations

- Superscripts and common formula notation rendered visibly at the actual viewport.
- Class XII Calculus showed derivative/fraction notation, integral and square-root symbols.
- Fractions are readable as inline text; no dedicated KaTeX/MathJax/MathML layout was observed.
- Tab focus was exercised; visible focus styling was present via CSS, though the visual change was minimal.
- Enter/Space behavior was not conclusively recorded in this run.
- Radio/checkbox controls were reported at 16×16px, which is on the smaller end for touch interaction.
- Console monitoring and failed-request inspection were limited by tool access; no failures were observed during navigation.

## Result

**Desktop interaction sample: PASS across one representative chapter per class at the actual ~980–1024px viewport.**

**Not complete:** exact 1440×900, mobile 390×844/320px, direct console inspection, full chapter-by-chapter QA, and conclusive keyboard Enter/Space testing. Do not treat this sample as complete all-device QA.