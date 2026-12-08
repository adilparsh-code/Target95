# Target95 V1.0 Launch Track

**Status:** Scope frozen; source-path audit started  
**Release principle:** Ship a small, genuinely useful Computer Studies release first. Expand chapter-by-chapter after launch.

## Frozen V1.0 scope

| Board | Class | Subject | Initial source status |
|---|---:|---|---|
| ICSE | IX | Computer Applications (Java) | Legacy Java content exists; official mapping and chapter readiness not yet verified |
| ICSE | X | Computer Applications (Java) | Legacy Java content exists; official mapping and chapter readiness not yet verified |
| ISC | XI | Computer Science (Java) | Legacy topic/practical routes exist; chapter-level lesson readiness not yet verified |
| ISC | XII | Computer Science (Java) | Existing legacy learning hub and structured lesson data found; review required |

## Initial repository findings (main branch inspection)

These are source inspections, not fresh runtime/CI test results.

1. The four BoardPrep subject manifests currently have empty `sections` arrays and pending syllabus baselines:
   - `src/app/data/boardprep/content/icse/class-9/computer-applications/subject.json`
   - `src/app/data/boardprep/content/icse/class-10/computer-applications/subject.json`
   - `src/app/data/boardprep/content/isc/class-11/computer-science/subject.json`
   - `src/app/data/boardprep/content/isc/class-12/computer-science/subject.json`
   This means these four BoardPrep tracks are not yet populated through the new BoardPrep subject registry.

2. A separate legacy Java study route exists at `/Java/[chapter]`. Its central rich-content registry currently imports nine chapter modules from `src/app/data/chapter-content/index.js`: variables, operators, conditionals, loops, arrays, strings, methods, classes/objects, and constructors. The class-labelled metadata catalog in `javaChapters.js` has 11 Class IX and 13 Class X entries, while the canonical `javaCurriculum.js` has 19 definitions. These counts describe registries only; aliases, overlapping scope, content coverage and class mapping still need reconciliation. The nine rich-content modules are candidate lessons for review, not automatically approved for publication.

3. `src/app/data/javaChapters.js` contains a larger legacy chapter catalog with class labels and question-count metadata. Those metadata counts must not be treated as verified authored question totals or proof that the matching lesson content is complete.

4. `src/app/data/javaCurriculum.js` generates generic/template practice prompts and sample code programmatically. In particular, some generated programming answers are illustrative placeholders rather than complete solutions. Do not expose this generated question set as board-ready content without replacing/reviewing it.

5. `src/app/data/practicals.js` explicitly documents that its lab registry is metadata-only and that `programStatement`, `solution`, and `expectedOutput` are null placeholders. Do not advertise these records as completed practicals.

6. ISC Class XII has a separate legacy learning hub at `/isc/class-xii`, with lesson routes driven by `src/app/data/iscXIIJavaPythonContent.js`. The source currently has 10 topic records: Java/Computer Science areas include methods/object parameters, arrays/strings, recursion, inheritance/interfaces, and data-structure lessons (stack, queue, trees, complexity); it also includes Python. The source contains structured concepts, worked examples, code, diagrams and practice entries. Its existence is promising for a first useful release, but authorship/provenance, syllabus mapping, answer accuracy, assets and all route/rendering behavior still require review. The hub also links to mock tests, which remain out of scope for V1. The Class XII route advertises 12 syllabus topics in `iscSyllabus.js`; do not assume all 12 have corresponding complete lessons just because topic metadata exists.

7. ISC Class XI has a legacy hub at `/isc/class-xi`, drawing 14 topic records from `src/lib/iscSyllabus.js`, plus practical/project routes. `iscXIPracticalPack.js` contains 21 assignment records, but these need individual content, correctness and provenance review. The claims in UI copy (for example, “complete syllabus” and “21 fresh ... practicals”) are not proof of completeness; verify the actual lesson and practical data before publication.

**Launch implication:** Do not start by filling the four empty BoardPrep manifests or rebuilding the entire content engine. First identify the smallest original, academically sound set already available through the legacy Java/ISC routes, then add only the minimum publication and navigation changes needed to make that set safe and easy for students to use.

## Release rules

- Publish a chapter only after its content, academic correctness, provenance, and student-facing rendering have been checked.
- A useful partial release is acceptable. Do not hold launch for chapters that are not ready.
- Mark unavailable chapters as **Coming Soon**; never expose draft or placeholder material as finished content.
- Use original explanations, examples, programs, and diagrams, or assets with documented permission/licensing.
- Do not reproduce textbook passages, proprietary question banks, or publisher solutions. Paraphrasing copied material does not make it original.
- Official syllabus documents may be used to map topics and learning objectives, not to reproduce protected teaching content.
- Questions appear only when their answers and academic correctness have been reviewed.
- Keep chapter-level provenance and review evidence.

## Deferred from V1.0

Mock tests, AI Study Bot, advanced analytics/personalization, CBSE, Robotics & AI, ISC AI, and non-computer subjects. These must not block this release.

## Chapter readiness states

- **READY:** Original/licensed content; academic review complete; provenance recorded; rendering and navigation verified.
- **REVIEW:** Content exists but needs academic, provenance, or rendering review.
- **INCOMPLETE:** Useful material exists but is not yet a coherent student lesson.
- **COMING SOON:** Missing or intentionally withheld; not student-visible as completed content.

## Execution checklist

- [x] Create isolated `release/v1.0-launch-track` branch from `main`.
- [x] Freeze V1.0 scope and record copyright/publication gates.
- [x] Inspect the four BoardPrep subject manifests and identify legacy study routes.
- [ ] Inventory only the four in-scope board/class tracks at chapter level.
- [ ] Verify chapter-level content and provenance; do not infer readiness from file counts.
- [ ] Select the smallest useful set of READY chapters.
- [ ] Make only the minimum required publication/navigation fixes.
- [ ] Run fresh targeted tests, lint/typecheck/build as applicable.
- [ ] Verify student-facing desktop and mobile flows.
- [ ] Prepare a draft PR with readiness evidence and known gaps.
- [ ] Obtain explicit approval before merge or deployment.

## Change boundaries

All work stays on this branch. Preserve existing production behavior and unrelated features. No merge to `main`, deployment, production-data changes, or security-control weakening without explicit approval. Never use production Firebase for tests.

## Chapter inventory

Add one row per chapter after inspecting the real content and its rendering path. Do not mark a chapter READY based only on registry metadata or question counts.

| Board / class | Chapter / source | Theory | Programs / practicals | Questions | Provenance | Academic review | Student rendering | Readiness |
|---|---|---|---|---|---|---|---|---|
| ICSE IX Computer Applications | Legacy Java registry/content; syllabus mapping pending | Present in shared modules; per-chapter review pending | Registry placeholders must not be counted | Metadata only until question source checked | Unknown | Pending | Legacy route exists; verify | REVIEW |
| ICSE X Computer Applications | Legacy Java registry/content; syllabus mapping pending | Present in shared modules; per-chapter review pending | Registry placeholders must not be counted | Metadata only until question source checked | Unknown | Pending | Legacy route exists; verify | REVIEW |
| ISC XI Computer Science | 14 syllabus topic records; `/isc/class-xi` | Topic metadata found; lesson coverage pending | 21 practical-pack records; inspect each | Inspect source before counting | Unknown | Pending | Route exists; verify | REVIEW |
| ISC XII Computer Science | 12 syllabus topic records; 10 legacy content topic records | Structured lessons exist for selected topics | Programs in lesson records; verify individually | Practice entries found; verify answers | Unknown | Pending | Dynamic lesson route exists; verify | REVIEW |
