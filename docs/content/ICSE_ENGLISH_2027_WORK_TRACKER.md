# ICSE English — Work Tracking (CISCE Examination Year 2027)

## Status summary (14 December 2026)

- Registry: 40 chapter entries across ICSE Classes IX and X; all 22 prescribed Literature units are represented by lesson files.
- Language: Class IX has 11 registered modules; Class X has 7 registered modules. Integrated Paper 1 mocks are original practice, not official specimen papers.
- Automated content counts and checks must be refreshed against the final head; historical totals below are not a substitute for the final validator output.
- Publication: keep every chapter marked `draft` until a qualified ICSE English teacher has signed off. The Class IX Julius Caesar registry status has been corrected to draft to match its lesson file.
- CI: last recorded PR validation on the previous head passed, but fresh validation is required after today's commits.
- Preview: a READY Preview is recorded for an earlier SHA only. The deployment integration reported the Vercel daily deployment quota; no latest-head Preview is claimed.

## Class IX — Literature in English
- [x] Julius Caesar — Acts I–II (registry and lesson both draft; teacher review pending)
- [x] Bonku Babu's Friend — Satyajit Ray (draft; teacher review pending)
- [x] Oliver Asks for More — Charles Dickens (draft; teacher review pending)
- [x] The Model Millionaire — Oscar Wilde (draft; teacher review pending)
- [x] The Home-coming — Rabindranath Tagore (draft; teacher review pending)
- [x] The Boy Who Broke the Bank — Ruskin Bond (draft; teacher review pending)
- [x] The Night Mail — W. H. Auden (draft; teacher review pending)
- [x] Skimbleshanks: The Railway Cat — T. S. Eliot (draft; teacher review pending)
- [x] I Remember, I Remember — Thomas Hood (draft; teacher review pending)
- [x] A Doctor's Journal Entry for August 6, 1945 — Vikram Seth (draft; teacher review pending)
- [x] A Work of Artifice — Marge Piercy (draft; teacher review pending)

## Class X — Literature in English
- [x] Julius Caesar — Acts III–V (draft; teacher review pending)
- [x] With the Photographer — Stephen Leacock (draft; teacher review pending)
- [x] The Elevator — William Sleator (draft; teacher review pending)
- [x] The Girl Who Can — Ama Ata Aidoo (draft; teacher review pending)
- [x] The Pedestrian — Ray Bradbury (draft; teacher review pending)
- [x] The Last Lesson — Alphonse Daudet (draft; teacher review pending)
- [x] Haunted Houses — H. W. Longfellow (draft; teacher review pending)
- [x] The Glove and the Lions — Leigh Hunt (draft; teacher review pending)
- [x] When Great Trees Fall — Maya Angelou (draft; teacher review pending)
- [x] A Considerable Speck — Robert Frost (draft; teacher review pending)
- [x] The Power of Music — Sukumar Ray (draft; teacher review pending)

## English Language — Class IX
- [x] Grammar: tenses, subject-verb agreement, active and passive voice, direct and indirect speech, prepositions (15 questions each).
- [x] Composition: essay writing; letter writing.
- [x] Comprehension: unseen prose, vocabulary in context and summary.
- [x] New module: Notice and Email Writing, with a worked notice and email pair (15 questions).
- [x] New module: Vocabulary and Summary Writing, with an original passage (15 questions).
- [x] Integrated Paper 1 mock in its own chapter file, with 15 questions (previously it shared the essay-writing file, which duplicated every question ID).

## English Language — Class X
- [x] Composition Writing, Letter Writing, Notice and Email Writing, Comprehension Skills, Functional Grammar and Usage.
- [x] New module: Vocabulary and Summary Writing (15 questions).
- [x] Integrated Paper 1 mock in its own chapter file, with 15 questions.
- [x] Repaired eight question records whose prompt, answer and marks had been stored in the wrong fields.
- [x] Replaced truncated registry blurbs with complete sentences.
- [x] Added the missing vocabulary lists to all five Class X Language lessons.

