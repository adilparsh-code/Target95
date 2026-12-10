# Target95 V1.0 — Academic Content Audit (2028 CISCE)

**Audit date:** 9 December 2026  
**Branch:** `release/v1.0-launch-track`  
**PR:** #130 (Draft; no merge or deployment)  
**Scope:** ISC XI/XII syllabus registry and lesson samples; ICSE IX/X Java curriculum metadata; Boolean Algebra, K-Map and combinational-logic sample data.  
**Sources:** Official CISCE 2028 ISC Computer Science (868) and ICSE Computer Applications (86) syllabus PDFs linked below.

## Findings

| Area | Finding | Action |
|---|---|---|
| ISC XI registry | 14 topic records are present, while the 2028 official syllabus structure has 13 top-level topic clusters. The separate recursion/debugging record is not a standalone syllabus unit. | Reclassify as a supporting skill; retain valid learning material under mapped topics. |
| ISC XII registry | 12 topic records include Stack, Queue, Trees, Complexity and supplemental Python as distinct entries. The official 2028 syllabus organizes theory into Boolean Algebra, Computer Hardware and programming/algorithmic areas. | Reconcile topic hierarchy and labels; do not market subtopics as independent official units. |
| ISC XII Boolean Algebra | Content includes truth tables, Boolean laws, SOP/POS, minterms/maxterms and K-Map bridge. The explicit propositional-logic coverage is incomplete: implication, biconditional, excluded middle, contradiction, converse/inverse/contrapositive and formula classification need their own treatment. | Added an explicit propositional-logic bridge to the lesson data. Continue answer and classroom review. |
| ISC XII Hardware | Encoder/decoder/MUX, half/full adder and universal-gate material exists. | Check every equation/table/diagram; presence is not approval. |
| ICSE X scope | Class X registry description currently includes 2D arrays and matrix operations. The official 2028 ICSE X Arrays topic is single-dimensional arrays. | Flag the 2D material for exclusion from ICSE X syllabus lessons unless it belongs to another course. |
| Shared Java generated practice | `javaCurriculum.js` generates generic prompts and placeholder programs from topic labels (for example, “Apply X correctly”). These are not authentic chapter-specific assessments. | Replace with independently authored, executable questions before student publication. |
| Publication gate | ISC verified chapter allowlists are empty and route gates remain enforced. | Keep every chapter locked until all academic, provenance and UX checks pass. |

## First content correction — Boolean Algebra

Added a separate `propositionalLogic` section to `src/app/data/iscXIIBooleanAlgebra.js`, distinct from the existing Boolean simplification `lawDeck`. It covers implication, biconditional, double negation, excluded middle, contradiction, De Morgan's propositional forms, converse, inverse, contrapositive, a worked statement example, their truth table, and valid/unsatisfiable/contingency/satisfiable classifications.

This is an authored content improvement, not academic approval. The lesson remains REVIEW until full syllabus, answer, diagram, provenance and student-facing QA is complete.

## No chapter promoted to READY

No verified chapter ID was added to either allowlist. Before any chapter becomes READY, verify its official topic mapping, authoring/provenance, independent academic correctness, every key/answer, executable code and sample I/O, marks/edge cases, route/assets, desktop/mobile layout, keyboard access and image descriptions.

## Primary CISCE syllabus references

- ISC Computer Science (868), Examination Year 2028: https://cisce.org/wp-content/uploads/2026/01/25.-Computer-Science.pdf
- ICSE Computer Applications (86), Examination Year 2028: https://cisce.org/wp-content/uploads/2026/01/18.-Computer-Applications.pdf


## Hardware and Java follow-up — 10 December 2026

- Half Adder: all four rows and equations S=A XOR B, C=AB were checked against the two-bit binary sum; all rows are consistent.
- Full Adder: all eight rows and equations S=A XOR B XOR Cin, Cout=AB+ACin+BCin were checked against the three-bit sum; all rows are consistent.
- Encoder: one-hot input assumption and output bit order are now explicit.
- Decoder: active-HIGH/enabled-table assumption is now explicit.
- MUX: select truth table and sum-of-products equation agree; explanation added.
- DEMUX: output equations and D=0/D=1 cases documented.
- Java curriculum generator: topic-generated prompts/solutions are scaffolding, not genuine assessment questions. Added helpers to identify and filter these generic items; all consumer paths still need migration and replacement with authored items.

**No ISC chapter is promoted to READY.** Java lessons have not all been compiled/executed; this is a source-level audit, not complete runtime validation.
