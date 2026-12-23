# Target95 — ICSE IX–X and ISC XI–XII 2028 Subject Reconciliation

**Date:** 23 December 2026
**Working branch:** `content-2028-reconcile`
**Basis:** merged `origin/main` (`5dcb3f86`), the Biology/Accountancy branch `freebuff/72427759dfe9d52f7a1edff2` (PR #201, `79c86540`) and the English 2028 branch `english-2028-content` (PR #218, `f8a73312`), then ported published subject content from older verified branches.

## 1. Why a reconciliation was needed

The ICSE and ISC BoardPrep content was spread over several branches, so the
student-facing tree on any one branch was incomplete:

- `origin/main` had ICSE X Physics, Chemistry, Mathematics, Biology, Geography,
  History & Civics, Hindi and ICSE IX Science, Mathematics, Geography, Hindi,
  History & Civics, plus ISC XII Physics, ISC XII Mathematics and ISC XI
  Mathematics.
- PR #201 (`freebuff/72427759dfe9d52f7a1edff2`) added the 2028 Biology chapters
  for ICSE IX, ICSE X, ISC XI and ISC XII and 2028 Accountancy.
- PR #218 (`english-2028-content`) added the 2028 English literature and
  language chapters for ICSE IX, ISC XI and ISC XII.
- Older branches still held complete published content that was never merged:
  `fix/boardprep-mathematics-publication` (ICSE IX Computer Applications; ISC XI
  Physics, Chemistry, Business Studies, Commerce, Economics, Geography, History
  and Political Science), `fix/icse-english-pr131-scope` (ICSE X English
  language and literature) and `feat/boardprep-icse-isc-completion`
  (ISC XII Chemistry registry).
- ISC XII educational subjects other than English, Mathematics, Physics,
  Chemistry, Biology and Accountancy had no chapter content on any branch.

All of the above was consolidated on `content-2028-reconcile`. The migration
validator now passes with **428 published chapters and 5,917 questions**.

## 2. Subject status after reconciliation

Legend: **Complete** = all registered chapters are published with a chapter
file and questions; **Partial** = some registered chapters are still planned;
**Missing** = no published chapter content yet. The syllabus baseline year is
the year recorded in `subject.json`; `pending` means the baseline was never
verified.

### ICSE Class IX

| Subject | Baseline | Registered | Published | Questions | Status |
|---|---|---:|---:|---:|---|
| English | 2028 official-verified | 20 | 20 | 245 | Complete |
| History & Civics | 2027 official-verified | 14 | 14 | 168 | Complete |
| Mathematics | 2027 official-verified | 14 | 14 | 372 | Complete |
| Physics | 2027 official-verified | 9 | 9 | 234 | Complete |
| Chemistry | 2027 official-verified | 6 | 6 | 84 | Complete |
| Biology | 2028 official-verified | 13 | 13 | 156 | Complete |
| Geography | 2027 official-verified | 11 | 11 | 131 | Complete |
| Hindi | 2027 pending | 6 | 6 | 40 | Complete (baseline pending) |
| Computer Applications | 2028 verified | 11 | 11 | 111 | Complete |

### ICSE Class X

| Subject | Baseline | Registered | Published | Questions | Status |
|---|---|---:|---:|---:|---|
| English | 2028 official-verified | 18 | 18 | 189 | Complete (some chapters need more questions) |
| History & Civics | 2027 pending | 20 | 20 | 202 | Complete (baseline pending) |
| Mathematics | 2027 official-reported | 18 | 18 | 396 | Complete |
| Physics | 2027 official-verified | 10 | 10 | 220 | Complete |
| Chemistry | 2027 official-reported | 12 | 12 | 309 | Complete |
| Biology | 2028 official-verified | 17 | 17 | 204 | Complete |
| Geography | 2027 pending | 15 | 15 | 144 | Complete (baseline pending) |
| Hindi | 2027 pending | 5 | 5 | 33 | Complete (baseline pending) |
| Computer Applications | 2027 pending | 0 | 0 | 0 | **Missing** |

### ISC Class XI

| Subject | Baseline | Registered | Published | Questions | Status |
|---|---|---:|---:|---:|---|
| English | 2028 official-verified | 15 | 15 | 180 | Complete |
| Mathematics | 2027 official-verified | 18 | 17 | 238 | Partial — `mathematical-induction` is supplementary and stays planned |
| Physics | 2027 official-verified | 10 | 10 | 120 | Complete (legacy 2027 content; 2028 check pending) |
| Chemistry | 2027 official-verified | 15 | 15 | 152 | Complete (legacy 2027 content; 2028 check pending) |
| Biology | 2028 official-verified | 20 | 20 | 240 | Complete |
| Geography | 2027 official-verified | 7 | 7 | 70 | Complete (legacy 2027 content; 2028 check pending) |
| Hindi | 2027 pending | 0 | 0 | 0 | **Missing** |
| Computer Science | 2027 pending | 0 | 0 | 0 | **Missing** |
| History | 2027 official-verified | 12 | 12 | 120 | Complete (legacy 2027 content; 2028 check pending) |
| Political Science | 2027 official-verified | 12 | 12 | 120 | Complete (legacy 2027 content; 2028 check pending) |
| Economics | 2027 official-verified | 3 | 3 | 30 | Complete (legacy 2027 content; 2028 check pending) |
| Accountancy | 2028 official-reported | 17 | 17 | 195 | Complete |
| Business Studies | 2027 official-verified | 4 | 4 | 40 | Complete (legacy 2027 content; 2028 check pending) |
| Commerce | 2027 official-verified | 8 | 8 | 80 | Complete (legacy 2027 content; 2028 check pending) |

### ISC Class XII

| Subject | Baseline | Registered | Published | Questions | Status |
|---|---|---:|---:|---:|---|
| English | 2028 official-verified | 15 | 15 | 180 | Complete |
| Mathematics | 2027 official-reported | 7 | 7 | 154 | Complete |
| Physics | 2027 official-verified | 10 | 10 | 220 | Complete |
| Chemistry | 2027 official-reported | 10 | 10 | 220 | Complete (registry published in this run) |
| Biology | 2028 official-verified | 14 | 14 | 168 | Complete |
| Hindi | 2027 pending | 0 | 0 | 0 | **Missing** |
| Commerce | 2027 pending | 0 | 0 | 0 | **Missing** |
| Economics | 2027 pending | 0 | 0 | 0 | **Missing** |
| Accountancy | 2028 official-reported | 15 | 13 | 152 | Partial — 2 planned (`redemption-of-debentures`, `database-management-system`) |
| Business Studies | 2027 pending | 0 | 0 | 0 | **Missing** |
| Computer Science | 2027 pending | 0 | 0 | 0 | **Missing** |
| History | 2027 pending | 0 | 0 | 0 | **Missing** |
| Political Science | 2027 pending | 0 | 0 | 0 | **Missing** |
| Psychology | 2027 pending | 0 | 0 | 0 | **Missing** |
| Sociology | 2027 pending | 0 | 0 | 0 | **Missing** |

## 3. Completed in this reconciliation run

1. Merged `origin/main`, PR #201 (Biology/Accountancy 2028) and PR #218
   (English 2028) into `content-2028-reconcile`.
2. Ported ICSE IX Computer Applications (11 published chapters, 111 questions)
   from `fix/boardprep-mathematics-publication`.
3. Ported ISC XI Physics (10), Chemistry (15), Business Studies (4), Commerce
   (8), Economics (3), Geography (7), History (12) and Political Science (12)
   from `fix/boardprep-mathematics-publication`.
4. Published the ISC XII Chemistry registry (10 chapters, 220 questions) from
   `feat/boardprep-icse-isc-completion`; the chapter files were already on main.
5. Published ICSE X English (18 chapters, 189 questions) from
   `fix/icse-english-pr131-scope`, updated its baseline to ICSE 2028 and set
   `examYears` to 2028.
6. Fixed one duplicate question prompt in ISC XII Chemistry
   (`isc-12-chem-q-haloalkanes-01`).
7. Updated the migration validator expected totals to
   `{ boards: 3, classes: 6, subjects: 75, chapters: 428, questions: 5917 }`.

## 4. Remaining gaps (next authoring batches)

1. **ICSE X Computer Applications** — no chapter content. Use the ICSE 2028
   Computer Applications (86) syllabus: the 2028 Class X part drops the
   encapsulation/access-specifier unit and 2D arrays and adds disruptive
   technologies. Do not reuse the 2027 chapter list unchanged.
2. **ISC XI Computer Science** — 16 planned chapter titles exist on the legacy
   branch but no chapter files.
3. **ISC XI Hindi** — 6 planned chapter titles exist on the legacy branch but
   no chapter files.
4. **ISC XII Commerce, Business Studies, Economics, History, Political
   Science, Psychology, Sociology, Hindi** — no registry sections and no
   content. Each needs a 2028 syllabus check, chapter registry and original
   chapters.
5. **ISC XII Computer Science** — a 15-chapter planned registry exists on
   `freebuff/d864f920a510eeefc74bb186`; no chapter files.
6. **ISC XII Accountancy** — review the two planned chapters
   (`redemption-of-debentures`, `database-management-system`) against the 2028
   syllabus before publishing or keeping them as supplementary.
7. **2028 baseline check** — all published subjects whose baseline is still
   2027 need a 2028 syllabus comparison and baseline update where the syllabus
   changed.
8. **Question depth** — ICSE X English has chapters with fewer than 12
   questions (minimum 4). The project standard is 12 questions per new chapter;
   add questions before treating those chapters as fully polished.
9. **Legacy review state** — many ported 2027 chapters carry
   `reviewStatus: "draft"` in their chapter files although their registry entry
   is published. They pass schema and integrity checks; subject-teacher review
   is still pending.

## 5. Files left untouched or noted

- Eight unregistered chapter files remain in the tree and are validated by the
  migration script: two old ICSE IX Biology files (`absorption-by-roots`,
  `transpiration`) and six old ICSE IX English literature files that now belong
  to the ICSE X English registry. No file was deleted.
- `scripts/validate-boardprep-migration.mjs` expected counts now match the
  reconciled totals.
- Checks run: migration validator PASSED (428 published + 3 planned file-backed
  chapters, 8 unregistered files); focused BoardPrep tests 9/9 PASSED.
