# CISCE Mathematics post-launch stabilization

**Date:** 11 December 2026
**Branch:** `feat/cisce-mathematics-stabilization`
**Base:** `752e03132f711dd976bb8f0bdc7d75a94ae7a3e7`
**Production target:** https://target95.vercel.app

## A. Production baseline

| Item | Result | Evidence |
|---|---|---|
| Local `main` / feature base | `752e0313` | `git rev-parse HEAD` before branching |
| Production deployment | `8452631857`, `success`, commit `752e0313` | GitHub deployments API |
| ICSE IX | 14 published chapters, 372 questions | subject page and validators |
| ICSE X | 18 published chapters, 396 questions | subject page and validators |
| ISC XI | 17 published chapters, 238 questions | subject page and validators |
| ISC XII | 7 published chapters, 154 questions | subject page and validators |
| Official published chapters | 56 | mathematics validator and audit |
| Published questions | 1,160 | audit script |
| Supplementary induction | 1 chapter, `planned` + `draft`, route 404 | registry, test and browser |
| Baseline validators | PASS | math, migration and data validators exited 0 |

No production data was changed during the baseline check.

## B. Syllabus source verification

| Class | Listing checked | Linked PDF | Result | Status |
|---|---|---|---|---|
| ICSE X | [CISCE ICSE 2027 page](https://cisce.org/regulations-and-syllabus-icse-2027/) | [9.-Mathematics.pdf](https://cisce.org/wp-content/uploads/2025/03/9.-Mathematics.pdf) | HTTP 403 | `official-reported` |
| ISC XII (860) | [CISCE ISC 2027 page](https://cisce.org/regulations-and-syllabus-isc-2027) | [17.-ISC-Mathematics.pdf](https://cisce.org/wp-content/uploads/2025/04/17.-ISC-Mathematics.pdf) | HTTP 403 | `official-reported` |

The official listings are confirmed. The primary PDFs are blocked, so the
baselines were **not** upgraded. Full evidence:
`docs/content/cisce-mathematics-source-verification-2026-12-11.md`.

## C. Mathematical notation

**Decision:** no dependency added. A small safe renderer turns caret notation
into a real superscript.

- `src/lib/mathText.mjs` parses `x^2`, `x^(1/2)`, `a^(-1/2)`, `x^{3/2}`,
  nested exponents and symbolic exponents.
- `src/app/components/boardprep/MathText.jsx` renders text plus `<sup>`.
- It is used in chapter body blocks, tables, figures, key points, assessments,
  practice cards and subject descriptions.
- It never uses `dangerouslySetInnerHTML`.
- The renderer preserves the input exactly; it does not evaluate expressions.

Evidence: ISC XII Calculus rendered `∫₀^(π/2)` and `e^(∫1 dx)` as superscripts.
ICSE IX Indices rendered `27^(1/4)`, `27^(3/4)` and `3^(9/4)` as superscripts.

**KaTeX:** evaluated but not installed. It is unnecessary for the current
notation and would add a dependency and client weight.

## D. Confirmed content defects and fixes

The audit covered all 56 published chapters with automated checks. A targeted
manual review followed the defects below. This report does **not** claim that all
1,160 questions were manually re-solved.

| Chapter / question | Defect | Fix |
|---|---|---|
| ICSE IX Indices `q-ind-25` | `(⁴√27)³` was answered as 9, which is the value of `(∛27)²` | Corrected to `9 × ⁴√3`; explanation and common mistake rewritten |
| ICSE IX Triangles `q-tri-25` | Answer contained `... more directly` and an unfinished proof | Replaced with a complete sine-rule proof of `a + b > c` |
| ICSE IX Compound Interest `q-ci-24` | Amount 11025 at 5% for 4 years has no clean principal; answer described an inconsistent question | Amount changed to 12155.06; principal is 10000 with a paise-level check |
| ICSE IX Logarithms `q-log-16` | Explanation read "The log of a √(is)..." | Rewritten as `log(24^(1/4)) = (log 24)/4` |
| ICSE IX Rational Numbers | General rule said `√a to the n = a to the power n over n` | Corrected to `ⁿ√a = a^(1/n)`; multiplication and division notation fixed |
| ICSE IX Mensuration | Heron formula missing a closing parenthesis in a key point and an answer; `pi` spelled in ASCII | Parentheses and `π` fixed |
| ICSE IX Coordinate Geometry | Distance formula said "the square √(...)" | Corrected to the square root |
| ICSE X Quadratic `q-qe-07` | "square √4" instead of `√16 = 4` | Corrected; notation converted to symbols |
| ICSE X Quadratic `q-qe-08` | "square √5" instead of `√25 = 5` | Corrected; discriminant sign clarified |
| ICSE X Quadratic `q-qe-12` | Root expressions were written in words | Converted to `α`, `β`, `α² + β²`, `1/α + 1/β` |
| ICSE X Quadratic `q-qe-20` | Repeated root described as `√2` instead of `2` | Corrected to `(x − 2)² = 0`, root 2 |
| ICSE X Quadratic overview | Formula shown as `square √(b squared - 4ac)` | Corrected to `x = (−b ± √(b² − 4ac))/(2a)` |
| ICSE X Arithmetic Progression | Pairing paragraph said the row sum was twice the answer and divided by two | Rewritten: three pairs of 31 give 93, the sum itself |
| ICSE X Ratio `q-rat-07` | Answer said "7 : 1 under square root" | Converted to `x : y = √7 : 1` with symbol notation |
| ICSE IX Expansions `q-exp-20` | Common mistake sentence was self-contradictory | Rewritten to describe a lost factor of 3 |
| ISC XII Calculus `q-calculus-07` | "square √2√6" | Corrected to "square root 2√6" |

The punctuation and notation corrections do not change the mathematical meaning
of any other question.

## E. Student experience

| Check | Result | Evidence |
|---|---|---|
| Board/class/subject access | PASS | Four subject pages returned the expected counts |
| Chapter ordering and navigation | PASS | ISC XI Derivatives → Next → Statistics |
| Direct URL and refresh | PASS | ICSE IX Indices reloaded with the same title |
| MCQ wrong answer | PASS | "Not quite. The correct answer is B." |
| MCQ correct answer | PASS | "Correct." |
| Explanation and common mistake | PASS | Shown after checking |
| Try again | PASS | Reset the question and enabled a new attempt |
| Keyboard | PASS | Radio selected with Space; **Check answer** activated by Enter |
| Mobile 320 px | PASS | No horizontal overflow on one chapter from each class |
| Desktop 1440 px | PASS | No horizontal overflow on one chapter from each class |
| Draft route | PASS | Mathematical Induction returned HTTP 404 |
| Console errors on a normal page | PASS | No console errors after the final reload |

Browser evidence files are local and untracked:
`artifacts/math-stabilization-indices.png` and
`artifacts/math-stabilization-fractional-power.png`.

## F. Academic review workflow

The workflow is documented in
`docs/content/cisce-mathematics-review-workflow.md`. It distinguishes:

- automated validation;
- internal review (`reviewStatus: "reviewed"` plus `reviewNote`);
- subject-expert approval (**not recorded**);
- publication (`status: "published"`).

The audit script enforces that every published chapter has a review note with
the external-approval limit, and rejects any invented expert-approval claim. No
approval UI or reviewer role was added. Existing publication states were kept.

## G. Tests and checks

All commands ran from the repository root on 11 December 2026.

| Check | Result |
|---|---|
| `npm test` | PASS — 271 tests, 268 pass, 3 skipped, 0 fail |
| `npm run lint` | PASS — exit 0 |
| `npm run typecheck` | PASS — exit 0 |
| `npm run audit:math` | PASS — 56 chapters, 1,160 questions, 373 MCQs, 1 supplement, 34 superscript segments |
| `node scripts/validate-cisce-mathematics.mjs` | PASS — 57 chapters, 56 published, 1 draft |
| `npm run validate:boardprep` | PASS — 136 published, 31 planned, 2,168 questions |
| `npm run validate:data` | PASS — 0 errors, 0 warnings |
| `npm run build` | PASS — exit 0 |

Focused regression tests were added for the notation parser and for every
content defect listed in section D.

## H. GitHub

- New branch created from `main` at `752e0313`.
- Commits: `68afa90d` (notation renderer), `d3212caa` (content and audit),
  `e90854c6` (documentation).
- The branch was pushed to `origin`.
- **PR: BLOCKED.** The GitHub API returned HTTP 401 `Requires authentication`.
  No `gh` CLI, `GITHUB_TOKEN` or `GH_TOKEN` is available in this environment.
  The branch can be opened as a PR at:
  https://github.com/adilparsh-code/Target95/pull/new/feat/cisce-mathematics-stabilization
- CI did not run because no PR exists.

## I. Deployment

**BLOCKED.** The branch was not merged and production was not changed.

Deployment requires:

1. all CI checks on the branch to pass;
2. a review of the PR diff;
3. merge to `main`;
4. a Vercel production deployment whose commit equals the merge commit;
5. a production smoke test.

No Vercel token, project link or deployment credential exists in this
environment, so even a direct production deploy could not be verified. The
existing live Mathematics pages remain available on the previous production
commit.

## J. Remaining blockers

1. **No external subject-expert review.** This is still not recorded.
2. **ICSE X and ISC XII primary PDFs return HTTP 403.** Both remain
   `official-reported`.
3. **No GitHub token or `gh` CLI in this environment.** A PR can be pushed as a
   branch, but opening the PR through the API may be blocked.
4. **Some ICSE IX/X prose spells notation in words.** This is readable but not
   fully polished. It is recorded as a remaining editorial task.
5. **No stacked fractions, matrices or multi-line equation renderer.** The new
   renderer handles superscripts only.
6. **Supplementary induction chapter has no student-facing home.** It stays
   unpublished by design.

## Final decision

**STABILIZED; RELEASE GATES BLOCKED ON GITHUB ACCESS.** The branch tests, audit,
validators and build pass. PR creation and deployment are blocked by missing
GitHub and Vercel credentials. The release is not called published until the
production commit and smoke test are verified.
