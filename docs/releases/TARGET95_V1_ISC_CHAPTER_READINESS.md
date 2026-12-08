# Target95 V1.0 — ISC XI/XII Chapter Readiness

This is a source-level inventory, not an academic approval. No row is marked READY until the source, correctness, provenance, answers, assets and student-facing behavior are reviewed.

## ISC Class XI

Source syllabus registry: `src/lib/iscSyllabus.js` (14 topic records). Lesson data is in `iscClassXIContent.js` and `iscXIChapterEnhancements.js`.

| Topic | Structured learning data | Enhancement notes | Practice | Status |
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
| Introduction to Python (supplemental) | Yes | Yes | Yes | REVIEW |
| Trends in Computing and Ethical Issues | Yes | Yes | Yes | REVIEW |
| Recursion: Tracing and Debugging | Yes | Yes | Yes | REVIEW |

### ISC XI practicals

`iscXIPracticalPack.js` has 21 assignment/task records (15 Java and 6 Python). These include a problem, expected-output summary, tests and viva prompt; they are not full worked solutions. Review each task and add independently authored, compiled solutions and sample I/O before advertising completed practicals.

### ISC XI additional practice

`iscXIAdvancedPracticePack.js` groups questions across inheritance, polymorphism, recursion, stacks, queues, output/tracing and 2D arrays. Answer and route QA is pending.

## ISC Class XII

Source syllabus registry: `src/lib/iscSyllabus.js` (12 topic records). Existing content is split between dynamic Java/Python lessons and separate logic routes.

| Topic | Existing source / route | Content presence | Status |
|---|---|---|---|
| Boolean Algebra | `iscXIIBooleanAlgebra.js`, `/isc/class-xii/boolean-algebra` | Notes, truth tables, worked simplification, practice and MCQs | REVIEW |
| Computer Hardware | `iscXIICombinationalLogic.js`, `/isc/class-xii/combinational-logic` | Encoders, decoders, MUX/DEMUX, adders, truth tables and practice | REVIEW |
| Methods – Object as a Parameter and Return Data Type | `iscXIIJavaPythonContent.js` | Concepts, worked code, diagram and practice | REVIEW |
| Arrays, 2D Arrays and String Handling | Same dynamic registry | Concepts, examples, diagrams and practice | REVIEW |
| Recursion | Same dynamic registry | Concepts, worked code, diagram and practice | REVIEW |
| Inheritance and Interface | Same dynamic registry | Concepts, examples, diagrams and practice | REVIEW |
| Programming in Python (supplemental) | Same dynamic registry | Lesson data present | REVIEW |
| Data Structures | Same dynamic registry | Overview lesson present | REVIEW |
| Stack | Same dynamic registry | Operations, diagram and practice | REVIEW |
| Queue | Same dynamic registry | Queue/circular queue lesson, diagrams and practice | REVIEW |
| Trees | Same dynamic registry | Binary tree/BST lesson, diagrams and practice | REVIEW |
| Complexity and Big O Notation | Same dynamic registry | Complexity lesson and practice | REVIEW |

The dynamic registry has 10 keys (9 Java/Computer Science areas and one Python supplemental lesson); Boolean Algebra and Computer Hardware use separate routes. A syllabus topic record does not prove a complete matching lesson.

## Assets

The branch includes all 47 existing files under `public/visuals/icse-java/` from the repository's main branch, including the diagrams referenced by ISC lessons. These are repository assets; individual creator/licence provenance still needs confirmation before public release.

## QA required before READY

- Confirm topic mapping against the official CISCE syllabus for the correct examination year.
- Record provenance, author and review status for each theory section, example, program, question and visual.
- Check worked answers and MCQ keys; compile/run Java examples and verify outputs.
- Check edge cases, question wording and marks.
- Verify all SVG/image paths, static route params and no broken links.
- Verify mobile layout, keyboard navigation and accessible image descriptions.
- Ensure no draft, placeholder or unreviewed content is presented as finished.