## Migration and repository baseline
- The branch was merged with latest `main` (`e5ca556d`) before this pass, so the validator baseline matches the current repository.
- Six legacy Class IX Literature files that belong to the Class X list remain in the repository. They are not registered and are not read by any route; they are left untouched until a dependent-reference check is completed.
- CISCE Examination Year 2028 text lists remain unverified; do not infer them from 2027.

## Quality gates
- [x] Unique chapter IDs, slugs and question IDs; one file per registry entry.
- [x] Valid MCQ indices and answer text that matches the option at `correctIndex`.
- [x] Complete answer and explanation fields; question type and numeric marks checked.
- [x] Verified 2027 author attribution for all 22 prescribed Literature entries.
- [x] Learning outcomes, learning sections and vocabulary in every Language lesson.
- [ ] Subject-specialist teacher review of every Literature lesson.
- [ ] Manual desktop, tablet and mobile visual QA against a Preview built from the final exact head.

## Publication safety
Nothing on this branch is merged or deployed. Unreviewed chapters stay draft, so they do not appear on student routes. Publication needs a recorded teacher review; internal validation alone is not treated as academic sign-off.


## Independent Class X English review — 13 December 2026

- [x] Inspected all 11 Literature chapter files and seven Language chapter files against the ICSE Examination Year 2027 subject scope.
- [x] Corrected Class X question-ID prefixes in With the Photographer; corrected The Last Lesson's language/freedom wording and historical context; corrected The Pedestrian's final-house description and Mead/profession explanation; refined a poetic-device explanation in Haunted Houses.
- [x] Expanded original question banks for Julius Caesar Acts III–V, The Elevator, The Girl Who Can and The Power of Music. All additions remain draft.
- [ ] Subject-specialist review and exact-commit Preview/desktop/tablet/mobile QA remain mandatory before publication.
- Note: external cross-checks are supporting references; the prescribed text and official CISCE syllabus remain controlling sources. Automated JSON checks do not constitute academic sign-off.


## Independent senior-teacher verification findings — 14 December 2026

This section records a separate content-quality pass. Registry coverage and structural validity are not equivalent to subject-teacher approval.

### Confirmed strengths
- All 22 prescribed 2027 Literature entries are represented by chapter files on this branch.
- Class IX and Class X Language modules cover the core task families: composition, letters, paired notice/email, unseen prose comprehension/summary, and functional grammar.
- The chapter JSON files inspected use original summaries, explanations and practice tasks; the repository's copyright guardrails should remain in force.
- Class X's original unseen practice passage inspected in the comprehension module is approximately 615 words; this is a guided learning passage, not proof of a full exam paper.

### Findings that remain open
- Most Literature lessons still have small question banks. Examples inspected: Class IX Oliver Asks for More and The Night Mail each contain four questions. These are starter banks, not sufficient evidence of comprehensive extract/context, short-answer and analytical practice.
- Extract/context preparation is uneven. The questions should explicitly test stage/scene context for drama and speaker, situation, imagery, sound and line-context for poetry, while avoiding reproduction of substantial copyrighted text.
- Class IX integrated mock unseen passage in the current task file is approximately 413 words. Expand it to around the official syllabus's roughly 500-word expectation, then validate the count mechanically.
- Both integrated mock task guides currently allocate about 1h45. ICSE English Language Paper 1 is a two-hour examination; reframe the practice as a two-hour sitting or clearly label the shorter timing as a partial drill rather than a full-paper simulation.
- The integrated mocks do not yet present a complete, teacher-approved official mark allocation. Keep the existing practice rubric explicitly labelled BoardPrep guidance; do not invent an official marks split.
- The Class IX Julius Caesar registry/file publication-state mismatch was found: registry status had been published while the chapter's `reviewStatus` was draft. The registry has now been corrected to draft in this branch. Recheck that all English registry entries and lesson files remain consistently draft before publication.
- Class X comprehension material includes an original passage of approximately 615 words. This can remain an extended practice passage, but any mock intended to mirror the board's approx. 500-word passage should state and meet that target.

### Human academic review still required
- A qualified ICSE English teacher must compare character/plot details, poetic devices, speaker and context interpretations, and model answers directly with the prescribed school anthology and the Shakespeare edition used by the school.
- Do not treat this repository audit, validator success or AI review as teacher sign-off.
- Do not publish or merge on the basis of structural checks alone.

