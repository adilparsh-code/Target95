# BoardPrep → Target95 Repository Integration Audit

**Audit date:** 2026-12-10

## Executive result

**BoardPrep is only partially integrated into Target95. The full BoardPrep repository and the full BoardPrep PR #1 change set have not been merged wholesale into Target95.**

## Verified source PR
- Source repository: `adilparsh-code/BoardPrep`
- Source PR #1: Add CISCE Class IX English + History & Civics modules
- Status: merged into `BoardPrep/main` on 2026-10-01
- Total PR files changed: 73
- PR #1 source includes Class IX English content and a separate History & Civics module.

## Target95 evidence
- Target95 contains the shared BoardPrep content data tree at `src/app/data/boardprep/content/**` and BoardPrep content/loader/schema code.
- Target95 Class IX English registry is present at `src/app/data/boardprep/content/icse/class-9/english/subject.json`.
- Target95 Class X English registry exists but currently has an empty `sections` array.
- Target95's Class IX English registry and content were adapted to the `icse` namespace.

## File-level verification of the 16 BoardPrep Class IX English files from PR #1

| Source file | Target95 destination | Blob result |
|---|---|---|
| `content/icse/class-9/english/subject.json` | `src/app/data/boardprep/content/icse/class-9/english/subject.json` | Identical SHA |
| `language/composition/essay-writing.json` | Class IX English composition directory | Identical SHA |
| `language/composition/letter-writing.json` | Class IX English composition directory | Identical SHA |
| `language/comprehension/comprehension-skills.json` | Class IX English comprehension directory | Identical SHA |
| 5 Language grammar JSON files | Matching Target95 grammar paths | Present, SHA differs (adapted/divergent; diff review needed) |
| Julius Caesar Acts I–II JSON | Matching Target95 drama path | Present, SHA differs |
| 4 Poetry JSON files | Matching Target95 poetry paths | Present, SHA differs |
| 2 Prose JSON files | Matching Target95 prose paths | Present, SHA differs |

File hashes establish that several files are identical and others are present but different; they do not by themselves prove academic equivalence. The differing files must be diffed before any synchronization.

## Class IX English coverage snapshot in Target95
- Language: 5 grammar, 2 composition, 1 comprehension files.
- Literature: Julius Caesar Acts I–II; The Pedestrian; The Last Lesson; four poetry files.
- Four prescribed literature entries are still planned without files: With the Photographer, The Elevator, The Girl Who Can, The Power of Music.
- Existing chapter files currently carry draft review metadata and need content/answer review.

## Class X English
- Target95 Class X English registry is empty (`sections: []`).
- No Class X English Language/Literature lesson files were present in the audited Target95 tree.

## Scope decisions
- Do not copy the BoardPrep repository root, Next.js app routes, dependencies, config or styles into Target95. Target95 is already a separate Next.js application with its own app, design, architecture and BoardPrep data engine.
- Use BoardPrep only as an upstream content/schema reference where appropriate.
- Preserve Target95's `icse` routes and `src/app/data/boardprep` path conventions.
- Do not overwrite different Target95 English chapter JSON files until content differences are reviewed field-by-field and academically checked.
- Do not import the 33 source content files wholesale; source PR #1 includes Class IX History & Civics files outside this requested English task.

## Next execution sequence
1. Obtain content diffs for the 12 differing existing English files; classify metadata-only changes versus real educational-content differences.
2. Keep identical files unchanged.
3. Complete the four missing Class IX Literature files with original, text-checked notes and questions.
4. Author Class X Literature (Julius Caesar Acts III–V, five prose, five poems) as original study material grounded in prescribed texts.
5. Build Class IX and Class X Language lessons: composition, formal/informal letters, paired notice/e-mail, comprehension, and official-syllabus-aligned functional grammar.
6. Update the subject registries to reference real file-backed chapters, maintaining unique IDs/slugs and draft status.
7. Validate JSON/schema, registry references, question IDs, MCQ indices, answers, explanations, syllabus coverage, internal links, full CI and production build.
8. Keep all work in draft PRs. No merge or deployment without separate approval.

## Status
This audit file does not claim content completion. It records verified repository integration boundaries and the next safe tasks.