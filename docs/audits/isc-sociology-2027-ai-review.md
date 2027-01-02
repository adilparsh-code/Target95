# ISC Class XII Sociology 2027 — AI-assisted academic review

**Review status:** AI-ASSISTED COVERAGE PASS EXPANDED; HUMAN SIGN-OFF AND FINAL VERIFICATION PENDING  
**Review date:** 1 January 2027  
**Branch:** `content/isc-class-12-sociology-2027`  
**Human subject-teacher sign-off:** UNAVAILABLE — no independent Sociology teacher has been identified.  
**Publication state:** DRAFT / NOT APPROVED FOR STUDENT-FACING PUBLICATION.

## Review method and boundaries

This is an AI-assisted editorial and source-alignment review, not independent teacher approval. The official CISCE ISC Sociology (854) Year 2027 syllabus is the controlling curriculum source. The official CISCE specimen paper located during this review is labelled ISC Class XII Specimen Question Paper 2026; its format is used only as a format reference, not mislabelled as a 2027 specimen.

Primary references:
- CISCE, ISC Sociology (854), Examination Year 2027: https://cisce.org/wp-content/uploads/2025/02/11.-ISC-Sociology.pdf
- CISCE, ISC Class XII Sociology Specimen Question Paper 2026 and answer key: https://cisce.org/wp-content/uploads/2025/07/854-SOCIOLOGY-SQP-AK.pdf
- Government of India, PIB FAQ on VB–G RAM G Act, 2025 (11 May 2026): https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259712&lang=1&reg=1

## Work completed in this review pass

1. Re-read the official Class XII syllabus and mapped all seven theory units to the seven chapter records.
2. Reviewed the chapter learning blocks, vocabulary, question wording, answers and explanations for obvious factual, terminology and scope issues.
3. Corrected the Economic Organisation chapter's treatment of MGNREGA:
   - MGNREGA is retained as the historical Act prescribed by the syllabus.
   - The chapter now states that the Act was repealed with effect from 1 July 2026.
   - It distinguishes the VB–G RAM G Act, 2025 as the framework that came into force nationwide on that date and notes its 125-day household guarantee.
   - The MGNREGA practice answer is explicitly framed as historical rather than current law.
4. Added an RTE-focused practice question to Social Change and Development, keeping RTE distinct from RTI.
5. Added targeted syllabus questions on agrarian land relations, 73rd Amendment features, religion theories, kinship usages, gender bias, and historical tribal development programmes.
6. Added definitions for Brahminisation and Westernisation to the Social Stratification learning material and vocabulary, while distinguishing Brahminisation from the broader concept of Sanskritisation.

## Current content inventory

- 7/7 official theory units mapped to 7 chapter files.
- 59 original practice questions across the seven chapters.
- Current question counts by chapter: Economic Organisation 8; Political Organization 8; Religion and Society 8; Social Change and Development 9; Social Institutions 9; Social Stratification 9; Tribal India 8.
- Marks distribution: 7 × 1-mark; 14 × 2-mark; 31 × 4-mark; 7 × 7-mark questions.
- 69 learning blocks across the seven chapter files.
- All chapter records remain `reviewStatus: draft`; registry entries remain `planned`.

The 59-question bank is a chapter-practice bank, not a complete 70-mark mock examination. The official specimen format located for comparison is 14 × 1 mark, 7 × 4 marks and 4 × 7 marks (70 marks total). A separate specimen-style mock paper and complete marking scheme remain future work.

## CI schema correction and coverage expansion (2 January 2027)

- Exact-head CI #1817 failed at `Validate BoardPrep migration counts and chapter records`: all seven Sociology records reported `Chapter ... has no sourceNote`.
- Root cause confirmed in `src/lib/boardprepContentSchema.mjs`: `sourceNote` must be an object with a string `thirdParty` field and a non-empty `boardprep` field. The previous change incorrectly converted the object to a plain string.
- Corrected all seven chapter files to the existing schema (`thirdParty: ""`, `boardprep: ...`). This preserves the intended provenance text and keeps the PIB legal-status reference on Economic Organisation.
- Re-run CI on the new exact head; prior run #1817 is not evidence of a pass.

## Coverage expansion added in the latest pass

- Added direct definitions and glossary coverage for the syllabus terms in every chapter, including the three functional approaches to religion, kinship usages and marriage rules, gender and stratification terminology, Panchayati Raj institutions, and tribal safeguards/programmes.
- Added explicit learning outcomes for distinguishing Gram Sabha from Gram Panchayat; the separate roles of Malinowski, Radcliffe-Brown and Durkheim; RTE versus RTI; marriage rules versus forms; and the wider backward-class mandate of the Kaka Kalelkar and Mandal Commissions.
- Normalised all seven chapter `sourceNote` values to non-empty strings. Replaced the malformed Economic Organisation source note (`[object Object]`) with a direct PIB FAQ reference and legal-status note.
- Manual exact-head checks after the changes: all seven JSON files parse; all source notes are strings; all question schemas pass; IDs and prompts are unique within each chapter; all chapter review statuses remain `draft`; all seven registry entries remain `planned`.
- Current exact-head CI run: Target95 Validation #1816 is running; do not call CI passed until it reaches a successful terminal conclusion.

## Findings still requiring further work

