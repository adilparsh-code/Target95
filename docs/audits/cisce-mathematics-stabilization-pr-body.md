# Stabilize CISCE Mathematics notation and correct reviewed content defects

## Summary

Post-launch stabilization of the live CISCE Mathematics module. The change
keeps all 56 official chapters published, keeps Mathematical Induction
supplementary and unpublished, and does not touch other subjects.

- Adds a small safe caret-power renderer. No KaTeX or other dependency.
- Corrects 16 confirmed answer, proof, calculation and notation defects.
- Adds a whole-bank Mathematics audit and regression tests.
- Records the blocked CISCE PDF check without upgrading either baseline.
- Documents the review workflow without inventing expert approval.

## Scope

### Notation

`src/lib/mathText.mjs` and `src/app/components/boardprep/MathText.jsx` render
`x^2`, `x^(1/2)`, `a^(-1/2)`, `x^{3/2}`, nested exponents and symbolic
exponents as React text plus `<sup>`. No unsafe HTML is used.

The renderer is applied to chapter blocks, tables, figures, key points,
assessment panels, practice cards, chapter pages and subject descriptions.

### Content

| Chapter | Fix |
|---|---|
| ICSE IX Indices q25 | `(⁴√27)³ = 9 × ⁴√3`, not 9 |
| ICSE IX Triangles q25 | Complete sine-rule proof, no unfinished sentence |
| ICSE IX Compound Interest q24 | Consistent amount and principal |
| ICSE IX Logarithms q16 | Broken `log of a √` explanation repaired |
| ICSE IX Rational Numbers | Correct `ⁿ√a = a^(1/n)` rule |
| ICSE IX Mensuration | Balanced Heron formula and full π/θ notation |
| ICSE IX Coordinate Geometry | Distance formula wording |
| ICSE X Quadratic q07/q08/q12/q20 | Square roots, symbols and repeated root corrected |
| ICSE X Quadratic overview | Correct quadratic formula |
| ICSE X Arithmetic Progression | Correct pairing explanation |
| ICSE X Ratio q07 | `x : y = √7 : 1` |
| ICSE IX Expansions q20 | Correct common-mistake sentence |
| ISC XII Calculus q07 | Correct square-root wording |

### Review and audit

- `scripts/audit-cisce-mathematics.mjs` and `npm run audit:math` check all 56
  published chapters, review notes, supplementary status, MCQ keys, duplicate
  prompts, editorial residue, LaTeX, unclosed radicals and unparsed carets.
- `docs/content/cisce-mathematics-review-workflow.md` separates automated
  validation, internal review, expert approval and publication.
- No external subject-expert approval is claimed.

## Files changed

- Renderer: `src/lib/mathText.mjs`, `src/app/components/boardprep/MathText.jsx`
- Renderer integration: `ChapterBlock.jsx`, `PracticeCard.jsx`,
  `AssessmentPanel.jsx`, chapter page, subject page
- Content: 12 Mathematics chapter files, 2 `subject.json` source notes
- Audit and tests: `scripts/audit-cisce-mathematics.mjs`, `package.json`,
  `test/math-text.test.mjs`, `test/boardprep-cisce-mathematics.test.mjs`
- Documentation: source verification, notation, review workflow, stabilization
  report, coverage matrix, historical report notes

No Biology, Chemistry, English or other subject content is changed.

## Verification

| Check | Result |
|---|---|
| `npm test` | 271 tests, 268 pass, 3 skipped, 0 fail |
| `npm run lint` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run audit:math` | 56 chapters, 1,160 questions, 373 MCQs, 1 supplement |
| Mathematics validator | 57 chapters, 56 published, 1 draft |
| Migration validator | 136 published + 31 planned chapters, 2,168 questions |
| Data validator | 0 errors, 0 warnings |
| `npm run build` | exit 0 |

Browser QA:

- ICSE IX 14 chapters / 372 questions; ICSE X 18 / 396; ISC XI 17 / 238;
  ISC XII 7 / 154.
- One chapter from each class at 320 px and 1440 px: no horizontal overflow.
- MCQ wrong answer, correct answer, explanation, Try again and keyboard control
  all work.
- Direct URL refresh works. The supplementary induction route returns 404.
- No console errors on a normal page after the dev server restart.

## Risk assessment

**Risk: low to moderate.**

- The renderer only splits on caret notation and keeps all other text as React
  text. It cannot inject markup.
- Publication counts are unchanged: 56 chapters and 1,160 questions.
- No chapter status changes. No draft content is exposed.
- The main remaining risk is an untested sentence in one of the edited chapters.
  The audit covers all published text for the known residue patterns, but it
  does not prove every sentence was manually reviewed.
- ICSE X and ISC XII still rely on `official-reported` source baselines because
  cisce.org returned HTTP 403 for the PDFs.

## Deployment

Do not deploy until all required checks pass. After merge, confirm that the
Vercel production commit equals the merge commit, then smoke-test one chapter
per class, MCQ feedback and the draft 404.

**Rollback:** revert this PR. No data migration or external service is involved.
