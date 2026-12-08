# Target95 — chapter-by-chapter visual requirements map

Date: 7 December 2026
Companion to `TARGET95_CHAPTER_INVENTORY.md` and `TARGET95_PR124_MARKDOWN_AND_VISUAL_AUDIT.md`.

Scope rules applied here:

- Only chapters that exist in a registry are mapped. No chapter, diagram or asset is inferred.
- "Existing" means the asset is reachable from a live render path (rich `diagrams`, the wired registry, or
  the Markdown diagram map) — verified per chapter, not assumed from the presence of a file.
- Required visuals describe what the chapter needs, in the schema the renderer actually supports
  (`type: "image"` with `src/alt/caption`, or `type: "memory-model"`). Anything requiring motion is listed
  as **not supported today** because no animation primitive exists.
- No new asset field or path is proposed as if it existed. Fields below are the ones the renderer reads.

## 1. Existing coverage

| Measure | Value |
| --- | --- |
| Study chapters (ICSE Computer Applications, `/study/[slug]`) | 32 |
| Chapters with at least one reachable visual | 10 |
| Chapters with none | 22 |
| SVG assets in `public/visuals/icse-java` | 46 |
| SVG assets reachable from any render path | 20 |
| SVG assets not reachable from any render path | 26 (V1 in the renderer audit) |
| Chapters with an animation | 0 (no animation primitive exists) |

## 2. Chapter-by-chapter map

`D` = diagram (static image), `A` = animation (not supported; listed as the requirement only).

### ICSE Class IX

| Chapter | Existing | Required diagram (D) | Required animation (A) | Provenance |
| --- | --- | --- | --- | --- |
| Introduction to Java | 2 — `java-platform-stack`, `java-program-life-cycle` | JDK/JRE/JVM nested stack; `javac` → `.class` → JVM execution; bytecode platform independence | Compile-then-run sequence with a `.java` file turning into `.class` and printing console output | Unrecorded (V6) |
| Variables & Data Types | 2 — `java-variables-data-types`, `java-type-casting` | Primitive sizes and ranges table; widening vs narrowing conversion; variable lifecycle in memory | Assignment/type-conversion walkthrough with a value changing type | Unrecorded (V6) |
| Operators | 2 — `java-operator-types`, `java-operator-precedence` | Operator families; precedence/associativity ladder; integer vs floating division | Expression evaluated step by step following precedence | Unrecorded (V6) |
| If-Else | 3 — `java-if-else-flow`, `java-nested-if-flow`, `java-switch-flow` | Two-way branch flowchart; nested-if decision tree; switch fall-through vs break | Branch taken for a sample input, with the condition evaluated live | Unrecorded (V6) |
| Loops | 4 — `java-loop-flow`, `java-while-loop-flow`, `java-do-while-loop-flow`, `java-nested-loops` | For/while/do-while side-by-side; nested-loop iteration grid; loop-variable trace table | Counter incrementing iteration by iteration | Unrecorded (V6) |
| Conditional Statements | 0 | if / if-else / if-else-if ladder decision flow; truth-table of `&&`, `\|\|`, `!` | — | Unrecorded (V6) |
| Iterative Statements | 0 | Entry- vs exit-controlled loop comparison; common infinite-loop causes | — | Unrecorded (V6) |

### ICSE Class X