- Complete a formal, item-by-item coverage matrix against every sub-point in the seven official units, including the detailed gender issues list and all tribal industrial labour/commission examples.
- Verify all named gender issue examples in the full CISCE syllabus against the current chapter text; maintain sensitive, non-graphic and sociological treatment.
- Independently verify tribal industrial labour examples, named commissions, constitutional safeguards and historical programmes against authoritative primary sources.
- Review answer depth and marking points for every 4- and 7-mark question; add acceptable alternatives and explicit marking points where appropriate.
- Check that every question is unambiguous, its mark value matches the demand, and no answer overstates a regional or community-specific practice.
- Re-run JSON validation, academic-data validation, migration checks, chapter/link audits, build and unit tests after all changes.
- Conduct a final editorial pass for language, consistency, references and student usability.

## Publication gate

Do not mark any chapter reviewed or published on the basis of this AI pass. Do not merge or deploy solely because automated checks pass. A qualified independent Sociology reviewer is unavailable; record that limitation transparently. The content may be considered for a clearly labelled AI-reviewed pilot only after the remaining factual and coverage checks are complete and the project owner explicitly approves that publication mode.

## Change log for this pass

- MGNREGA legal-status correction and source note in `economic-organisation.json`.
- Added an RTE practice question in `social-change-development.json`.
- Added one targeted practice question each in `economic-organisation.json`, `political-organization.json`, `religion-and-society.json`, `social-institutions.json`, `social-stratification.json` and `tribal-india.json`.
- Added Brahminisation and Westernisation definitions plus explanatory learning text in `social-stratification.json`.


## AI subject-teacher audit and correction pass (2 January 2027)

**Scope:** All seven ISC Class XII Sociology theory chapters, checked against the official CISCE Examination Year 2027 syllabus (Class XII pages 6–8 of the official PDF). This is an AI-led subject-teacher-style review, not a claim of human examiner approval.

### Corrections and teaching-content expansions committed

- **Social Institutions:** Added primary/secondary/tertiary kinship degree explanations; avunculocal residence; cross- and parallel-cousin definitions; gotra/pravara/sapinda and caste/sub-caste/varna/tribe marriage-rule context; polygamy umbrella distinction; matripotestal, patripotestal and avuncupotestal authority; structural versus functional family change; small-family norm and balanced merits/context.
- **Religion and Society:** Added definitions of religion, science, belief, ritual, superstition and taboo; a comparison table for religion and science; clearer Tylor, Max Müller, totemism, Malinowski, Radcliffe-Brown and Durkheim explanations.
- **Political Organization:** Added the village/block/district three-tier Panchayati Raj structure; clarified Gram Sabha versus Gram Panchayat; added the constitutional architecture and core provisions of the 73rd Amendment, including reservations, State Election/Finance Commissions and the Eleventh Schedule; distinguished Bal Panchayats from statutory Panchayat tiers.
- **Economic Organisation:** Added descriptions of the prescribed tribal livelihood types and the exact historical industrial-labour examples named by CISCE; clarified TRIFED's role; strengthened agrarian relations and Jajmani context.
- **Tribal India:** Added the full syllabus feature-list as historical/analytical descriptors with an explicit warning against treating them as universal; expanded dormitory origin/functions and culture contact; distinguished regionalism from separatism; clarified that Kaka Kalelkar and Mandal were Backward Classes Commissions, not commissions exclusively for Scheduled Tribes.
- **Social Stratification:** Added structured definitions of stratification and its elements; Divine Origin and Traditional caste-origin accounts with a caveat that these are traditional explanations, not scientific proof; lower/middle/upper class discussion; expanded the syllabus-listed gender issues in respectful, non-graphic language.
- **Social Change and Development:** Clarified definition-only scope for industrialisation, urbanisation, modernisation, globalisation and sustainable development; distinguished RTE from RTI and reinforced the relationship between development, environment and quality of life.

### Marking-scheme improvements

- Added an indicative mark allocation to the explanation shown with every existing practice question (1-, 2-, 4- and 7-mark items).
- Four-mark guidance rewards four distinct relevant points or two developed points; seven-mark guidance rewards concept/context, explained arguments, application/example and balanced analysis/conclusion.
- Added chapter-level exam guidance on answer structure and mark discipline.
- Kept the practice bank at 59 questions; no claim is made that it is a complete 70-mark mock paper.

### Audit findings and boundaries

- All seven chapters remain reviewStatus: draft; registry entries remain planned.
- The official syllabus is the controlling scope. Communalism, fundamentalism and secularism are not Class XII Religion and Society subtopics in the 2027 syllabus version checked; they must not be imported from older syllabus versions as required content.
- Tribal feature lists and marriage/kinship customs are taught as syllabus concepts with contextual caveats; students should not generalise them to every community.
- Historical policy/programme references are identified as historical where appropriate. Current-law statements require the cited official government source to remain attached and date-qualified.
- Remaining quality gate: inspect the updated files on the exact latest commit, run all CI jobs, then review any failures. Automated success does not certify academic perfection or substitute for a human teacher's professional sign-off.
- No merge, deployment, publication or status promotion was performed.

### Files updated in this pass

- chapters/social-institutions.json
- chapters/religion-and-society.json
- chapters/political-organization.json
- chapters/economic-organisation.json
- chapters/tribal-india.json
- chapters/social-stratification.json
- chapters/social-change-development.json
