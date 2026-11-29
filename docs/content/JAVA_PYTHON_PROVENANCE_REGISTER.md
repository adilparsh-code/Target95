# Java and Python Content Provenance Register

**Status:** Technical inventory and selected asset inspection recorded; originality/provenance clearance pending  
**Branch:** `audit/java-python-originality`  
**Audit baseline:** PR #110 head `f15897dcb122742871e976e0a53842b0ab76132f`  
**Purpose:** Record what has and has not been checked before the Target95 release. This is an engineering/editorial audit record, not a legal opinion or copyright-clearance certificate.

## 1. Scope inspected

| Area | Repository source | Initial finding | Status |
|---|---|---|---|
| ICSE Class X Java programs | `src/app/data/icseClass10Programs.js` | 20 recommended programs are present. The file contains source code, problem statements, variables, sample input/output and concepts. Individual source provenance is not recorded in the content records. | Requires provenance review |
| ICSE Class X lesson content | `src/app/data/icseClassXContent.js` | Eight syllabus topic records are present. The module describes itself as a student-first layer with theory, worked ideas, MCQs and practice; per-topic author/source history is not recorded in the inspected content shape. | Requires provenance review |
| ISC Class XII Java practicals | `src/app/data/iscXIIJavaPracticalAssignments.js` | 20 assignments with algorithms, code and sample runs; 5/3/5/4/3 distribution. Per-assignment author/source history is not recorded. | Requires provenance review |
| ISC Class XII Java/Python theory | `src/app/data/iscXIIJavaPythonContent.js` | Java/Python lesson explanations, worked examples, diagrams and mixed practice items are present. The file is a substantial content module (approximately 79 KB) and no complete per-section author/source trail is recorded. | Requires section-by-section provenance review |
| Java content tests | `test/java-content-2028.test.mjs` | Checks syllabus coverage, assignment counts and selected regressions. It is not a plagiarism or similarity test. | Reviewed |
| Java runtime tests | `test/isc-xii-java-practicals-runtime.test.mjs` | Compiles and executes the 20 ICSE X and 20 ISC XII Java samples against their declared outputs. The latest confirmed CI run #1009 passed the validation job, including unit tests and build, for commit `65902c3e514782290a169a462711813b711832fe`. It does not establish originality. | Latest CI execution PASSED on `65902c3` |
| Java/Python diagrams | `public/visuals/icse-java/` | Directory inventory on the audit branch contains 46 SVG files (41 Java-prefixed and 5 Python-prefixed). Six lesson-linked Java SVGs were opened and inspected; their markup is self-contained vector artwork with labels/examples consistent with nearby lessons. The README says the assets are designed as version-controlled SVGs but gives no per-file author, creation date, source or license. | 6/46 visually inspected; creator/source/license evidence NOT RECORDED for all 46 |

## Python practical implementation — verified on audit branch

The current implementation module `src/app/data/iscXIIJavaPythonPracticalAssignments.js` contains exactly five assignments with these identifiers and categories:

| ID | Category | Assignment |
|---|---|---|
| ISC12-PY-S01 | Strings | Analyse a Sentence |
| ISC12-PY-L01 | Lists | Search and Count an Element |
| ISC12-PY-L02 | Lists | Sort a List Using Bubble Sort |
| ISC12-PY-T01 | Tuples | Tuple Statistics |
| ISC12-PY-T02 | Tuples | Merge Two Tuples and Find Common Values |

The distribution is Strings 1 / Lists 2 / Tuples 2. The current Python runtime test checks the distribution and executes all five published sample runs. Implementation completeness is distinct from provenance clearance; author/source/license evidence remains unrecorded.

## 2. Legitimate reference boundary

The Java implementation identifies the official CISCE Examination Year 2028 syllabi as its academic scope references:

- ICSE Computer Applications (86): https://cisce.org/wp-content/uploads/2026/01/18.-Computer-Applications.pdf
- ISC Computer Science (868): https://cisce.org/wp-content/uploads/2026/01/25.-Computer-Science.pdf

These documents may be used to verify syllabus coverage and prescribed concepts. Their use as a syllabus reference does not grant permission to reproduce publisher explanations, exercises, diagrams, answer keys or page layouts.

Java language behaviour should be checked against authoritative Java documentation where a technical claim needs verification. Standard algorithms, language syntax and established technical facts should be expressed accurately; originality must come from Target95's own explanations, examples, teaching sequence, question wording and implementation choices.

## 3. What this audit does and does not establish

