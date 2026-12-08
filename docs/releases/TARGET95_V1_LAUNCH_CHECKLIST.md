# Target95 V1.0 Launch Track

**Status:** Scope frozen; content verification in progress  
**Release principle:** Ship a small, genuinely useful Computer Studies release first. Expand chapter-by-chapter after launch.

## Frozen V1.0 scope

| Board | Class | Subject | Status |
|---|---:|---|---|
| ICSE | IX | Computer Applications (Java) | Verification pending |
| ICSE | X | Computer Applications (Java) | Verification pending |
| ISC | XI | Computer Science (Java) | Verification pending |
| ISC | XII | Computer Science (Java) | Verification pending |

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
- [ ] Inventory only the four in-scope board/class tracks.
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

| Board / class | Chapter | Theory | Programs / practicals | Questions | Provenance | Academic review | Student rendering | Readiness |
|---|---|---|---|---|---|---|---|---|
| ICSE IX Computer Applications | TBD | TBD | TBD | TBD | TBD | TBD | TBD | REVIEW |
| ICSE X Computer Applications | TBD | TBD | TBD | TBD | TBD | TBD | TBD | REVIEW |
| ISC XI Computer Science | TBD | TBD | TBD | TBD | TBD | TBD | TBD | REVIEW |
| ISC XII Computer Science | TBD | TBD | TBD | TBD | TBD | TBD | TBD | REVIEW |