| Chapter | Existing | Required diagram (D) | Required animation (A) | Provenance |
| --- | --- | --- | --- | --- |
| Introduction to OOP Concepts | 0 | Class-vs-object relationship; the four OOP pillars as one map; abstraction layers | — | Unrecorded (V6) |
| Elementary Concept of Objects & Classes | 0 | Class blueprint → objects with distinct state; `new` creating an instance; reference variables pointing at objects | Object creation and field initialisation on the heap | Unrecorded (V6) |
| Identifiers and Literals | 0 | Legal vs illegal identifier examples; literal kinds (integer, real, char, string, boolean) with token highlighting | — | Unrecorded (V6) |
| Operators in Java | 0 | Arithmetic/relational/logical/assignment operator families; precedence table; ternary evaluation | Expression evaluation order | Unrecorded (V6) |
| Basic Structure of a Class | 0 | Anatomy of a class: access modifier, class name, fields, methods, `main` entry point | Compilation of a class skeleton to bytecode | Unrecorded (V6) |
| Data Processing in Java | 0 | Input → process → output pipeline; `Scanner` buffer and token reading | Scanner reading successive tokens from console input | Unrecorded (V6) |
| Mathematical Library Methods | 0 | `Math` method families with example values; rounding vs truncation | — | Unrecorded (V6) |
| Nested for Loops | 0 | Outer/inner loop iteration matrix; pattern-printing grid with row/column indices | Nested iteration producing a star pattern row by row | Unrecorded (V6) |
| Ethical Computing | 0 | Data-privacy do/don't matrix; digital-footprint flow | — | Unrecorded (V6) |
| Revision of Class IX | 0 | One-page concept map linking Class IX units to Class X prerequisites | — | Unrecorded (V6) |
| Library Classes | 0 | Wrapper classes and `String`/`StringBuilder`/`Math` relationships; boxing/unboxing | — | Unrecorded (V6) |
| Arrays | 3 — `java-array-indexing`, `java-array-traversal`, `java-2d-array-memory` | Zero-based indexing with bounds; 1D traversal; 2D row/column memory layout | Traversal pointer moving across cells; 2D nested traversal order | Unrecorded (V6) |
| String Handling | 0 | Immutability and string pool; `equals` vs `==`; common method outputs | Concatenation creating a new String object | Unrecorded (V6) |
| Class as Basis of Computation | 1 — `java-classes-objects` | Object state + behaviour; method call passing control to the object | — | Unrecorded (V6) |
| Constructors | 0 | Default vs parameterised constructor; constructor chaining via `this()`; execution order | Constructor invocation sequence during `new` | Unrecorded (V6) |
| Custom Methods | 0 | Call/return flow; pass-by-value for primitives vs reference copy for objects; overloading resolution | Method call stack push/pop | Unrecorded (V6) |
| Polymorphism | 0 | Compile-time (overloading) vs runtime (overriding) dispatch; upcasting rules | Dynamic dispatch picking the overridden method | Unrecorded (V6) |
| Exception Handling | 0 | try/catch/finally control flow; checked vs unchecked hierarchy | Exception thrown, caught, finally executed | Unrecorded (V6) |
| Recursion | 1 — `java-recursion-call-stack` | Base case vs recursive case; call-stack frames; recursion vs iteration trade-off | Stack frames pushed then unwound | Unrecorded (V6) |
| Searching & Sorting | 0 | Linear vs binary search steps on the same array; bubble/selection/insertion passes | Binary search halving the range; bubble sort swapping | Unrecorded (V6) |
| Packages & Access Modifiers | 0 | Access matrix (private/default/protected/public) × (same class/package/subclass/world) | — | Unrecorded (V6) |
| Disruptive Technologies | 0 | AI/IoT/blockchain/cloud capability map with classroom examples | — | Unrecorded (V6) |
| Methods | 2 — `java-method-call-flow`, `java-recursion-call-stack` | Signature anatomy; parameters vs arguments; return value path; scope | Call/return with arguments bound to parameters | Unrecorded (V6) |
| Strings | 0 | String pool and interning; index positions for `charAt`/`substring`; comparison outcomes | `substring` producing a new string | Unrecorded (V6) |
| Constructor | 1 — `java-constructor-flow` | (same requirement as Constructors: default vs parameterised, chaining, order) | — | Unrecorded (V6) |

Note: `Methods` and `Custom Methods`, `Constructor` and `Constructors`, `Strings` and `String Handling`,
`Loops` and `Iterative Statements` are duplicated syllabus slots in the registry; each pair needs one
canonical asset, not two. Reuse must be recorded per chapter in the registry, not by copying files.

## 3. Board chapters without a mappable visual requirement

The BoardPrep tree holds no published Computer Applications / Computer Science chapter, so no diagram can be
mapped for them without an approved chapter list:

| Board | Class | Subject | Declared chapters | Status |
| --- | --- | --- | --- | --- |
| ICSE | IX | Computer Applications | 0 | pending syllabus |
| ICSE | X | Computer Applications | 0 | pending syllabus |
| ISC | XI | Computer Science | 0 | pending syllabus |
| ISC | XII | Computer Science | 0 | pending syllabus |
| ISC | XII | Biology | 0 | pending syllabus — list must not be inferred |

Everything else in the BoardPrep tree (English, Mathematics, Physics, Chemistry, Biology, Geography,
History, Commerce, etc.) is outside the visual scope of the computer-science product, and its chapters
carry no visual assets at all.

## 4. Provenance requirements (blocking for any new asset)

Nothing in the repository records who authored a diagram, from what source, or under which licence. Any new
visual — including a Canva export — must arrive with:

| Field | Required content | Current state |
| --- | --- | --- |
| `author` | Named human author or "generated" plus tool and prompt reference | Absent from schema |
| `source` | Syllabus topic it illustrates, with the official reference | Absent from schema |
| `license` | Rights statement permitting use inside Target95 | Absent from schema |
| `createdAt` | ISO date | Absent from schema |
| `verifiedBy` / `verifiedAt` | Who checked the visual against the syllabus and when | Absent from schema |
| `alt` + `caption` | Accessibility text and teaching sentence | Present and required today |
| `checksum` or file reference | Ties the registry row to the exact asset bytes | Absent from schema |

Until those fields exist, provenance can only be asserted in prose, which is not evidence. Adding them is a
schema change and needs the content owner's approval — it was **not** done in this pass.

## 5. Canva coordination

- No Canva identifier, share link or export record exists anywhere in the repository (search across source,
  data and docs returns nothing).
- No Canva asset has been received, so no ID or visual accuracy can be verified against a syllabus topic.
- Therefore: **BLOCKED — requires manual review.** Nothing may be wired from Canva until each asset has a
  verified ID, a verified syllabus mapping and the provenance fields above. Do not reference a Canva asset
  by guessed ID, URL or path.

## 6. Reading order for the work

1. Fix the renderer gaps first (intrinsic dimensions, failure state) — the audit records them as V1–V6 and
   they affect every existing diagram.
2. Wire or archive the 26 unreachable assets, then close the 22 chapters with no visual.
3. Only then accept new assets, with provenance fields in place.
