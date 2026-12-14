# BoardPrep Question Bank Validation Report

**Date:** 11 December 2026
**Scope:** All published ICSE/ISC BoardPrep chapter files after the 11 December publishing batch.
**Method:** `validateChapterRecord` from `src/lib/boardprepContentSchema.mjs`, `scripts/audit-boardprep-strict.mjs`, a duplicate-prompt scan, key-position counts and sampled answer checks. No question was counted unless its chapter file is registered and published.

## Totals

| Metric | Value |
|---|---:|
| Published chapters | 188 |
| Published questions | 3,202 |
| Published MCQs | 1,096 |
| Chapters with a schema error | 0 |
| Duplicate question IDs | 0 |
| Missing answers | 0 |
| Answers shorter than the schema minimum | 0 |
| Explanations shorter than 20 characters | 0 |
| MCQ answer that does not match the keyed option | 0 |
| MCQ with fewer than three options | 0 |
| Chapter files that fail JSON parsing | 0 |

## Question types

| Type | Count |
|---|---:|
| MCQ | 1,096 |
| Short answer | 787 |
| Analytical | 487 |
| Fill in the blank | 412 |
| Long answer | 365 |
| HOTS | 30 |
| Transformation | 15 |
| Extract | 10 |

## MCQ key distribution

Every strict-22 bank published in this pass (ICSE X Physics 8, ICSE X Chemistry 12, ISC XII Physics 10, ISC XII Chemistry 10) has a 2/2/2/2 key distribution across A, B, C and D. The new ISC XI Chemistry chapter has 8 MCQs distributed 1/3/3/1. The older ICSE IX Biology bank keeps its original distribution (for example 0/5/1/0), which is a cosmetic weakness rather than a correctness defect, because each key was checked against its option text.

## Duplicate check

The migration validator compares normalised prompts inside each subject. One duplicate was found in ISC XII Chemistry: the haloalkanes and alcohols chapters both asked "Which of the following has the highest boiling point?" with different options. Both prompts were made specific ("Which of these halogenoalkanes..." and "Which of these compounds..."). The check now reports zero duplicates.

A cross-subject scan still finds two repeated prompt stems between different subjects. They are generic stems with different options and answers, and the validator's subject scope treats them as separate. They are listed here for transparency, not as errors.

## Sampled answer checks

| Sample | Result |
|---|---|
| ICSE X Physics: Ohm's law, pulley efficiency, echo distance | Answers recalculated and correct |
| ICSE X Chemistry: moles in 44 g of carbon dioxide | Correct |
| ISC XII Chemistry: ethanol oxidation yield, Mn2+ magnetic moment, cell EMF to K | Answers recalculated and correct |
| ISC XII Physics: capacitor charge and energy, half-life decay | Answers recalculated and correct |
| ISC XI Chemistry: orbital count, d-subshell capacity, de Broglie wavelength, photon energy, configurations of Cr and Cu | Answers recalculated and correct |

## Not verified

- No exhaustive per-question factual review of all 3,202 questions was done. The sample above is a spot-check.
- Distractor quality, difficulty calibration and examination-board style were not independently judged.
- No duplicate check runs across all 47 subjects with a single global scope; the validator scopes prompts per subject.
- No question was compared with a previous-year paper, because no board paper was used as a source.

## Verdict

The bank is structurally valid and internally consistent: every published answer exists, every MCQ key points at a real option, answers match options, and no duplicate IDs or chapter-level duplicate prompts remain. Academic correctness is supported by sampling, not by an exhaustive review.
