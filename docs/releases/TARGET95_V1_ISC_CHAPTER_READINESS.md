# Target95 V1.0 — ISC XI/XII Chapter Readiness

**Purpose:** Source-level inventory and review queue. This document is not an academic approval.  
**Current publication state:** No ISC XI/XII chapters are approved for student publication. All verified chapter allowlists are intentionally empty until evidence is recorded.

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

`iscXIPracticalPack.js` contains 21 assignment/task records (15 Java and 6 Python). They include problem statements, expected-output summaries, tests and viva prompts. They are not full worked solutions. Review each task and add independently authored, compiled solutions and verified sample I/O before advertising completed practicals.

### ISC XI additional practice

`iscXIAdvancedPracticePack.js` groups questions across inheritance, polymorphism, recursion, stacks, queues, output/tracing and 2D arrays. Answer-key, syllabus-fit, provenance and route QA remain pending.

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

The dynamic registry has 10 keys (9 Java/Computer Science areas and one supplemental Python lesson); Boolean Algebra and Computer Hardware use separate routes. K-Map is currently nested within Boolean Algebra content and also has a separate route. A syllabus topic record or an existing route does not prove a complete matching lesson.

## Assets

The staging comment records 47 existing files under `public/visuals/icse-java/` used by ISC lessons. These files are present in the repository tree, but individual creator/licence provenance still needs confirmation before public release.

## Publication enforcement

- `ISC_XI_VERIFIED_CHAPTER_IDS` and `ISC_XII_VERIFIED_CHAPTER_IDS` are empty by default.
- `isISCChapterVerified(className, topicId)` is the single allowlist check.
- ISC XI dynamic, ISC XII dynamic, Boolean Algebra and Computer Hardware pages call the check server-side and return not-found unless the chapter is explicitly approved.
- ISC hubs display REVIEW / Coming soon and link only to verified chapters.
- Do not populate either allowlist until the matching review evidence below is complete.

## Per-chapter review evidence required before READY

1. Correct class and examination-year mapping against the official CISCE syllabus.
2. Authoring/provenance record for each theory section, example, question, answer, program and image/diagram.
3. Independent academic review of explanations, terminology, examples and syllabus relevance.
4. MCQ key and written-answer verification; compile/run Java code and confirm sample I/O.
5. Edge-case, question wording and marks check.
6. Route/rendering check, valid static params, internal links and referenced asset paths.
7. Desktop/mobile layout, keyboard navigation and accessible image descriptions.
8. Confirm no placeholder, draft or provenance-unclear material appears as student-ready.

## 10 December 2026 hardware/assessment audit addendum

Half-adder/full-adder rows checked against arithmetic truth tables. Encoder one-hot input, decoder active-HIGH output, MUX equation and DEMUX equations documented. Generic topic-generated Java assessment scaffolding can be detected/filtered through `getAuthoredJavaQuestions`; consumer migration and replacement remain pending.

**No chapter is READY in this report.**


## 2026-12-09 academic audit addendum

See `docs/releases/TARGET95_V1_ACADEMIC_AUDIT.md` for the initial official-syllabus reconciliation and the Boolean Algebra correction. Outstanding audit items include ISC XI/XII topic hierarchy, Class X 2D-array scope, generic generated Java assessments, question/key validation, provenance and route QA. No chapter is READY.
