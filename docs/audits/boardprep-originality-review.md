# BoardPrep Originality and Provenance Review

**Date:** 11 December 2026
**Scope:** The 188 published ICSE/ISC chapters and the one new chapter written in this pass.
**Status:** Documentation and sampling only. **No legal clearance is claimed.**

## What was checked

1. Every chapter carries a `sourceNote` object. The shared schema requires `sourceNote.boardprep` and `sourceNote.thirdParty`.
2. The new chapter (ISC XI Chemistry, Structure of Atom) states that it is original material and that no textbook passage or board paper was reproduced.
3. The 41 chapters published in this pass kept their existing text. No passage was copied from a textbook, guidebook or website during this work.
4. A sample of explanations and question prompts from the newly published banks was read and compared mentally with standard textbook phrasing. No verbatim textbook passage was found in the sample.

## Categories

| Category | Count | Notes |
|---|---:|---|
| Original content written in this execution | 1 chapter (22 questions) | ISC XI Chemistry, Structure of Atom |
| Existing content reviewed for schema and internal consistency | 41 chapters published in this pass | Text unchanged; registry, status and review note added |
| Existing content with recorded provenance | 188 published chapters | Each has a `sourceNote`; most say the material is original BoardPrep practice |
| Existing content with uncertain provenance | 0 identified by inspection | Absence of evidence is not proof of clearance |
| Items requiring human or legal review | All 188 | No plagiarism tool, licence check or legal opinion was used |

## Third-party material

- No textbook extract, commercial question bank, coaching material or previous-year paper is knowingly included.
- Syllabus unit names come from CISCE publications and are factual lists, not copied explanatory text.
- The publisher reproduction of the 2026-27 syllabus (Oswal) is recorded only as corroboration of a unit list in some baselines. No Oswal text was copied.
- One third-party mirror of the ICSE IX 2027 Mathematics PDF was reachable. It was not used as a source for content and did not upgrade any baseline.

## Limits

- No automated similarity or plagiarism scan was run. No such tool is configured in the repository.
- No legal review was performed.
- The review notes in the chapters say that external subject-expert sign-off is not recorded. That statement is accurate and must stay until a named reviewer signs off.
- A clean schema check says nothing about copyright. A green CI run says nothing about copyright.

## Recommended next steps

1. Run a similarity check against public web sources and the CISCE sample papers, and record the tool and threshold.
2. Ask a subject teacher to review each published bank and record the reviewer, date and scope.
3. Keep a register of any permitted third-party figure or table with its licence.
4. Remove or rewrite any item that a reviewer flags, rather than paraphrasing around it.