- The inspected source files contain substantial structured teaching and programming material.
- The automated Java runtime test is designed to compile and run the 40 sample programs and compare their outputs.
- Passing a compiler, unit test, syllabus mapping or runtime test does **not** establish copyright originality.
- No external similarity scan or line-by-line comparison against commercial textbooks/question banks has been completed as part of this initial pass.
- No legal clearance is claimed.
- Absence of a source record is treated as **unknown provenance**, not proof of copying and not proof of originality.

## 4. Required remediation before a strong originality claim

1. Review every ICSE X and ISC XII Java program individually. Record whether the problem statement, algorithm explanation, code, sample data and output were independently authored or derived from a documented permitted source.
2. Re-author any material that closely tracks a textbook, guide, website, commercial question bank or distinctive worked example. Do not perform sentence-by-sentence paraphrasing.
3. Review every theory section for distinctive wording, sequence, examples and diagrams; rewrite from the syllabus and independently verified technical facts where provenance is unclear.
4. Inventory every referenced SVG and other visual asset. Record creator, creation method, source, license evidence, intended use and alt text. Replace assets whose rights cannot be established.
5. Add provenance metadata in a way compatible with the existing content schema and renderer. Do not introduce unconsumed fields into student-facing records without tracing the actual data contract.
6. Run the existing Java compilation/runtime suite, academic validators, tests, lint, typecheck and production build on the final branch head.
7. Obtain qualified legal review before making a commercial or public-facing claim of copyright clearance where third-party material or uncertain rights remain.

## 5. Release gate

Use only these states: **PASSED**, **FAILED**, **BLOCKED**, **NOT RUN**, **REQUIRES MANUAL REVIEW**.

| Gate | Initial state |
|---|---|
| Syllabus alignment | Existing automated coverage; final independent academic review still required |
| Java compilation/runtime | Test exists; latest head execution NOT RUN in this audit |
| Program-by-program provenance | REQUIRES MANUAL REVIEW |
| Theory text originality | REQUIRES MANUAL REVIEW |
| SVG/image rights | REQUIRES MANUAL REVIEW |
| External similarity review | NOT RUN |
| Legal copyright clearance | NOT RUN |

Do not describe the Java/Python library as fully copyright-cleared until the unresolved gates have evidence and the appropriate human/legal review is complete.

## 6. Next work sequence

- Complete the 40-program Java editorial and edge-case audit first.
- Correct confirmed academic, algorithmic and input-validation defects without changing stable IDs or content contracts.
- Complete the theory and SVG provenance inventory.
- Then audit the five ISC XII Python assignments and the remaining Python content.
- Keep all changes on this audit branch / associated pull request; do not merge or deploy to production as part of this audit.

## Python practical implementation — cross-check

The current module `src/app/data/iscXIIJavaPythonPracticalAssignments.js` contains exactly five assignment records: ISC12-PY-S01, ISC12-PY-L01, ISC12-PY-L02, ISC12-PY-T01 and ISC12-PY-T02. The inspected categories follow Strings 1 / Lists 2 / Tuples 2. This confirms the implementation described in the academic alignment document. It does not establish program-specific authorship or copyright clearance.

## ISC Class XII Python implementation — verified on current audit branch

The earlier scope-gap note below this heading is superseded by implementation added after the original baseline. The current audit branch contains a dedicated module at `src/app/data/iscXIIJavaPythonPracticalAssignments.js` with five student-facing Python practicals:

| ID | Category | Assignment |
|---|---|---|
| ISC12-PY-S01 | Strings | Analyse a Sentence |
| ISC12-PY-L01 | Lists | Search and Count an Element |
| ISC12-PY-L02 | Lists | Sort a List Using Bubble Sort |
| ISC12-PY-T01 | Tuples | Tuple Statistics |
| ISC12-PY-T02 | Tuples | Merge Two Tuples and Find Common Values |

The observed distribution is Strings 1 / Lists 2 / Tuples 2. The module contains objective, algorithm outline, Python 3 source, sample input/output and concepts for each practical. The assignment module and runtime test are included in PR #115's changed-file list. This is an implementation-completeness finding only; it does not establish authorship, originality, similarity clearance or copyright permission.

### Remaining Python evidence work
- Confirm author and source history for each prompt, algorithm, code sample and expected output.
- Compare distinctive phrasing and sample construction against any known source material available to the project.
- Record creator/reviewer/date and permitted source/license evidence where third-party material was consulted.
- Do not mark any item cleared until evidence supports that decision.

