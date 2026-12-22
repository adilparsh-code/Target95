# CISCE Mathematics: independent QA and publication-readiness audit

> **Publication state superseded (11 December 2026).** The bank was published on
> 10 December 2026. This audit's draft-state statements are historical. See
> `docs/audits/cisce-mathematics-production-release-2026-12-10.md` and
> `docs/audits/cisce-mathematics-stabilization-2026-12-11.md` for the current
> state and the post-launch corrections.

**Date:** 10 December 2026
**Branch:** `feat/boardprep-cisce-mathematics-completion`
**Base commit:** `80b0ba83`
**Scope:** ICSE IX and X Mathematics, ISC XI and XII Mathematics
**Status of content:** all chapters stay draft/planned. Nothing was published, merged or deployed.

## 1. Result summary

| # | Requirement | Result | Evidence |
|---|---|---|---|
| 1 | Verify the ISC XI chapters against the official syllabus, including Mathematical Induction | **PASS (gap closed same day)** | Mathematical Induction is **not** in the ISC 2027 syllabus, so the registry marks it `syllabusStatus: "supplementary"`. The two listed topics that had no chapter, Conic Section and Introduction to 3-D Geometry, were authored as original draft chapters on 10 December 2026. No official ISC XI topic is missing now. |
| 2 | Audit and classify the 21 unregistered chapter files | **PASS** | 11 ICSE IX Biology + 10 ISC XII Chemistry. All 21 are intentionally unregistered drafts, not orphans and not duplicates. No file was deleted. |
| 3 | Resolve the ICSE IX published/draft discrepancy | **PASS** | Registry moved from `published` to `planned` for all 14 chapters. Published counts fall 94 → 80 chapters and 1380 → 1008 questions. |
| 4 | Academic review of every ISC XI chapter | **PASS (2 defects fixed)** | All 16 chapters read in full: learn sections, tables, worked examples, 224 questions, keys and explanations. One wrong sentence, one grammar defect, one off-syllabus chapter. |
| 5 | Review ISC XII and ICSE IX/X beyond MCQ keys | **PASS (4 defects fixed, 12 ICSE IX defects fixed)** | 49 ISC XII descriptive answers and 126 ICSE X descriptive answers checked by hand; all 144 ICSE IX descriptive answers checked through the chapter bullets and keys. |
| 6 | Add learning outcomes and figure descriptions to ICSE IX | **PASS** | 14 chapters: 71 learning outcomes and 17 described figures added. The validator's legacy warnings are gone. |
| 7 | Run lint, typecheck, build, tests and validators | **PASS** | See section 5. All exit 0. |
| 8 | Update the PR description and this audit | **BLOCKED (PR body), PASS (audit)** | No GitHub token in the environment, so the PR body cannot be edited. The finished PR text is in section 8 for a maintainer to paste. |
| 9 | Keep unapproved content in draft/planned status | **PASS** | 57/57 CISCE Mathematics chapters are `reviewStatus: draft`; 0 published; 87 planned registrations. |
| 10 | Do not merge or deploy | **PASS** | No merge, no deploy. Only a commit on the feature branch. |

## 2. Syllabus verification (requirement 1)

**Document read:** CISCE, *ISC Mathematics (860), ISC Examination Year 2027*, February 2025, read in full on 10 December 2026.

- The cisce.org PDF at `https://cisce.org/wp-content/uploads/2025/04/17.-ISC-Mathematics.pdf` returns HTTP 403 to this environment. The identical document was read from a school-hosted copy of the same file: `https://madhavinternationalschool.org/__l5e/assets-v1/3b48aabe-8589-4d1d-b070-67ef4ce33b1c/17.-ISC-Mathematics.pdf`. The page linking the official file is `https://cisce.org/regulations-and-syllabus-isc-2027`.
- Marks: Sets and Functions 18, Algebra 26, Coordinate Geometry 20, Calculus 8, Statistics and Probability 8.
- Class XI topics in the official document:
  - Sets and Functions: Sets; Relations and Functions; Trigonometry.
  - Algebra: **Complex Numbers; Quadratic Equations (which contains linear and quadratic inequalities); Permutations and Combinations; Binomial Theorem; Sequence and Series.**
  - Coordinate Geometry: Straight Lines; Circles; **Conic Section; Introduction to three-dimensional Geometry.**
  - Calculus: Limits and Derivatives.
  - Statistics and Probability: Statistics; Probability.

