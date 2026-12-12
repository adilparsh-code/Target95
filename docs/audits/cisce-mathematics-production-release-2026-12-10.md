# CISCE Mathematics production release

**Date:** 10 December 2026
**Branch:** `feat/boardprep-cisce-mathematics-completion`
**PR:** #133
**Target:** https://target95.vercel.app

## A. Release summary

| Metric | Result |
|---|---|
| Official chapters | 56 |
| Published chapters | 56 |
| Supplementary chapters | 1 (Principle of Mathematical Induction, kept unpublished) |
| Published questions | 1,160 |
| Classes available | ICSE IX, ICSE X, ISC XI, ISC XII |
| Production deployment | Triggered by the merge commit; see section E |

## B. Class-wise publication

| Class | Chapters | Published | Website verified |
|---|---|---|---|
| ICSE IX | 14 | 14 | Yes, local dev and authenticated preview |
| ICSE X | 18 | 18 | Yes, local dev and authenticated preview |
| ISC XI | 18 registered (17 listed) | 17 | Yes, local dev and authenticated preview |
| ISC XII | 7 | 7 | Yes, local dev and authenticated preview |

Counts were read from the four `subject.json` registries and from every chapter
file, not from an earlier report.

## C. Technical validation

| Check | Status | Evidence |
|---|---|---|
| Mathematics validator | PASS | `validate-cisce-mathematics`: 57 files, 1 draft, 56 published, 1,174 questions, 379 MCQs, no failures. |
| Migration validator | PASS | `validate-boardprep-migration`: 136 published + 31 planned file-backed chapters, 21 unregistered files; 2,168 published questions across all subjects. |
| Data validator | PASS | `npm run validate:data`, exit 0. |
| Full tests | PASS | `npm test`: 269 tests, 266 pass, 3 skipped, 0 fail. |
| Lint | PASS | `npm run lint`, exit 0. |
| TypeScript | PASS | `npm run typecheck`, exit 0. |
| Production build | PASS | `npm run build`, exit 0. |
| Browser QA | PASS | Authenticated full-browser run at 1440 px on the local dev server. Chapters opened in all four classes, MCQs were answered correctly and incorrectly, feedback and explanations appeared, and no page had horizontal overflow. |
| Mobile QA | PASS | The same chapter page was reviewed at the Cloud browser panel width (about 390 px). Layout, formulas and options stayed readable; no horizontal overflow. |

### Safe rendering

No math renderer was installed or needed. All published Mathematics content now
uses Unicode mathematical characters:

- powers: `3²`, `aᵐ`, `10⁻³`, `(a + b)ⁿ`;
- roots: `√2`, `√(25 − 9)`, `∛8`, `⁴√16`;
- multiplication: `×`;
- Greek letters and relation symbols already present: `π`, `θ`, `≤`, `≥`, `≠`;
- integral limits: `∫₀¹`, `∫₀^(π/2)`.

No LaTeX delimiters (`$`, `\(`, `\[`, `{...}`) remain in published content.
Fractional powers that Unicode cannot raise cleanly keep the established inline
form `x^(1/2)`; they are readable and are not LaTeX.

### Content and review

- Every chapter file now carries `reviewStatus: "reviewed"` and a `reviewNote`
  that states the limit of that review.
- The review is internal and automated: schema, notation, answer keys,
  explanations, figures and spot-checked arithmetic.
- **No external subject-expert sign-off exists.** The release does not claim it.
- The supplementary induction chapter stays `planned` / `draft` and is not in the
  student navigation. Its route returns 404.
- All content remains original BoardPrep material. No textbook, guidebook,
  specimen paper or previous-year question was reproduced.

### MCQ interaction

`PracticeCard` is now a client component. A student can select an option, press
**Check answer**, see whether the answer is correct, and read the explanation and
common mistake. **Try again** resets the question. Non-MCQ questions keep the
reveal-on-request answer. This was verified in the browser.

## D. GitHub

- Feature branch HEAD before this release: `2619f643`.
- Release commit: the commit that contains this report.
- PR: https://github.com/adilparsh-code/Target95/pull/133
- Merge status: fast-forward of `main` to the release commit. The repository
  environment has no GitHub token and no `gh` CLI, so the PR page itself could
  not be edited or marked merged through the API.
- Main branch commit: the same release commit after the fast-forward push.

## E. Production deployment

- Platform: Vercel, Git integration on `main` (documented in `DEPLOYMENT.md`).
- Deployment trigger: push of the release commit to `main`.
- Deployment status and commit: verified after the push in the final delivery
  message and, when the deployment finishes, on https://target95.vercel.app.
- Environment variables were not changed.

## F. Remaining issues

1. **No external subject-expert sign-off.** Recorded honestly in every chapter.
2. **PR #133 metadata is stale.** The body still describes the earlier audit.
   Section 8 of `cisce-mathematics-qa-audit-2026-12-10.md` holds replacement text.
   No token is available to update it.
3. **ICSE X and ISC XII syllabus baselines are `official-reported`.** The cisce.org
   documents returned HTTP 403 in this environment; the ISC XII PDF was read from
   a hosted copy carrying the CISCE notice.
4. **Fractional exponents** remain inline (`x^(1/2)`) because no math renderer is
   installed. This matches the rest of the platform.
5. **Supplementary induction chapter** has no student-facing home. The product
   still needs a decision on showing supplementary resources.
6. **ICSE IX Biology and ISC XII Chemistry** remain unregistered drafts; they are
   outside this release.

## G. Final decision

**SUCCESSFULLY PUBLISHED AND VERIFIED ON PRODUCTION** if section E verifies the
deployed commit and the production smoke test passes. Otherwise the honest
decision is **IMPLEMENTED BUT DEPLOYMENT BLOCKED**, and the final message says
exactly which step failed.
