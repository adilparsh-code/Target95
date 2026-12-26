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
2028 subjects were authored. Every CISCE published subject now carries a 2028
syllabus baseline (checked on 25 December 2026 against CISCE Circular
CISCE/CIRCULAR/2026-2027/03 dated 23 January 2026 and the 2028 syllabus
documents). The migration validator now passes with **502 published chapters
and 6,974 questions**.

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
| History & Civics | 2028 official-reported (unchanged from 2027) | 14 | 14 | 168 | Complete |
| Mathematics | 2028 official-reported (unchanged from 2027) | 14 | 14 | 372 | Complete |
| Physics | 2028 official-reported (revised) | 9 | 9 | 261 | Complete — all chapters updated for the 2028 additions |
| Chemistry | 2028 official-reported (revised) | 8 | 8 | 126 | Complete — all chapters updated for the 2028 additions; `study-of-gas-laws` and `atmospheric-and-environmental-chemistry` authored and published |
| Biology | 2028 official-verified | 13 | 13 | 156 | Complete |
| Geography | 2028 official-reported (unchanged from 2027) | 11 | 11 | 131 | Complete |
| Hindi | 2028 pending (unchanged from 2027) | 6 | 6 | 40 | Complete (baseline pending) |
| Computer Applications | 2028 verified | 11 | 11 | 111 | Complete |

### ICSE Class X

| Subject | Baseline | Registered | Published | Questions | Status |
|---|---|---:|---:|---:|---|
| English | 2028 official-verified | 18 | 18 | 237 | Complete |
| History & Civics | 2028 pending (unchanged from 2027) | 20 | 20 | 202 | Complete (baseline pending) |
| Mathematics | 2028 official-reported (unchanged from 2027) | 18 | 18 | 396 | Complete |
| Physics | 2028 official-reported (revised) | 10 | 10 | 239 | Complete — all chapters updated for the 2028 additions |
| Chemistry | 2028 official-reported (revised) | 12 | 12 | 342 | Complete — all chapters updated for the 2028 additions |
| Biology | 2028 official-verified | 17 | 17 | 204 | Complete |
| Geography | 2028 pending (unchanged from 2027) | 15 | 15 | 144 | Complete (baseline pending) |
| Hindi | 2028 pending (unchanged from 2027) | 5 | 5 | 33 | Complete (baseline pending) |
| Computer Applications | 2028 official-verified | 11 | 11 | 132 | Complete |

### ISC Class XI

| Subject | Baseline | Registered | Published | Questions | Status |
|---|---|---:|---:|---:|---|
| English | 2028 official-verified | 15 | 15 | 180 | Complete |
| Mathematics | 2028 official-reported (unchanged from 2027) | 18 | 17 | 238 | Partial — `mathematical-induction` is supplementary and stays planned |
| Physics | 2028 official-reported (unchanged from 2027) | 10 | 10 | 120 | Complete (legacy 2027 content; 2028 syllabus unchanged) |
| Chemistry | 2028 official-reported (unchanged from 2027) | 15 | 15 | 152 | Complete (legacy 2027 content; 2028 syllabus unchanged) |
| Biology | 2028 official-verified | 20 | 20 | 240 | Complete |
| Geography | 2028 official-reported (unchanged from 2027) | 7 | 7 | 70 | Complete (legacy 2027 content; 2028 syllabus unchanged) |
| Hindi | 2028 official-reported | 6 | 6 | 72 | Complete |
| Computer Science | 2028 official-reported | 9 | 9 | 108 | Complete |
| History | 2028 official-reported (unchanged from 2027) | 12 | 12 | 120 | Complete (legacy 2027 content; 2028 syllabus unchanged) |
| Political Science | 2028 official-reported (unchanged from 2027) | 12 | 12 | 120 | Complete (legacy 2027 content; 2028 syllabus unchanged) |
| Economics | 2028 official-reported (unchanged from 2027) | 3 | 3 | 30 | Complete (legacy 2027 content; 2028 syllabus unchanged) |
| Accountancy | 2028 official-reported | 17 | 17 | 195 | Complete |
| Business Studies | 2028 official-reported (revised, 857) | 10 (6 listed + 4 suppl.) | 6 | 72 | Complete — all five theory units and project work published for 2028; old Business Studies (859) chapters stay supplementary and unpublished |
| Commerce | 2028 official-reported (renamed) | 8 suppl. | 0 | 0 | **Redirect** to Business Studies — renamed for 2028; old 2027 Commerce chapters kept supplementary and unpublished |

### ISC Class XII