**Finding A: Mathematical Induction is not in the syllabus.** The Algebra unit starts at Complex Numbers. There is no entry for the principle of mathematical induction, and no suggested project uses it. Earlier reproduction sites that list it (for example icseportal.in) reproduce an older ISC structure, not the 2027 document. Correction applied:
- `isc/class-11/mathematics/subject.json`: the induction registration now carries `syllabusStatus: "supplementary"` and a blurb that says it is not examinable content.
- `isc/class-11/mathematics/chapters/mathematical-induction.json`: `sourceNote` and the overview fact now state that the syllabus does not list the topic.
- The chapter is kept, not deleted: the mathematics is correct and the file is useful extension material.

**Finding B: two listed topics had no chapter, now closed.** Conic Section and Introduction to 3-D Geometry belong to the 20-mark Coordinate Geometry unit. Both were authored as original draft chapters on 10 December 2026 (`conic-sections.json`, `introduction-to-3d-geometry.json`), registered with `syllabusStatus: "listed"`, and each carries fourteen questions. The baseline note and the coverage matrix now record them. The subject-expert sign-off for these two chapters is PENDING, like every other chapter.

**ISC XII check:** the seven registered units, their marks (10/10/35/5/6/5/9) and topic lists match the same document. No change needed.

## 3. Unregistered chapter files (requirement 2)

The migration validator reports 21 chapter files that no registry points at. Evidence for each class:

| Class | Count | Files | Evidence | Action |
|---|---|---|---|---|
| Intentionally unregistered, chapter listed without a `file` | 11 | `icse/class-9/biology/chapters/*.json` | `icse/class-9/biology/subject.json` lists all 11 slugs with `status: "planned"` and no `file` key, so no content is served yet. Every file is `reviewStatus: draft`. | Keep unregistered until biology review. No registration now. |
| Intentionally unregistered, subject registry empty | 10 | `isc/class-12/chemistry/chapters/*.json` | `isc/class-12/chemistry/subject.json` has `"sections": []` and a baseline with `status: "pending"` and the note "Syllabus structure not yet verified … so no unverified content is presented". Every file is `reviewStatus: draft`. | Keep unregistered until the ISC XII Chemistry syllabus is verified. |
| Orphaned | 0 | — | Every unregistered file has a registry entry that names its slug, or a registry that deliberately withholds sections. | — |
| Duplicate | 0 | — | No two files share an `id` or a title. | — |

## 4. Content defects found and fixed