### Next execution sequence
1. Expand short Literature question banks with original, text-specific practice; add extract/context prompts in paraphrase rather than reproducing copyrighted lines.
2. Expand Class IX unseen prose practice to the prescribed approximate length and update both mock timing statements to two hours for full-paper practice.
3. Add regression checks for question mix, question-bank minimums, passage word-count bands and consistent draft status across registry and chapter file.
4. Run the full workflow on the exact final SHA and separately record whether a READY Preview exists for that same SHA.


### Remediation applied — 14 December 2026
- [x] Corrected Class IX Julius Caesar registry status to `draft`, matching `reviewStatus` in the lesson file.
- [x] Hardened `validate:icse-english` to require registry status and lesson `reviewStatus` parity and to reject any unreviewed non-draft entry.
- [x] Expanded Class IX Oliver Asks for More and The Night Mail original question banks from 4 to 7 questions each.
- [x] Expanded the Class IX integrated mock's original unseen passage to approximately 540 words.
- [x] Updated Class IX and X integrated mock instructions to use a two-hour full-paper practice sitting.
- [x] Added validator coverage gates for Literature question-bank minimums and the integrated-mock unseen-passage word-count band (450–550 words).
- [ ] Run fresh full CI on the latest head and inspect the result.
- [x] Exact-head READY Preview exists and desktop subject routes were inspected; mobile viewport and student chapter/lesson interactions remain pending because chapters are still draft.


## Student-facing QA results — 14 December 2026

- Exact Preview deployment: https://target95-j1piekkyh-my-self18.vercel.app
- Exact deployed commit: `302746f63cfd1a043d2b937a6bf9a3244e434b79` (deployment READY).
- Vercel Deployment Protection was passed using the owner's connected session. No additional application sign-in was required for the public student-facing routes.
- UI navigation verified: `/learn` → `/learn/icse` → `/learn/icse/class-9` and `/learn/icse/class-10`.
- Class IX and X subject grids display English as **Coming soon** / **No published chapters yet**. Because each subject has zero published chapters, the cards are intentionally non-clickable under the existing `getPublishedChapters` gating.
- Direct Class IX English route `/learn/icse/class-9/english` loads and renders its registered-subject placeholder.
- The browser automation encountered `ERR_TUNNEL_CONNECTION_FAILED` for the direct Class X English route. A separate fetch against the same exact immutable deployment URL returned **HTTP 200** and the expected English subject placeholder HTML for `/learn/icse/class-10/english`; this is not a confirmed application route failure.
- Source registries for both classes contain the English Language and Literature chapter entries, but the entries remain `draft`. Therefore no chapters are exposed to the student route today.
- Chapter navigation, lesson/question rendering and student interaction could not be tested because there are no published English chapters. Desktop shell/subject views were inspected; mobile viewport QA was **not performed** in this run.
- No confirmed application-level rendering error was observed on the Class IX route or in the Class X HTTP 200 response. The Class X browser tunnel timeout is recorded as an automation/network limitation, not an application defect.
- Next: complete mobile viewport QA and repeat chapter/lesson/question interactions after qualified teacher sign-off and an explicitly approved controlled publication. Do not change draft status as part of QA.
- Keep Vercel Deployment Protection enabled. Do not merge or publish draft content as part of this QA pass.

## Validator correction and release checkpoint — 14 December 2026

- The integrated Paper 1 mock passages are stored as real newline-separated paragraphs inside lesson JSON. Their extracted body lengths are Class IX **532 words** and Class X **477 words**, both inside the repository gate of 450–550 words.
- The validator's original escaped-newline split incorrectly counted zero words. A first correction changed the split expression, but the first CI rerun checked an older synthetic PR merge ref and still reported one word. The current PR branch validator contains the corrected newline expression; a fresh PR event must validate the latest synthetic merge tree before the fix is considered proven.
- Latest known Actions run #49326250775: academic data validation and chapter audit passed; English validation failed in the older synthetic merge checkout; Firestore rules passed. Link audit, app build and unit tests did not run because the job stopped at the English validator.
- The Vercel integration reported a build-rate-limit failure and has not created an exact-head Preview for the current branch head. Older Preview QA is not exact-head evidence.
- Browser checks on the earlier Preview covered six desktop student-shell routes, but the browser could not resize to a 390px or 360px viewport. Actual mobile QA remains incomplete.
- Student lesson/question interactions remain gated because English chapters are still draft. Do not publish solely to make the routes testable; record qualified teacher sign-off first.