| Subject | Baseline | Registered | Published | Questions | Status |
|---|---|---:|---:|---:|---|
| English | 2028 official-verified | 15 | 15 | 180 | Complete |
| Mathematics | 2028 official-reported (unchanged from 2027) | 7 | 7 | 154 | Complete |
| Physics | 2028 official-reported (unchanged from 2027) | 10 | 10 | 220 | Complete |
| Chemistry | 2028 official-reported (unchanged from 2027) | 10 | 10 | 220 | Complete (registry published in this run) |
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
15. Set the migration validator expected totals for the reconciled content;
    after the 2028 baseline check they are
    `{ boards: 3, classes: 6, subjects: 75, chapters: 494, questions: 6781 }`.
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
18. Checked all 24 published CISCE subjects whose baseline was still 2027
    against the 2028 syllabus on 25 December 2026, using CISCE Circular
    CISCE/CIRCULAR/2026-2027/03 dated 23 January 2026 (which lists the subjects
    revised for 2028 and states that the syllabus of the remaining subjects
    remains the same) and the 2028 syllabus texts on the AglaSem Docs mirror.
    18 subjects are unchanged for 2028 and now carry a 2028 baseline: ICSE IX
    and X History & Civics, Mathematics, Geography and Hindi; ISC XI
    Mathematics, Physics, Chemistry, Economics, Geography, History and
    Political Science; ISC XII Mathematics, Physics and Chemistry. Six subjects
    were revised or renamed: ICSE IX and X Physics and Chemistry, and ISC XI
    Business Studies and Commerce. The ICSE science registries moved to 2028
    with the revised scope recorded in their baseline notes; ICSE IX Chemistry
    also registers two previously missing topics (`study-of-gas-laws`,
    `atmospheric-and-environmental-chemistry`) as planned chapters. For ISC XI,
    Commerce (857) is now a redirect to Business Studies, matching Class XII.
    Business Studies (857) is updated to the 2028 five-unit syllabus: its 5
    unit chapters and project work are registered as planned, and the four old
    Business Studies (859) chapters and eight old Commerce (857) chapters are
    kept as supplementary, unpublished material. Published totals fell from 506
    chapters and 6,901 questions to 494 chapters and 6,781 questions because
    those 12 old chapters are no longer published for 2028.
 19. Updated the published ICSE IX and X Physics and Chemistry chapters for the
     2028 syllabus additions and authored the two planned ICSE IX Chemistry
     chapters on 25 December 2026. Each of the 32 affected chapters gained an
     original lesson on its 2028 focus and 3 new practice questions. ICSE IX
     Physics: least count of common instruments and screw-gauge readings;
     motion under gravity and graphical derivation; static and dynamic inertia,
     inverse-square gravitation and applications; Pascal law numericals,
     pressure factors and the three cases of buoyancy; parallel plane mirrors,
     multiple images, key rays and Cartesian convention; wave motion, transverse
     and longitudinal waves, time period, supersonic and subsonic; free
     electrons, types of conductors, charge and Ohm law. Notes mark the removed
     topics in fluids, heat and energy, and magnetism. ICSE IX Chemistry:
     radical reactivity and atmospheric effects; named double displacement
     reactions; solutions, colloids, solubility curves, hardness removal and
     potable water; Rutherford, Bohr, ions and radicals; early periodic laws and
     transition and inner-transition elements; electronic redox and hydrogen as
     a reducing agent. ICSE X Physics: centre of gravity factors and types of
     equilibrium; work-energy theorem and conservation of energy; applications
     of total internal reflection; stages of power distribution and supply
     voltages; latent heat of vaporisation and heating and cooling curves;
     named radioisotopes and fission and fusion definitions. ICSE X Chemistry:
     period 4 with the alkaline earth and zero groups; K2O, Na2O and Na3N dot
     structures and the hydronium and ammonium ions; acid and base
     classification with named salts; calcium and magnesium tests and amphoteric
     aluminium, zinc and lead; metallic versus electrolytic conduction, nickel
     and silver plating and copper electrorefining; mineral, ore, gangue, flux,
     slag and common ores; the silver nitrate chloride test; nitric acid and
     nitrate tests; the sulphate test and Contact process schematic; the Haber
     process schematic; alkyl halide hydrolysis and denatured, methylated and
     spurious alcohol. New chapters `study-of-gas-laws` (Boyle, Charles, absolute
     zero, gas equation, graphs) and `atmospheric-and-environmental-chemistry`
     (atmosphere, acid rain, global warming, ozone depletion, water pollution)
     were written from scratch, each with 4 lessons, figures, and 12 original
     practice questions. Published totals are now 496 chapters and 6,902
     questions. Internal review only; external subject-expert sign-off has not
     been recorded.