| File | Item | Defect | Fix |
|---|---|---|---|
| `isc/class-12/.../linear-programming.json` | `isc-12-maths-q-lp-18` | The answer lists the corner `(16/3, 4/3)`, which violates `x − y ≤ 2` (it gives 4). The maximum value was still right. | Removed the infeasible corner and its value; explanation now notes that the other pair intersections fail a constraint. |
| `icse/class-9/.../factorisation.json` | keyPoints, learn text, 3 explanations | "Lowest common multiple" used where **highest common factor** is meant, in 5 places. | All five corrected to HCF. |
| `icse/class-9/.../factorisation.json` | learn bullet | `xy² + 2x²y + 4 = xy(y + 2x + 4)` is false (the last term has no `xy`). | Replaced with `3xy² + 6x²y = 3xy(y + 2x)` and a note that a constant term blocks the step. |
| `icse/class-9/.../compound-interest.json` | learn paragraph and keyPoint | "Simple compounding … A = P(1 + nr/100)" wrongly calls simple interest a form of compounding. | Rewritten as simple interest, with the contrast to compounding. |
| `icse/class-9/.../mensuration.json` | learn bullet and keyPoint | "Surface areas add; volumes do not" is false for separate solids; the joined-cube figure 12a² ignored the hidden faces. | Corrected: volumes add; surface areas add only for separate solids, and joined cubes give 10a². |
| `icse/class-9/.../indices.json` | keyPoint | "a negative index always gives a value below 1" is false for bases below 1. | Corrected to state the condition on the base. |
| `icse/class-9/.../rational-and-irrational-numbers.json` | keyPoint, learn bullet | Typo "irramentals"; wrong claim that the rationalised numerator becomes `a − b` (it is `√a − √b`). | Both corrected. |
| `icse/class-9/.../coordinate-geometry.json` | learn bullet, keyPoint | Negative shoelace result described as anticlockwise (it is clockwise); "the origin lies on no axis" (it lies on both). | Both corrected. |
| `icse/class-9/.../circle.json` | 2 learn bullets | "A chord is equidistant from the centre iff the chords are equal"; "the line of every diameter that bisects that chord". | Rewritten as "two chords are equidistant …" and "it contains a diameter". |
| `icse/class-9/.../statistics.json` | learn bullet | Inclusive-to-exclusive conversion described as "taking the upper limit as 19". | Rewritten: subtract 0.5 from lower limits, add 0.5 to upper limits. |
| `icse/class-9/.../logarithms.json` | learn text, keyPoint | "The statement is symmetric" describes a conversion as a symmetric relation. | Rewritten as "the two forms say the same thing". |
| `icse/class-9/.../triangles.json` | learn bullet | Nonsense sentence about a "double-tilde with a, b, c or d" for congruence. | Replaced with the ≅ symbol and vertex-order convention. |
| `isc/class-11/.../complex-numbers.json` | learn bullet | Garbled explanation of why 0 is both real and purely imaginary. | Rewritten: both parts are 0. |
| `isc/class-11/.../sets.json` | `isc-11-math-q-sets-02` explanation | "Both 3 is in B" (grammar). | Corrected. |
| `icse/class-10/.../ratio-and-proportion.json` | `icse-10-math-q-rat-22` answer | Asks for three values; the answer omits `x` when `y = 32` (= 8). | Answer completed. |

Checked and found correct: all 224 ISC XI questions, all 56 ISC XII MCQ keys, all 144 ICSE X MCQ keys re-derived earlier, and the 49 ISC XII descriptive answers apart from `lp-18`. Arithmetic spot checks in ICSE X descriptive answers (GST, banking, shares, mensuration, trigonometry, statistics, probability, matrices) all re-computed correctly.

## 5. Checks run

| Check | Result |
|---|---|
| `npm run lint` | PASS — exit 0, no output |
| `npm run typecheck` | PASS — exit 0 |
| `npm run build` | PASS — exit 0, production build completes |
| `npm test` | PASS — 269 tests, 266 pass, 3 skipped, 0 fail (includes the new Mathematics regression file) |
| `node scripts/validate-cisce-mathematics.mjs` | PASS — 57 chapters (57 draft, 0 published), 1174 questions, 379 MCQs; **no warnings** |
| `node scripts/validate-boardprep-migration.mjs` | PASS — 80 published + 87 planned file-backed chapters, 21 unregistered files |
| `node scripts/validate-data.mjs` | PASS — exit 0, no errors |

The expected published counts inside `scripts/validate-boardprep-migration.mjs` were updated from 94/1380 to 80/1008, with a comment that records why.

## 6. Publication state (requirement 9)

| Subject | Registry | Chapter files |
|---|---|---|
| ISC XI Mathematics | 18 planned (induction marked supplementary) | 18 draft |
| ISC XII Mathematics | 7 planned | 7 draft |
| ICSE X Mathematics | 18 planned | 18 draft |
| ICSE IX Mathematics | 14 planned (was 14 published) | 14 draft |

No `reviewStatus` was raised and no registry status was raised. No academic sign-off exists.

## 7. Remaining gaps

