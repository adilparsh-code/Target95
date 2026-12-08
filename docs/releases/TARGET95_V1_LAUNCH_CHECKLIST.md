# Target95 V1.0 Launch Track

**Status:** Scope frozen; ISC source staging completed for review.  
**Release principle:** Ship a small, genuinely useful Computer Studies release first. Expand chapter-by-chapter.

## Frozen V1.0 scope

- ICSE IX/X Computer Applications (Java)
- ISC XI/XII Computer Science (Java)

Mock tests, AI Study Bot, analytics, CBSE, Robotics & AI, ISC AI and other non-computer subjects are deferred.

## Initial source findings

- The four BoardPrep manifests for the selected subjects remain empty (`sections: []`) with pending syllabus baselines.
- Legacy Java learning content and route families exist. The legacy catalog includes 11 Class IX and 13 Class X metadata entries, but metadata counts are not proof of complete lessons.
- `javaCurriculum.js` generates generic/template questions and sample code; do not expose these as finished board material without review.
- ICSE practical records in `practicals.js` are explicitly metadata-only, with null program statements, solutions and outputs.
- ISC XI has 14 syllabus topics, structured learning content, enhancements, 21 practical-pack task records and an advanced practice pack. Practical records are tasks, not full worked solutions.
- ISC XII has 12 syllabus topics. The existing data includes 10 dynamic lesson keys (including a supplemental Python lesson) plus separate Boolean Algebra, Hardware and K-Map routes. This is useful source content but is not automatically academically approved.
- The legacy ISC XI/XII routes reference local SVGs. Required visuals have been included in the launch branch.

## Copyright and publication gate

- Official syllabi may be used for topic mapping; do not reproduce textbook paragraphs, proprietary solved examples or question banks.
- Rewording copied material is not enough. Use independently authored content or assets with documented rights.
- Record content provenance, author and reviewer status per chapter.
- Only publish content with completed academic review and route/rendering verification. Drafts, placeholders and unreviewed items must not be student-visible as complete.
- Mark gaps as Coming Soon; do not claim full syllabus coverage when only a subset is ready.

## Readiness states

- **READY:** Provenance recorded, academically reviewed, code/output checked, rendering/navigation verified.
- **REVIEW:** Content exists but still needs review.
- **INCOMPLETE:** Material is partial or not coherent as a lesson.
- **COMING SOON:** Missing or intentionally withheld.

## Execution checklist

- [x] Dedicated branch created from main.
- [x] Scope freeze and copyright gates recorded.
- [x] ISC XI/XII existing lesson sources, route files and required visuals staged on this branch for review.
- [x] ISC chapter readiness matrix added.
- [ ] Reconcile and review ICSE IX/X chapter content and class mapping.
- [ ] Complete chapter-level academic/provenance review for candidate ISC and Java material.
- [ ] Select the smallest useful READY set.
- [ ] Make only necessary navigation/publication changes.
- [ ] Run fresh tests, lint, typecheck, production build and student-facing desktop/mobile QA.
- [ ] Create draft PR with known gaps and test evidence.
- [ ] Obtain explicit approval before merge or deployment.

## Change boundaries

All work stays on `release/v1.0-launch-track`. No merge to main, deployment, production data changes, or weakening security controls without explicit approval. Never use production Firebase for tests.

## Launch strategy

Do not rebuild the BoardPrep engine or populate every subject manifest as a prerequisite. First prepare a small set of genuinely reviewed lessons using the existing working routes. Once students can study those lessons, add remaining material incrementally.
