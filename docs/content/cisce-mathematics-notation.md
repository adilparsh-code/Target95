# CISCE Mathematics mathematical notation

**Date:** 11 December 2026

## Decision

No new mathematics renderer was installed. The existing content already uses
Unicode for most symbols, and the remaining caret powers needed a small safe
renderer, not a full LaTeX engine. KaTeX was evaluated and rejected for this
change because it would add a dependency and a larger client bundle for a
notation set that is mostly plain text.

## Renderer

Two files implement the change:

- `src/lib/mathText.mjs` splits a string into text and superscript segments.
- `src/app/components/boardprep/MathText.jsx` renders those segments as React
  text and `<sup>` elements.

Supported inputs:

| Input | Rendered result |
|---|---|
| `x^2` | x with superscript 2 |
| `x^(1/2)` | x with superscript 1/2 |
| `x^(3/2)` | x with superscript 3/2 |
| `a^(-1/2)` | a with superscript -1/2 |
| `x^{3/2}` | x with superscript 3/2 |
| `2^(n(n+1)/2)` | 2 with the whole balanced exponent raised |
| `∫₀^(π/2)` | integral from 0 with superscript π/2 |
| `3^(2k+2)` | 3 with superscript 2k+2 |

The parser leaves an unmatched or empty caret as ordinary text. It does not
evaluate expressions and does not change mathematical meaning. It never uses
`dangerouslySetInnerHTML`; framework escaping remains in force.

## Where it is used

- chapter tagline, overview, learning outcomes, facts and figures;
- lesson paragraphs, bullets, examples, terms and tables;
- key points, exam focus and vocabulary;
- assessment instructions, prompts, data and answers;
- practice prompts, options, answers, explanations and common mistakes;
- subject descriptions and chapter blurbs.

## Content corrections made with the renderer

- `(⁴√27)³` now evaluates as `27^(3/4) = 9 × ⁴√3`, not as 9.
- Fractional powers in the logarithm, indices, ratio and calculus chapters now
  show a real superscript instead of a raw caret.
- Broken verbal forms such as `square √` and `under square root` were replaced
  with `√` or `square root`.
- Heron's formula now has balanced parentheses.
- The general radical rule now reads `(√a)² = a` and `ⁿ√a = a^(1/n)`.

## Verification

- Parser unit tests: `test/math-text.test.mjs`.
- Content regression tests: the December 2026 block in
  `test/boardprep-cisce-mathematics.test.mjs`.
- Browser rendering checked on ISC XII Calculus: the page shows superscripts
  for `∫₀^(π/2)` and `e^(∫1 dx)`.
- Browser layout checked at 320 px and 1440 px on one chapter from each class.
  No horizontal overflow.
- The page text remains selectable and screen-reader text is not converted to an
  image.

## Limits

- The renderer does not build stacked fractions, matrices or multi-line
  equations. Those remain plain text.
- Some ICSE IX and ICSE X prose still spells notation in words, for example
  "x squared". This is readable but not ideal. A full editorial pass is outside
  this change because it would touch hundreds of reviewed sentences.
- A full KaTeX or MathJax renderer can be considered later for matrices,
  vectors and stacked equations. It is not required for the current published
  notation.
