# Target95 — ICSE IX–X and ISC XI–XII 2028 Subject Reconciliation

**Date:** 25 December 2026
**Working branch:** `content-2028-reconcile`
**Basis:** merged `origin/main` (`5dcb3f86`), the Biology/Accountancy branch `freebuff/72427759dfe9d52f7a1edff2` (PR #201, `79c86540`) and the English 2028 branch `english-2028-content` (PR #218, `f8a73312`), then ported published subject content from older verified branches and added the remaining 2028 subjects.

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

All of the above was consolidated on `content-2028-reconcile`, and the missing
2028 subjects were authored. The migration validator now passes with
**506 published chapters and 6,901 questions**.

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
| English | 2028 official-verified | 18 | 18 | 237 | Complete |
| History & Civics | 2027 pending | 20 | 20 | 202 | Complete (baseline pending) |
| Mathematics | 2027 official-reported | 18 | 18 | 396 | Complete |
| Physics | 2027 official-verified | 10 | 10 | 220 | Complete |
| Chemistry | 2027 official-reported | 12 | 12 | 309 | Complete |
| Biology | 2028 official-verified | 17 | 17 | 204 | Complete |
| Geography | 2027 pending | 15 | 15 | 144 | Complete (baseline pending) |
| Hindi | 2027 pending | 5 | 5 | 33 | Complete (baseline pending) |
| Computer Applications | 2028 official-verified | 11 | 11 | 132 | Complete |

### ISC Class XI

| Subject | Baseline | Registered | Published | Questions | Status |
|---|---|---:|---:|---:|---|
| English | 2028 official-verified | 15 | 15 | 180 | Complete |
| Mathematics | 2027 official-verified | 18 | 17 | 238 | Partial — `mathematical-induction` is supplementary and stays planned |
| Physics | 2027 official-verified | 10 | 10 | 120 | Complete (legacy 2027 content; 2028 check pending) |
| Chemistry | 2027 official-verified | 15 | 15 | 152 | Complete (legacy 2027 content; 2028 check pending) |
| Biology | 2028 official-verified | 20 | 20 | 240 | Complete |
| Geography | 2027 official-verified | 7 | 7 | 70 | Complete (legacy 2027 content; 2028 check pending) |
| Hindi | 2028 official-reported | 6 | 6 | 72 | Complete |
| Computer Science | 2028 official-reported | 9 | 9 | 108 | Complete |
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
| Hindi | 2028 official-verified | 6 | 6 | 72 | Complete |
| Commerce | 2028 official-reported | 0 | 0 | 0 | **Redirect** to Business Studies — Commerce (857) is renamed Business Studies (857) for 2028, so it has no chapters of its own |
| Economics | 2028 official-reported | 7 | 7 | 84 | Complete |
| Accountancy | 2028 official-reported | 15 | 13 | 152 | Complete for 2028 — all 13 listed chapters published; 2 supplementary chapters (`redemption-of-debentures`, `database-management-system`) stay planned and draft |
| Business Studies | 2028 official-reported | 5 | 5 | 60 | Complete |
| Computer Science | 2028 official-verified | 8 | 8 | 96 | Complete |
| History | 2028 official-reported | 6 | 6 | 72 | Complete |
| Political Science | 2028 official-reported | 5 | 5 | 60 | Complete |
| Psychology | 2028 official-verified | 8 | 8 | 96 | Complete |
| Sociology | 2028 official-verified | 7 | 7 | 84 | Complete |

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
6. Added 48 original questions to the 11 ICSE X English literature chapters
   that had fewer than 12 questions. Every literature chapter now has at least
   12 questions; the subject total is 237 (language and literature).
7. Fixed one duplicate question prompt in ISC XII Chemistry
   (`isc-12-chem-q-haloalkanes-01`).
8. Published ICSE X Computer Applications (86) for 2028: 11 original chapters
   and 132 questions. The 2028 rules were applied (no encapsulation unit, no 2D
   arrays, disruptive technologies added, 15 assignments and a project).
9. Published ISC XI Computer Science (868): 9 original chapters and 108
   questions, with the 2028 changes (Python at Class XI, file handling text
   files only, no stacks/queues/linked lists).
10. Published ISC XI Hindi (805): 6 original chapters and 72 questions in
    Devanagari.
11. Published ISC XII Psychology (855): 8 chapters and 96 questions; ISC XII
    Sociology (854): 7 chapters and 84 questions. Both follow the 2028 syllabus,
    which is unchanged from 2027, including the 70-mark theory paper and the
    30-mark project paper.
12. Published ISC XII Hindi (805): 6 chapters and 72 questions in Devanagari,
    covering Bhasha aur Vyakaran, Gadya Sankalan, Kavya Manjari, Aashad ka Ek
    Din (Ank 2–3), Saara Aakash Uttararddh and Pariyojana Karya.
13. Published ISC XII Computer Science (868): 8 chapters and 96 questions,
    covering Boolean algebra, computer hardware, Java methods/recursion,
    arrays/String/StringBuffer, inheritance and conceptual interfaces, Python,
    binary trees and Big O, and practical work.
14. Published the remaining ISC XII subjects earlier in the run: Economics (7
    chapters, 84 questions), History (6, 72), Political Science (5, 60) and
    Business Studies (5, 60).
15. Updated the migration validator expected totals to
    `{ boards: 3, classes: 6, subjects: 75, chapters: 506, questions: 6901 }`.
16. Marked ISC XII Commerce as a redirect to Business Studies. The ISC 2028
    syllabus has no separate Commerce paper: subject 857 is Business Studies
    (previously Commerce) and code 859 is Entrepreneurship. The Commerce
    registry keeps no chapters and carries `redirectTo: "business-studies"`.
    The subject page sends the reader to Business Studies, the class page shows
    a "Renamed" card that links to Business Studies, and the validator checks
    that a redirect target exists, has no chain, and has no chapters of its own.
17. Re-checked the two planned ISC XII Accountancy chapters against the 2028
    syllabus (858), full text reviewed on 25 December 2026. The 2028 paper has
    Issue of Debentures (4 marks) and Application of Electronic Spreadsheet
    (3 marks) only: it has no Redemption of Debentures unit and no DBMS unit.
    Redemption appears only as a cash flow item (redemption at par) and as a
    project topic under Issue of Debentures. Both chapters therefore stay
    supplementary, unpublished and draft (`status: "planned"`,
    `syllabusStatus: "supplementary"`, `reviewStatus: "draft"`), and their
    facts and review notes now state that they are not examinable in 2028.

## 4. Remaining gaps (next authoring batches)

1. **ISC XI Mathematics** — `mathematical-induction` stays planned as
   supplementary.
2. **2028 baseline check** — all published subjects whose baseline is still
   2027 need a 2028 syllabus comparison and baseline update where the syllabus
   changed. This includes ISC XI Commerce (857), which still holds 8 legacy
   2027 chapters: the 2028 rename to Business Studies (857) also applies to
   Class XI.
3. **Legacy review state** — many ported 2027 chapters carry
   `reviewStatus: "draft"` in their chapter files although their registry entry
   is published. They pass schema and integrity checks; subject-teacher review
   is still pending.

## 5. Files left untouched or noted

- Eight unregistered chapter files remain in the tree and are validated by the
  migration script: two old ICSE IX Biology files (`absorption-by-roots`,
  `transpiration`) and six old ICSE IX English literature files that now belong
  to the ICSE X English registry. No file was deleted.
- `scripts/validate-boardprep-migration.mjs` expected counts now match the
  reconciled totals (506 chapters, 6,901 questions).
- Checks run: migration validator PASSED (506 published + 3 planned file-backed
  chapters, 8 unregistered files, 6,901 questions); focused BoardPrep tests
  9/9 PASSED.
