# Target95 V1.0 Launch Track

**Status:** ISC XI/XII source inventory staged; publication is currently locked behind chapter-level review.  
**Release principle:** Ship the smallest genuinely useful Computer Studies release once at least one chapter is independently verified. Do not hold that release for unrelated perfection work.

## Frozen V1.0 scope

- ICSE IX/X Computer Applications (Java)
- ISC XI/XII Computer Science (Java)

Mock tests, AI Study Bot, analytics, CBSE, Robotics & AI, ISC AI and other non-computer subjects are deferred.

## Staging facts and current limits

- The launch branch is dedicated and isolated from `main`.
- Repository inspection confirms the source tree includes ISC XI/XII registries, lesson data, route families and related visual assets. The staging comment records 14 ISC data/source files, 22 route files and 47 existing visuals.
- Important PR-diff distinction: the original staging PR introduced two launch documents; the ISC source files/assets were already present in the `main` baseline and are inherited by the release branch. They are not 14+22+47 newly added PR files.
- ISC XI registry tracks 14 topics. Its 21 practical-pack records are task/assignment prompts with expected-output summaries, tests and viva prompts; they are not complete worked practicals.
- ISC XII registry tracks 12 topics. Its content is distributed between 10 dynamic lesson keys (including supplemental Python) and separate Boolean Algebra / Computer Hardware / K-Map routes. A registry entry or page existing does not prove academic completeness.
- ICSE IX/X Java class mappings and their publishable content still require review. Legacy catalog metadata counts are not proof of complete lessons.
- Some pre-existing marketing copy implied full coverage or completion before that had been verified. The ISC hubs have been changed to show review status and not to promise full syllabus coverage.
- V1.0 navigation no longer offers the deferred Class XII mock-test entry.

## Student publication gate

- The ISC XI and ISC XII verified chapter allowlists are intentionally empty until an individual chapter passes the review matrix.
- The dynamic ISC XI and ISC XII chapter routes enforce the allowlists server-side. The separate Boolean Algebra and Computer Hardware routes also enforce the gate. Do not rely on a hidden link alone; direct URLs must remain protected.
- Hubs show tracked topics as REVIEW / Coming soon. This is deliberate until reviewers explicitly add a chapter ID to its allowlist after evidence is recorded.
- Do not add a chapter ID merely because a route builds or renders.

## Copyright and provenance gate

- Official syllabi may be used for topic mapping; do not reproduce textbook paragraphs, proprietary solved examples or question banks.
- Rewording copied material is not enough. Use independently authored content or assets with documented rights.
- Record provenance, author and reviewer status per chapter and per relevant asset.
- Check worked answers and MCQ keys; compile/run Java examples and verify sample I/O.
- Check edge cases, question wording, marks, route rendering, asset paths, mobile layout, keyboard navigation and image descriptions.
- Draft, placeholder, provenance-unclear or unreviewed content must never be presented as finished.

## Readiness states

- **READY:** Provenance recorded, syllabus mapping confirmed, academic review completed, answers/code/output checked, and desktop/mobile rendering/navigation verified.
- **REVIEW:** Content exists but one or more required checks remain.
- **INCOMPLETE:** Material is partial or not coherent as a lesson.
- **COMING SOON:** Missing or intentionally withheld from students.

## Execution checklist

- [x] Dedicated branch created from main.
- [x] V1.0 scope and copyright gates recorded.
- [x] ISC XI/XII source inventory and chapter readiness matrix recorded.
- [x] Student-facing ISC hub copy corrected to avoid unsupported completeness claims.
- [x] REVIEW / Coming soon states added to ISC XI/XII hubs.
- [x] ISC XI/XII dynamic chapter routes protected by server-side verified allowlists.
- [x] Class XII Boolean Algebra and Computer Hardware static routes protected by the same publication gate.
- [x] Deferred Class XII mock-test card removed from V1.0 hub.
- [ ] Reconcile ICSE IX/X Java lessons against the official syllabus for the correct examination year.
- [x] Initial 2028 syllabus/content audit recorded; Boolean Algebra propositional-logic bridge authored (chapter still REVIEW).
- [ ] Complete remaining chapter-level academic/provenance review for candidate ISC and ICSE Java lessons.
- [ ] Select and approve the smallest useful READY chapter set; update the relevant allowlist only with evidence.
- [x] Half-adder/full-adder rows checked; encoder/decoder/MUX/DEMUX assumptions and equations clarified.
- [x] Added helper to filter generic Java assessment placeholders.
- [x] Central Java curriculum read-model filters generated fallback prompts; legacy study metrics now derive counts from the authored chapter bank.
- [x] Guard direct Java question routes against generic curriculum placeholder records.
- [ ] Audit remaining Java consumers and replace generic prompts with reviewed, authored exercises.
- [ ] Compile/run all ISC Java worked examples and verify expected outputs.
- [ ] Run fresh tests, lint, typecheck and production build after the latest code changes.
- [ ] Verify student-facing desktop/mobile routes and direct-URL publication gates.
- [ ] Review Vercel Preview in a real browser; deployment Ready status alone is not browser QA.
- [ ] Keep PR #130 draft until review and QA evidence are complete.
- [ ] Obtain explicit approval before merge or production deployment.

## Change boundaries

All work stays on `release/v1.0-launch-track`. No merge to main, production deployment, production-data changes, or weakening authentication/security controls without explicit approval. Never use production Firebase for tests.

## Launch strategy

Do not rebuild the BoardPrep engine or populate every subject manifest as a prerequisite. First prepare a small set of genuinely reviewed lessons using the existing routes. Keep all other chapters visibly under review, then publish verified chapters incrementally.
