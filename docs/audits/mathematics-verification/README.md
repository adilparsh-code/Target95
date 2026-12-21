# CISCE Mathematics — 1,160-question verification workstream

**Baseline main SHA:** `effdd3ab33a129c3a092fed37612bb7cca34f965`  
**Audit branch:** `audit/cisce-math-1160-question-verification`  
**Purpose:** establish an immutable question-level inventory and track mathematical recomputation, defect evidence, teacher approval and device QA.

## Published inventory

| Board / class | Published chapters | Questions | MCQs | Structural findings | Answer/key mismatches |
|---|---:|---:|---:|---:|---:|
| ICSE IX | 14 | 372 | 69 | 0 | 0 |
| ICSE X | 18 | 396 | 144 | 0 | 0 |
| ISC XI | 17 | 238 | 104 | 0 | 0 |
| ISC XII | 7 | 154 | 56 | 0 | 0 |
| **Total** | **56** | **1,160** | **373** | **0** | **0** |

The planned supplementary ISC XI Mathematical Induction chapter is intentionally excluded; it is not one of the 17 published chapters.

## Ledger files

- `icse-class-ix.tsv` — 372 question rows.
- `icse-class-x.tsv` — 396 question rows.
- `isc-class-xi.tsv` — 238 question rows.
- `isc-class-xii.tsv` — 154 question rows.

Each row includes the question ID, chapter, type, difficulty, marks, prompt, stored answer, current status, notes and source JSON blob SHA.

## Mathematical recomputation progress

