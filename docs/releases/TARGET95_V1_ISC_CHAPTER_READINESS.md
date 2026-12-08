# Target95 V1.0 ISC Learning Routes — Chapter Readiness Matrix

This matrix is a source-level inventory of the existing ISC XI/XII lesson routes. It is not an academic approval. **No chapter is labelled READY** until provenance, correctness, examples/answers and student rendering have been independently checked.

## ISC Class XI

Source syllabus registry: `src/lib/iscSyllabus.js` (14 topics). Source data: `iscClassXIContent.js`, `iscXIChapterEnhancements.js`, `iscXIAdvancedPracticePack.js`, `iscXIPracticalPack.js`.

| Topic | Structured learning data | Enhancement notes | Quick practice | Chapter readiness |
|---|---|---|---|---|
| System of Numeration | Yes | Yes | Yes | REVIEW |
| Encodings | Yes | Yes | Yes | REVIEW |
| Propositional Logic, Hardware Implementation and Arithmetic Operations | Yes | Yes | Yes | REVIEW |
| Introduction to Object Oriented Programming using Java | Yes | Yes | Yes | REVIEW |
| Objects | Yes | Yes | Yes | REVIEW |
| Primitive Values, Wrapper Classes, Types and Casting | Yes | Yes | Yes | REVIEW |
| Variables, Expressions | Yes | Yes | Yes | REVIEW |
| Statements, Scope | Yes | Yes | Yes | REVIEW |
| Methods and Constructors | Yes | Yes | Yes | REVIEW |
| Arrays, Strings | Yes | Yes | Yes | REVIEW |
| Basic Input/Output and Text File Handling | Yes | Yes | Yes | REVIEW |
| Introduction to Python | Yes (supplemental track) | Yes | Yes | REVIEW |
| Trends in Computing and Ethical Issues | Yes | Yes | Yes | REVIEW |
| Recursion: Tracing and Debugging | Yes | Yes | Yes | REVIEW |

### ISC XI practical pack

Source file `iscXIPracticalPack.js` has 21 task records (15 Java + 6 Python). Each record contains a problem statement, expected output summary, test cases and viva prompt; it is not a complete worked solution. **Do not describe these as fully solved practicals.** Review Java syllabus alignment, compile/execute original solutions, add clear sample I/O and check all edge cases before publishing them as completed student solutions.

### ISC XI additional practice pack

`iscXIAdvancedPracticePack.js` contains seven grouped practice areas: inheritance, polymorphism, recursion, stack, queue, output/tracing, and 2D array rows/columns. Individual answers and explanations need review and route visibility QA.

## ISC Class XII

Source syllabus registry: `src/lib/iscSyllabus.js` (12 topics). Existing student-facing content is spread across distinct route families, not all stored in one registry.

| Topic | Existing source / route | Source-level presence | Chapter readiness |
|---|---|---|---|
| Boolean Algebra | `iscXIIBooleanAlgebra.js`; `/isc/class-xii/boolean-algebra` | Structured notes, truth tables, worked simplification, practice, MCQ and K-map bridge | REVIEW |
| Computer Hardware | `iscXIICombinationalLogic.js`; `/isc/class-xii/combinational-logic` | Encoders, decoders, MUX/DEMUX, half/full adders, truth tables and practice | REVIEW |
| Methods – Object as a Parameter and Return Data Type | `iscXIIJavaPythonContent.js` | Lesson record with concepts, worked code, diagram and practice | REVIEW |
| Arrays (Single and Double Dimensional), String Handling | Same Java content registry | Lesson record with diagrams, worked code and practice | REVIEW |
| Recursion | Same Java content registry | Lesson record with concepts, code, diagram and practice | REVIEW |
| Inheritance and Interface | Same Java content registry | Lesson record with concepts, code, diagrams and practice | REVIEW |
| Programming in Python | Same Java/Python content registry | Supplemental Python lesson record | REVIEW |
| Data Structures | Same Java content registry | Overview lesson record | REVIEW |
| Stack | Same Java content registry | Lesson record with operations, diagram and practice | REVIEW |
| Queue | Same Java content registry | Lesson record with queue/circular-queue concepts, diagram and practice | REVIEW |
| Trees | Same Java content registry | Lesson record with binary-tree/BST concepts, diagrams and practice | REVIEW |
| Complexity and Big O Notation | Same Java content registry | Lesson record with complexity comparisons and practice | REVIEW |

The Java/Python dynamic lesson registry currently has 10 keys: 4 Section B Java lessons, 1 Python lesson and 5 Section C data-structure lessons. Boolean Algebra and Computer Hardware are implemented through separate static routes. Although the syllabus registry has 12 topics, the source code's routes and data are separate; this matrix documents their actual source paths.

## Existing visual assets

The existing legacy lessons reference SVG visuals under `public/visuals/icse-java/`. The main branch contains 47 SVG/readme files in that folder. The launch branch must carry the required assets for all copied ISC routes because their JSX uses `next/image` and fixed public paths. These assets are copied from the repository's own version-controlled main branch; their individual authorship/licence provenance still needs confirmation before release.

## Required QA before promoting any row to READY

- Verify topic mapping against the official CISCE syllabus for the target examination year.
- Record author/source provenance for theory, practice, worked examples and diagrams.
- Check every factual explanation and worked answer; compile/run Java snippets and validate output.
- Check question wording, MCQ option keys and marks against intended learning objectives.
- Confirm all referenced SVG/image paths exist and render.
- Verify dynamic route generation, page navigation, mobile layout, keyboard access and no dead links.
- Confirm no draft, placeholder or unreviewed items are exposed as complete content.