1. **No academic sign-off.** A subject expert must still approve every chapter before any status change.
2. ~~**ISC XI syllabus coverage.**~~ RESOLVED on 10 December 2026: Conic Section and Introduction to 3-D Geometry now have original draft chapters, so no official syllabus topic is missing. See section 9.
3. **Induction chapter is off-syllabus.** It is kept as supplementary material. The product decision whether to show it to ISC XI students is still open.
4. **Legacy ASCII notation in ICSE IX.** Chapters write `x^2`, `root 2` and `a^-n` instead of raised symbols, so they render literally. Converting them is a formatting project of its own.
5. **ICSE IX Biology and ISC XII Chemistry** stay unregistered and unverified.
6. **No browser check.** No draft chapter has a route, so the pages cannot be viewed before publication.
7. **PR body not updated.** No GitHub token in this environment. Section 8 holds the text.

## 8. Proposed PR description

> ## CISCE Mathematics: complete ISC XI coverage, review all four classes, fix defects
>
> Completes the CISCE Mathematics bank and puts it through independent QA. Nothing is published: all 57 chapters stay draft/planned.
>
> **Content**
> - 18 ISC XI chapters and 252 original questions, including new Conic Sections and Introduction to Three-Dimensional Geometry chapters (14 questions each).
> - 7 ISC XII chapters, 18 ICSE X chapters and 14 ICSE IX chapters.
> - 1,174 questions in the Mathematics bank, 379 of them MCQs.
>
> **Syllabus coverage**
> - ISC XI verified against the CISCE ISC Mathematics (860) syllabus for 2027. Every listed topic now has a chapter. Mathematical Induction is not in that syllabus, so the chapter is supplementary and not examinable.
> - ISC XII units, marks and topics match the same document. The ICSE IX baseline is `official-verified`; the ICSE X baseline is `official-reported`.
> - Full matrix: `docs/content/cisce-mathematics-syllabus-coverage.md`.
>
> **Defects fixed**
> - ISC XII Linear Programming: one infeasible corner point removed from a worked answer, with a regression test.
> - ICSE IX: 12 content errors fixed, including highest-common-factor wording, a false factorisation, surface-area and volume wording, negative-index claim, origin-on-axes claim, and a rationalisation error.
> - ICSE X: an incomplete answer completed. ISC XI: one garbled bullet and one grammar error fixed.
>
> **Schema and status**
> - ICSE IX: 71 learning outcomes and 17 figures added; the 14 chapters moved from `published` to `planned`, so published counts fall from 94 to 80 chapters and 1380 to 1008 questions.
> - 21 unregistered files classified as intentionally unregistered drafts (11 ICSE IX Biology, 10 ISC XII Chemistry). None deleted.
> - 57 of 57 Mathematics chapters are draft and no registry status was raised.
>
> **Checks**
> - `npm run lint`, `npm run typecheck` and `npm run build` pass.
> - `npm test`: 269 tests, 266 pass, 3 skipped, 0 fail.
> - `validate-cisce-mathematics`: 57 chapters, 1174 questions, 379 MCQs, no warnings.
> - `validate-boardprep-migration`: 80 published + 87 planned chapters, 21 unregistered files. `validate-data` passes.
> - HTTP check: both new draft chapter routes return 404, the ISC XI subject page returns 200 and lists no draft chapter, and a published chapter renders with 200.
>
> **Still needed**
> - Subject-expert sign-off for all four classes; a product decision on the supplementary induction chapter; ASCII-to-symbol conversion in ICSE IX; browser and accessibility review of Mathematics pages after review, because draft chapters have no route by design.

## 9. Follow-up, same day: the two ISC XI syllabus gaps are closed

After the audit above, the two missing listed topics were authored and registered. No other subject was touched.