20. Closed the remaining readiness gaps on 26 December 2026. The 15 published
    ICSE IX Physics (9) and IX Chemistry (6) chapter files that still described
    their source baseline as examination year 2027 now state that they were
    first written for 2027 and updated for the revised ICSE 2028 syllabus
    (official-reported baseline). The six ISC XI Business Studies (857) 2028
    chapters were authored and published with original lessons, tables, key
    points, vocabulary and 12 original practice questions each: Business:
    Purpose and Classification (10 marks), Forms and Types of Business
    Organisation (30 marks), Contemporary and Evolving Modes of Business (15
    marks), Domestic Trade (10 marks), Business Risks and Insurance (15 marks)
    and Project Work (20 marks). The ten suggested projects are described in
    original words. Published totals are now 502 chapters and 6,974 questions.
    Internal review only; external subject-expert sign-off has not been
    recorded.
21. Added two new easy-reading syllabus guides in `docs/content/`:
    [ISC Business Studies 2028 easy syllabus](../content/isc-business-studies-easy-syllabus-2028.md)
    and
    [ISC Economics 2028 easy syllabus](../content/isc-economics-easy-syllabus-2028.md).
    Both guides use simple English, follow the subject registries and cite the
    CISCE circulars. External subject-expert sign-off is pending.
22. Started the original visual work on 26 December 2026. Nineteen new SVG
    diagrams were drawn for ICSE IX and X and linked to their chapters through
    the existing `figure.src` field. ICSE IX Chemistry: criss-cross formula
    (aluminium sulphate), electron transfer in sodium chloride, Mendeleev
    predictions versus discoveries, laboratory preparation of hydrogen, Boyle's
    law graphs, Charles's law graph, four types of reaction, solubility curves
    of KNO3 and NaCl, and acid rain formation. ICSE IX Mathematics:
    simultaneous equations graph and simple versus compound interest growth.
    ICSE X Mathematics: number line for inequations, ogive with median,
    quadratic graphs for the three discriminant cases, and reflection of a
    triangle in the x-axis. ICSE IX Biology: labelled plant cell and labelled
    flower. ICSE X Biology: labelled motor neuron and open stoma with guard
    cells. Files sit in `public/visuals/icse-ix/` (new) and
    `public/visuals/icse-x/`. Every file is original SVG, so there is no
    third-party image or copied artwork. Internal review only; the diagrams
    were not rendered in a browser because `node_modules` is not installed.
23. Continued the original visual work on 26 December 2026 with 33 new SVG
    diagrams for ISC Class XI, all linked through `figure.src` and stored in
    `public/visuals/isc-xi/`. ISC XI Chemistry (20 figures across 12 chapters):
    electron transfer in sodium chloride, VSEPR shapes, approach to
    equilibrium, pH scale, Hess cycle, catalyst energy profile, delocalised
    benzene ring, ortho, meta and para positions, hydrogen peroxide open-book
    shape, mole map, diamond and graphite, periodic trends, aluminium
    ionisation energies, Solvay process, lime cycle, vapour pressure curve,
    hydrogen energy levels, Aufbau diagonal diagram, crystal field splitting
    and electrolytic refining of copper. ISC XI Mathematics (13 figures across
    13 chapters): sine graph, discriminant parabolas, histogram with midpoints,
    two-set Venn diagram, addition theorem Venn diagram, geometric progression
    staircase, slope as rise over run, secant approaching tangent, graph of
    sin x / x, cube roots of unity, parabola with focus and directrix,
    bijection arrow diagram and line-circle distance cases. Every file is
    original SVG drawn for Target95; no third-party image or copied artwork.
    Internal review only; the files pass XML checks but were not rendered in a
    browser because `node_modules` is not installed.

## 4. Remaining gaps (next authoring batches)

1. **ISC XI Mathematics** — `mathematical-induction` stays planned as
   supplementary.
2. **Legacy review state** — many ported 2027 chapters carry
   `reviewStatus: "draft"` in their chapter files although their registry entry
   is published. They pass schema and integrity checks; subject-teacher review
   is still pending.

## 5. Files left untouched or noted

- Eight unregistered chapter files remain in the tree and are validated by the
  migration script: two old ICSE IX Biology files (`absorption-by-roots`,
  `transpiration`) and six old ICSE IX English literature files that now belong
  to the ICSE X English registry. No file was deleted.
- `scripts/validate-boardprep-migration.mjs` expected counts now match the
  reconciled totals (502 chapters, 6,974 questions).
- Checks run: migration validator PASSED (502 published + 15 planned file-backed
  chapters, 8 unregistered files, 6,974 questions); focused BoardPrep tests
  13/13 PASSED.
