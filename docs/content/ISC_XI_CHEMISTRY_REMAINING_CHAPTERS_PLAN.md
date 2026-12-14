# ISC XI Chemistry — content and review status

**Updated:** 14 December 2026  
**Branch:** `feat/boardprep-icse-isc-completion`  
**Syllabus baseline:** ISC Chemistry, Year 2027 registry.

## Registry reconciliation

The current `isc/class-11/chemistry/subject.json` registry contains **nine** entries: four published and five file-backed drafts. There are no additional planned entries in this registry. The older 15-entry / 11-planned inventory in this document was superseded by the current registry and must not be used as the execution baseline.

## Published chapters

- Mole Concept and Stoichiometry — `chapters/mole-concept-stoichiometry.json`
- Structure of Atom — `chapters/structure-of-atom.json`
- Periodic Table and Periodicity — `chapters/periodic-table-and-periodicity.json`
- Chemical Bonding — `chapters/chemical-bonding.json`

## Five file-backed drafts awaiting Chemistry teacher review

Each draft contains 22 practice questions (110 total across the five files). All remain `reviewStatus: "draft"`; do not publish until a Chemistry teacher reviews and approves the content.

| Chapter | File |
|---|---|
| Chemical Thermodynamics | `chapters/chemical-thermodynamics.json` |
| Equilibrium | `chapters/equilibrium.json` |
| Redox Reactions | `chapters/redox-reactions.json` |
| Organic Chemistry: Some Basic Principles and Techniques | `chapters/organic-chemistry-some-basic-principles-and-techniques.json` |
| Hydrocarbons | `chapters/hydrocarbons.json` |

## Review checklist

- Verify that each chapter maps accurately to the official ISC Year 2027 syllabus.
- Recheck equations, reaction conditions, oxidation numbers, units and numerical solutions.
- Assess explanations, worked examples, question difficulty and distractor quality.
- Review diagrams/figure descriptions for accuracy and instructional value.
- Check that no textbook, guidebook or specimen-paper wording has been copied.
- Record the teacher's review outcome and corrections before changing any chapter status.

## Automated validation

The strict audit currently passes for all nine registered Chemistry chapter files. It checks schema, required question fields, duplicate prompts/IDs and MCQ key consistency. GitHub Actions run [#1257](https://github.com/adilparsh-code/Target95/actions/runs/49306999623) also passed the complete validation workflow, production build, unit tests and Firestore emulator tests.

These automated checks do not constitute Chemistry teacher approval. Keep all five new chapters in draft until the academic review is recorded.