## Class X release checkpoint — 15 December 2026

This section supersedes earlier Preview/CI notes above where their deployment SHA or CI status is older.

- Current focus: ICSE Class X English, comprising seven Paper 1 Language modules and eleven Paper 2 Literature modules.
- Academic approval: **pending**. No qualified ICSE English teacher review submission or chapter-level sign-off is recorded in PR #134. All 18 registry entries and lesson reviewStatus values remain draft.
- Exact Preview desktop check before the mobile regression addition: commit 3463c88783a4633ee860075f5b6738ed43b326e3, deployment READY at https://target95-kfeqzhkjb-my-self18.vercel.app. Class X subject listing and English registered-subject placeholder were verified; no draft lessons/questions were exposed.
- A follow-up browser run confirmed the same student-facing state on desktop width. The browser automation cannot set actual 390px or 360px viewports, so its run is not a mobile pass.
- Added Playwright E2E spec test/e2e/icse-class10-english-mobile.spec.mjs. It checks the class subject grid at 390x844 and 360x800, no horizontal overflow, the English Coming soon/zero-chapter gate, the subject placeholder, and back-navigation.
- Updated .github/workflows/validate.yml to install Chromium and run that Playwright spec in the mobile project after the production build. The test runs against the exact commit's local production build and does not disable Vercel protection or publish draft content.
- Fresh Actions validation and a READY Vercel Preview for the new PR head must be confirmed separately; the preceding green Actions run and READY Preview belonged to the earlier head.
- Student lesson/question/answer interactions remain unavailable until a qualified teacher explicitly approves chapters and only those approved modules are published to a controlled Preview.
- No chapter status was changed, no merge was performed, and no Production deployment or alias change was made.

## AI academic review and controlled Preview decision — 15 December 2026

- The project owner asked GPT-6 to assume the Class X English review role because no qualified human reviewer was available. This is an explicitly **AI-only** review, not a credentialed human ICSE English teacher certificate or official CISCE approval.
- All 18 Class X ICSE English modules (7 Language, 11 Literature) have been reviewed against the official CISCE 2027 syllabus and Appendix I. The AI outcome is approved for **controlled Preview only**.
- Detailed report: `docs/content/ICSE_CLASS_X_ENGLISH_AI_REVIEW_2027.md`. Machine-readable manifest: `src/app/data/boardprep/content/icse/class-10/english/ai-review.json`.
- All 18 Class X registry statuses and corresponding lesson `reviewStatus` values are `published` for this Preview batch only. Each lesson carries matching AI review metadata. Class IX remains draft.
- Class X contains **231 practice questions**: 105 Language and 126 Literature. Registry/lesson IDs, question IDs, prompts, answers, explanations, MCQ key parity and status parity were rechecked. The integrated Paper 1 mock passage has 477 words; the guided comprehension passage has 607 words.
- Corrections during review: clarified Alsace and Lorraine in `The Last Lesson`; clarified the billy goat's intervention in `The Power of Music`; corrected the Portia news sequence in `Julius Caesar`; added text-specific question coverage to `With the Photographer`, `The Elevator` and `The Girl Who Can`.
- `scripts/validate-icse-english.mjs` now allows Class X publication only when the AI-only controlled-Preview manifest exactly matches all 18 registered IDs and every published lesson's review metadata. Other unreviewed English material remains draft.
- Playwright mobile E2E tests target the published Class X subject page and actual lesson/practice/navigation flows at 390×844 and 360×800.
- Production release remains NOT APPROVED. Exact-head CI and a READY Preview for the current commit must pass before student-facing QA can be signed off. The earlier Vercel daily deployment quota failure blocked a fresh Preview. The exact school-used Shakespeare and *Treasure Chest* editions were not supplied, so edition-specific line references and translation wording remain a limitation.
