# ICSE English — Examination Year 2027 Completion Plan

## Scope
This work is limited to ICSE English for Classes IX and X:
- Paper 1: English Language
- Paper 2: Literature in English

No ISC, CBSE, Hindi or other subjects are in scope.

## Authoritative syllabus baseline
- CISCE, ICSE Examination Year 2027, English (01): https://cisce.org/wp-content/uploads/2025/02/2.-English.pdf
- CISCE, ICSE Examination Year 2027, Appendix I (prescribed textbooks): https://www.cisce.org/wp-content/uploads/2025/02/34.-Appendix-I-List-of-Prescribed-Books.pdf

The 2027 syllabus applies to the 2026–27 academic session. Do not claim that it establishes the prescribed texts for later examination years. Class IX's Year 2028 list must be treated as pending until the corresponding official CISCE documents are checked.

## Paper 1 — English Language
Content must cover the official question/task forms:
1. Composition (narrative, descriptive, reflective/discursive and argumentative approaches; coherent organisation, expression and accuracy).
2. Formal and informal letter writing in the appropriate format and tone.
3. Notice and e-mail writing based on the same given situation/content.
4. Unseen prose comprehension, including inference, vocabulary/context and summary.
5. Grammar and usage: functional grammar, structure, idiom, sentence construction and transformations as specified in the official syllabus.

Provide original explanations, model responses, practice prompts, worked answers, marking points and common-error guidance. Do not copy past-paper questions or commercial guide material.

## Paper 2 — Literature in English

### Class IX
- Drama: Julius Caesar, Acts I–II.
- Prose: Bonku Babu's Friend (Satyajit Ray); Oliver Asks for More (Charles Dickens); The Model Millionaire (Oscar Wilde); The Home-coming (Rabindranath Tagore); The Boy Who Broke the Bank (Ruskin Bond).
- Poetry: The Night Mail (W. H. Auden); Skimbleshanks: The Railway Cat (T. S. Eliot); I Remember, I Remember (Thomas Hood); A Doctor's Journal Entry for August 6, 1945 (Vikram Seth); A Work of Artifice (Marge Piercy).

### Class X
- Drama: Julius Caesar, Acts III–V.
- Prose: With the Photographer (Stephen Leacock); The Elevator (William Sleator); The Girl Who Can (Ama Ata Aidoo); The Pedestrian (Ray Bradbury); The Last Lesson (Alphonse Daudet).
- Poetry: Haunted Houses (H. W. Longfellow); The Glove and the Lions (Leigh Hunt); When Great Trees Fall (Maya Angelou); A Considerable Speck (Robert Frost); The Power of Music (Sukumar Ray).

For every prescribed work, create original, text-grounded study material:
- concise original synopsis / stage or stanza progression;
- context, plot or situation, speaker/characters;
- central ideas, themes, tone and mood;
- characterisation and relationships where applicable;
- literary/poetic devices with explanation of effect;
- vocabulary and difficult expressions explained in fresh wording;
- exam-style extract/context questions, short and analytical questions;
- model answers, answer-writing guidance and common misconceptions.

Do not reproduce the prescribed textbook text, substantial extracts, copyrighted notes, or past-paper question wording. Quote only brief lines when legally permissible and necessary; prefer paraphrase.

## Content integrity and UX requirements
- Use the existing BoardPrep chapter JSON schema and content adapter conventions.
- Give each chapter a stable unique id and canonical slug; each registry file reference must resolve.
- Use status values honestly. Unwritten or unverified lessons must not be represented as published/complete.
- Keep `reviewStatus: draft` until academic review is completed.
- Attach examination year metadata only to content whose scope has been verified.
- Keep Language and Literature separate in navigation and coverage reporting.
- Include a clear internal-assessment note/checklist only where backed by the official syllabus or clearly identified as school-level support, not as a board-paper section.

## QA acceptance checklist
- [ ] Class IX Paper 1 content inventory complete.
- [ ] Class X Paper 1 content inventory complete.
- [ ] All 10 prescribed Class IX Literature texts covered.
- [ ] All 10 prescribed Class X Literature texts covered.
- [ ] Every chapter file parses as JSON and matches the project chapter schema.
- [ ] All registry `file` paths exist and all chapter IDs/slugs are unique.
- [ ] Every MCQ correctIndex is an integer within options bounds.
- [ ] Every question has a non-empty answer/explanation where required.
- [ ] No duplicate question IDs.
- [ ] No placeholder-only or empty lessons marked published.
- [ ] Content accuracy and question-answer correctness manually reviewed.
- [ ] Fresh full CI, academic validation, lint/typecheck and production build pass.
- [ ] Student routes and desktop/mobile reading experience verified.

## Publication guardrail
This branch is draft work only. No merge, publication or production deployment is authorised by this plan.