- ISC XII first batch: Relations and Functions 22/22 pass; Matrices and Determinants 22/22 pass; Calculus 22/22 pass. Total 66 passes, no defects.
- ISC XII second batch: Linear Programming 20/22 pass with two defects; Probability 21/22 pass with one defect; Three-Dimensional Geometry 22/22 pass. Total 63 passes, 3 defects (PR #214).
- ISC XII final batch: Vector Algebra 22/22 pass.
- **ISC XII first-pass review complete:** all 7 published chapters / 154 questions examined; 151 AI-assisted passes, 3 defects and no needs-review items.

- ISC XI first batch: Sets 14/14 pass; Relations and Functions 14/14 pass; Trigonometric Functions 14/14 pass. Total 42 passes, no defects.
- ISC XI second batch: Complex Numbers 14/14 pass; Quadratic Equations 14/14 pass; Linear and Quadratic Inequalities 14/14 pass. Total 42 passes, no defects.
- ISC XI third batch: Permutations and Combinations 14/14 pass; Binomial Theorem 14/14 pass; Sequences and Series 14/14 pass. Total 42 passes, no defects.
- ISC XI fourth batch: Straight Line 14/14 pass; Circles 14/14 pass; Conic Sections 14/14 pass. Total 42 passes, no defects.
- ISC XI fifth batch: Introduction to 3D Geometry 14/14 pass; Limits 14/14 pass; Derivatives 14/14 pass. Total 42 passes, no defects.
- ISC XI final batch: Statistics 14/14 pass; Probability 14/14 pass. Total 28 passes, no defects.
- **ISC XI first-pass review complete:** all 17 published chapters / 238 questions examined; 238 AI-assisted passes, no defects or needs-review items.

- ICSE IX first batch: 73 passes, 4 defects and 1 needs-review out of 78 questions.
- ICSE IX second batch: Rational and Irrational Numbers 25/28 pass with 3 defects; Expansions 30/30 pass; Factorisation 29/30 pass with 1 defect. Total: 84 passes, 4 defects out of 88. Fixes are in PR #210.
- ICSE IX third batch: 76 passes and 4 defects out of 80 questions (PR #211).
- ICSE IX fourth batch: Triangles 25/26 pass with one defect; Rectilinear Figures 22/24 pass with two defects; Statistics 22/24 pass with one defect and one needs-review. Total: 69 passes, 4 defects, 1 needs-review out of 74 (PR #212).
- ICSE IX final batch: Mensuration 25/26 pass with one needs-review; Trigonometry 23/26 pass with three domain defects. Total: 48 passes, 3 defects, 1 needs-review out of 52 (PR #213).
- **ICSE IX first-pass review complete:** all 14 published chapters / 372 questions examined; 350 AI-assisted passes, 19 defects and 3 needs-review items.

- ICSE X Arithmetic Progression: 22/22 AI-assisted recomputed passes.
- ICSE X Banking: 22/22 AI-assisted recomputed passes.
- ICSE X Circles: 21/22 AI-assisted recomputed passes; one angle-label defect found in `icse-10-math-q-circles-07`, corrected in PR #203 (not yet merged).
- First batch: 65 passes / 1 defect out of 66 questions.
- Second batch: Constructions 22/22 pass; Coordinate Geometry: Reflection 21/22 pass with one wording clarification pending; Factorisation of Polynomials 22/22 pass.
- Third batch: GST 22/22 pass; Loci 22/22 pass; Matrices 20/22 pass with two defects (PR #205).
- Quadratic Equations: 22/22 questions recomputed in the focused review recorded in PR #159.
- Fourth batch: Probability 22/22 pass; Ratio and Proportion 22/22 pass; Shares and Dividends 22/22 pass.
- Fifth batch: Linear Inequations 22/22 pass; Similarity 21/22 pass with one defect (PR #206); Mensuration: Cylinder, Cone and Sphere 22/22 pass.
- Final batch: Statistics 21/22 pass with one clarification pending (PR #208); Trigonometry 21/22 pass with one domain defect (PR #207).
- **ICSE X complete first-pass review:** all 18 published chapters / 396 questions examined; 389 AI-assisted recomputed passes, 5 defects and 2 needs-review items. These are not independent teacher approvals.

Detailed notes: `icse-class-x-first-batch-review.md`.

## What these checks establish

- Every published chapter JSON was fetched and parsed.
- Question IDs, prompts, stored answers and explanations were checked for presence.
- MCQ options and correct-index bounds were checked.
- MCQ stored answer text was compared with the option selected by `correctIndex`.
- All 1,160 questions are represented in the ledgers.
- The 373 MCQs have zero stored-answer / keyed-option text mismatches.
- No structural findings were found by these checks.

## What these checks do not establish

**The inventory step itself did not mark questions verified.** The first 66 ICSE X questions now have a separate AI-assisted recomputation record (65 passes, 1 defect); ICSE X has no unreviewed questions in this first pass; ICSE IX has no unreviewed questions in this first pass. Across all 1,160 questions, 1,128 are AI-assisted recomputed passes, 27 are defects and 5 are needs-review. Matching an answer string to an MCQ key does not prove that the keyed answer is mathematically correct. All ledger rows remain `PENDING_MATH_REVIEW` unless a reproducible mathematical recomputation is separately recorded.

The next review pass must recompute results independently, check explanations and assumptions (including units, domains, rounding, diagrams and edge cases), and record exact evidence per question. Diagram-dependent or ambiguous items must remain `NEEDS_REVIEW` until reviewed by a qualified human.

## Independent teacher sign-off

Not yet recorded. Approval must come from a separate qualified Mathematics teacher and identify:
- reviewer identity and qualification;
- board/class and question range reviewed;
- exact source commit SHA;
- review date and signed approve / request-changes decision.

An AI-assisted review or an internal content status is not independent teacher approval.

## Desktop and mobile QA

A new live production desktop interaction sample covered one representative chapter in each class on 21 Dec 2026. The actual browser viewport was approximately 980–1024px × 768–1000px (not the requested 1440×900). Chapter lists, breadcrumbs, previous/next navigation, MCQ selection, check-answer feedback, explanations and retry worked in the four sampled chapters; no horizontal overflow or failed navigation requests were observed. Details: `four-class-desktop-qa-2026-12-21.md`.

Mobile 390×844 and 320px QA remains blocked because the browser tool has no device/viewport emulation. Direct console inspection is also blocked. Tab focus was exercised but Enter/Space behavior was not conclusively recorded. Formula notation is readable, but fractions remain inline text rather than dedicated KaTeX/MathJax/MathML layout.

## Release gate

Do not merge this audit branch, publish content changes, or promote a production release until mathematical recomputation, independent teacher approval, desktop/mobile QA, regression tests and exact-SHA CI evidence are complete.