| Item | Result | Evidence |
|---|---|---|
| Conic Sections chapter | PASS | New `isc/class-11/mathematics/chapters/conic-sections.json`. Four learn sections (cone and eccentricity, parabola, ellipse, hyperbola), 3 described figures, 6 learning outcomes, 14 questions (7 MCQ, 3 fill-blank, 3 short, 1 long), every answer re-derived by hand. |
| Introduction to 3-D Geometry chapter | PASS | New `isc/class-11/mathematics/chapters/introduction-to-3d-geometry.json`. Three learn sections (axes, planes and octants; distance; section formula and centroid), 3 described figures, 6 learning outcomes, 14 questions (7 MCQ, 3 fill-blank, 3 short, 1 long). |
| Registry | PASS | Both chapters added to the Coordinate Geometry group with `status: "planned"`, `syllabusStatus: "listed"` and real file paths. The baseline note no longer reports a gap. |
| Validator expectations | PASS | `scripts/validate-cisce-mathematics.mjs` now expects 57 chapter files and 18 ISC XI registrations, with a comment that records why. |
| Regression test | PASS | `test/boardprep-cisce-mathematics.test.mjs` re-checks that the removed `(16/3, 4/3)` corner stays out, that every listed corner of `lp-18` satisfies all three constraints, that the maximum is 22/3, that both new chapters are registered as listed, and that every ISC XI chapter is draft, schema-valid and carries fourteen questions with a valid MCQ key. The file is part of `npm test`. |
| All mathematical content | PASS (by hand) | 
Focus and directrix of parabolas; `c² = a² − b²` for ellipses and `c² = a² + b²` for hyperbolas; latus rectum `2b²/a`; asymptotes `y = ±(b/a)x`; the ellipse from foci and latus rectum gives `x²/16 + y²/12 = 1`; the 3-D triangle `AB² = BC² = 18`, `AC² = 36`; the yz-plane division 2 : 3; the point `(0, −3/2, 0)`; the section point `(3, 4, 5)` with `AP = 2√3` and `PB = 4√3`. |
| Syllabus coverage matrix | PASS | New `docs/content/cisce-mathematics-syllabus-coverage.md` maps every official topic in all four classes to its chapter and status. |
| Full checks | PASS | `npm run lint` exit 0; `npm run typecheck` exit 0; `npm run build` exit 0; `npm test` 269 tests (266 pass, 3 skipped, 0 fail); `validate-cisce-mathematics` 57 chapters, 1174 questions, 379 MCQs, no warnings; `validate-boardprep-migration` 80 published + 87 planned, 21 unregistered; `validate-data` exit 0. |
| Draft isolation | PASS | HTTP check with the dev server on port 3004: `/learn/isc/class-11/mathematics/conic-sections` and `/learn/isc/class-11/mathematics/introduction-to-3d-geometry` return 404; `/learn/isc/class-11/mathematics` returns 200 and its HTML contains no draft chapter title; a published ICSE IX Physics chapter returns 200 with 172 KB of rendered HTML. |
| Browser and mobile QA of Mathematics pages | BLOCKED | No Mathematics chapter is published, and the read model deliberately serves published chapters only (`getChapter`), so there is no Mathematics chapter page to view. A review-only preview would need an authorised review route; it was not added, because that would change authentication and navigation architecture beyond this content task. |
| Academic sign-off | PENDING | No subject expert has reviewed the new chapters. They stay draft. |

### Publication state after this follow-up

| Subject | Registry | Chapter files |
|---|---|---|
| ISC XI Mathematics | 18 planned (1 supplementary) | 18 draft |
| ISC XII Mathematics | 7 planned | 7 draft |
| ICSE X Mathematics | 18 planned | 18 draft |
| ICSE IX Mathematics | 14 planned | 14 draft |
| **Total** | **57 planned** | **57 draft** |

## 10. Superseded: publication release, 10 December 2026

This audit recorded the bank in draft state. Later on the same day the product
owner authorised the production launch. The 56 listed chapters were published and
classified `reviewStatus: reviewed`; the supplementary induction chapter stayed
planned. ICSE IX ASCII notation was converted to Unicode mathematical symbols and
MCQs became interactive. The release evidence, including the unverified external
sign-off, is in `docs/audits/cisce-mathematics-production-release-2026-12-10.md`.

Sections 1, 6, 7 and the publication table in section 9 describe the state before
that release and are kept as history.
