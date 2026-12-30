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
| Hindi | 2028 official-reported (unchanged from 2027) | 6 | 6 | 40 | Complete for Section A; Section B prescribed texts not yet written |
| Computer Applications | 2028 verified | 11 | 11 | 111 | Complete |

### ICSE Class X

| Subject | Baseline | Registered | Published | Questions | Status |
|---|---|---:|---:|---:|---|
| English | 2028 official-verified | 18 | 18 | 237 | Complete |
| History & Civics | 2028 official-reported (unchanged from 2027) | 20 | 20 | 202 | Complete |
| Mathematics | 2028 official-reported (unchanged from 2027) | 18 | 18 | 396 | Complete |
| Physics | 2028 official-reported (revised) | 10 | 10 | 239 | Complete — all chapters updated for the 2028 additions |
| Chemistry | 2028 official-reported (revised) | 12 | 12 | 342 | Complete — all chapters updated for the 2028 additions |
| Biology | 2028 official-verified | 17 | 17 | 204 | Complete |
| Geography | 2028 official-reported (unchanged from 2027) | 15 | 15 | 144 | Complete |
| Hindi | 2028 official-reported (unchanged from 2027) | 5 | 5 | 33 | Complete for Section A; Section B prescribed texts not yet written |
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
24. Closed the last four pending ICSE syllabus baselines on 27 December 2026.
    ICSE IX Hindi and ICSE X Hindi now cite the official 2028 Second Languages
    (Indian Languages, Hindi, code 05) document, re-issued in April 2026. The
    PDF returns HTTP 403 to automated fetches, so the text was read through the
    AglaSem Docs mirror. The baseline also records Circular
    CISCE/CIRCULAR/2026-27/33 dated 20 April 2026, which bifurcates the
    prescribed texts for 2027 and 2028: the Class IX paper is set only on the
    Class IX portion, the Class X paper only on the Class X portion, and
    Section A is not bifurcated. Section B prescribed-text chapters are still
    not written, and no prescribed text is reproduced because of copyright.
    ICSE X History & Civics and ICSE X Geography now cite their official 2028
    documents (read from school-hosted copies because cisce.org returns HTTP
    403). The paper structure is recorded in each baseline: History & Civics is
    one paper of 2 hours for 80 marks plus 20 marks Internal Assessment; the 20
    published chapters follow its Civics and History sections. Geography is one
    paper of 2 hours for 80 marks plus 20 marks Internal Assessment (project
    report only); the 15 published chapters follow Part I Map Work and Part II
    Geography of India. All four baselines now carry status `official-reported`
    for 2028. No chapter text changed in this step.
25. Finished the figure set for ISC XI Chemistry and ISC XI Mathematics on 27
    December 2026 with 47 new original SVG diagrams in `public/visuals/isc-xi/`,
    all linked through `figure.src`. ISC XI Chemistry (24 figures across 14
    chapters): limiting reagent, shapes of s, p and d orbitals, diagonal
    relationship, hydrogen bond between water molecules, Boyle and Charles
    graphs, van der Waals corrections, Gibbs feasibility lines, Le Chatelier
    shift, position of hydrogen, hydrogen bonding in ice, s-block trends, BF3
    adduct, n-type and p-type doping, geometrical isomerism, SN2 inversion, SN1
    carbocation, electrophilic substitution in benzene, Markovnikov addition,
    phenoxide resonance, Lucas test, Williamson ether synthesis, carbonyl
    addition, Tollens test and carboxylate resonance. ISC XI Mathematics (23
    figures across 16 chapters): three-set Venn diagram, Cartesian product
    grid, unit circle signs, Argand plane, roots on the number line, sign chart,
    modulus as distance, tree diagram, combinations from permutations, Pascal
    triangle, binomial path count, AP number line, point-line distance, circle
    tangent, cone cut to a parabola, ellipse and hyperbola, three-dimensional
    axes, distance in space, segment division, removable discontinuity, tangent
    and normal, dot plots for spread and dice sample-space grid. Every
    published ISC XI Chemistry figure (44 of 44) and every published ISC XI
    Mathematics figure (36 of 36) now has a src. The two captioned figures in
    the planned supplementary induction chapter stay without src because that
    chapter is not published. Every file is original SVG drawn for Target95; no
    third-party image or copied artwork. Internal review only; the files pass
    XML checks but were not rendered in a browser because `node_modules` is not
    installed.
26. Ran a full CISCE completeness checkup on 27 December 2026 and added a
    read-only audit script, `scripts/audit-cisce-boardprep.mjs`, so the checkup
    can be repeated. Measured on the tree after items 24 and 25: 47 subjects,
    502 published chapters, 15 planned chapters, 6,974 questions. Schema and
    registry errors: 0. Duplicate question ids: 0. Duplicate prompts inside a
    subject: 0. MCQ key or option-count problems: 0. Missing or short
    explanations: 0. Figure paths missing on disk: 0. Redirects: 2, both valid.
    Remaining gaps found and listed in section 4: 527 figure entries without
    src, 238 published chapters without any figure entry, 120 published
    chapters below 12 questions, 127 published chapters without a
    `learningOutcomes` array, 115 published chapters whose file still carries
    `reviewStatus: "draft"`, and 10 cosmetic differences between the registry
    title and the chapter heading. 8 unregistered legacy chapter files remain
    in the tree and pass the migration validator.
27. Started CBSE BoardPrep content on 27 December 2026 with Class XI
    Mathematics (041). The subject baseline is now `official-verified` for
    examination year 2027 against the official CBSE Senior Secondary Curriculum
    2026-27, Mathematics (041) (read on 27 December 2026 from
    cbseacademic.nic.in). No 2027-28 senior secondary curriculum was published
    on that date. Unit marks: Sets and Functions 23, Algebra 25, Coordinate
    Geometry 12, Calculus 08, Statistics and Probability 12; Internal
    Assessment 20. All fourteen chapters are registered in five unit groups;
    the first chapter, Sets, is published with four lesson sections, one
    original SVG figure (`public/visuals/cbse-xi/sets-venn.svg`), six learning
    outcomes, key points, exam focus, vocabulary and 12 original practice
    questions (`origin: "practice"`). The other thirteen chapters stay planned.
    Internal review only; external subject-expert sign-off has not been
    recorded. The migration validator expected totals now read 503 chapters and
    6,986 questions.
28. Added original SVG diagrams for all ISC Class XI Biology chapters on
    27 December 2026. Created 46 new SVG files in `public/visuals/isc-xi/` (for
    example `human-heart.svg`, `human-respiratory-system.svg`,
    `alveolus-gas-exchange.svg`, `neuron-structure.svg`,
    `stages-of-mitosis.svg`, `meiosis-i-ii.svg`, `chloroplast-structure.svg`,
    `calvin-cycle.svg`, `kidney-and-nephron.svg`, `frog-life-cycle.svg`,
    `ts-dicot-monocot-stem.svg`, `three-domain-system.svg`,
    `funaria-life-cycle.svg`, `plant-animal-cell-compare.svg`,
    `taxonomic-hierarchy.svg`) and linked every figure entry in the 20 ISC XI
    Biology chapters through `figure.src`. ISC XI Biology now has 46 of 46
    figure entries linked to a file on disk. All files use the house SVG style
    (white background, Arial text, labelled leaders, footer note) and are
    original drawings; no external image or artwork was used. CISCE audit after
    the batch: 651 figure entries, 170 linked, 481 without src; 217 SVG files,
    170 referenced, 47 unreferenced (46 legacy Java and ICSE files plus the CBSE
    `sets-venn.svg`). Migration validator PASSED (503 chapters, 6,986
    questions); audit PASSED with 0 schema or registry errors; focused
    BoardPrep tests 17/17 PASSED; all 217 SVG files parse and no anchor lies
    outside its viewBox. A browser render of the new SVGs was not done.

29. Added original SVG diagrams for four ISC Class XII Chemistry chapters on
    27 December 2026: electrochemistry, chemical kinetics, coordination
    compounds and biomolecules. Created 13 new SVG files in
    `public/visuals/isc-xii/` (`daniell-cell.svg`,
    `standard-hydrogen-electrode.svg`,
    `molar-conductance-vs-concentration.svg`,
    `lead-accumulator-discharge.svg`,
    `concentration-time-zero-first-order.svg`, `arrhenius-plot.svg`,
    `energy-profile-catalyst.svg`, `cis-trans-square-planar.svg`,
    `crystal-field-splitting-octahedral.svg`, `fac-mer-octahedral.svg`,
    `glucose-open-chain-cyclic.svg`, `peptide-bond-formation.svg`,
    `dna-base-pairing.svg`) and linked all 13 figure entries in those 4
    chapters through `figure.src`. ISC XII Chemistry now has 13 of its 31
    figure entries linked to a file on disk. All files use the house SVG style
    (white background, Arial text, labelled leaders, footer note) and are
    original drawings; no external image or artwork was used. CISCE audit after
    the batch: 651 figure entries, 183 linked, 468 without src; 230 SVG files,
    183 referenced, 47 unreferenced (46 legacy Java and ICSE files plus the CBSE
    `sets-venn.svg`). Migration validator PASSED (503 chapters, 6,986
    questions); audit PASSED with 0 schema or registry errors; focused
    BoardPrep tests 17/17 PASSED; all 230 SVG files parse and no anchor lies
    outside its viewBox. A browser render of the new SVGs was not done.

## 4. Remaining gaps (next authoring batches)

1. **ISC XI Mathematics** — `mathematical-induction` stays planned as
   supplementary.
2. **Legacy review state** — 115 published chapters carry
   `reviewStatus: "draft"` in their chapter files although their registry entry
   is published. They pass schema and integrity checks; subject-teacher review
   is still pending.
3. **Question depth** — 120 published chapters have 6 to 11 questions, below the
   12-question standard used for new chapters (266 questions would be needed to
   bring all of them to 12): ICSE IX 26 (English 2, History & Civics 1,
   Geography 6, Hindi 6, Computer Applications 11); ICSE X 39 (History & Civics
   19, Geography 15, Hindi 5); ISC XI 53 (Chemistry 14, Geography 7, History 12,
   Political Science 12, Economics 3, Accountancy 5); ISC XII 2 (Accountancy 2).
4. **Learning outcomes** — 127 published chapters have no `learningOutcomes`
   array yet.
5. **Visuals** — 651 figure entries exist in the 502 published CISCE chapters.
   183 have an original SVG file (77 from items 22 and 23, 47 from item 25,
   46 from item 28, 13 from item 29) and 468 entries in other subjects still
   have no image.
   238 published chapters have no figure entry at all. The 47 SVG files in `public/visuals/` that no
   CISCE chapter references are 46 legacy Java and ICSE files plus the new CBSE
   `sets-venn.svg`, which belongs to the CBSE chapter.
6. **ICSE IX and X Hindi Section B** — prescribed-text chapters are not
   written; the official 2028 bifurcation is now recorded in the baseline, and
   no prescribed text is copied.
7. **CBSE** — only Class XI Mathematics (041) has a verified baseline and a
   published chapter so far. Its 13 planned chapters, and the other 28 CBSE
   Class XI-XII subjects in the BoardPrep registry, still have `pending`
   baselines and no chapters.
8. **External review** — subject-expert sign-off and a browser render of the
   pages and SVG files are still pending.

## 5. Files left untouched or noted

- Eight unregistered chapter files remain in the tree and are validated by the
  migration script: two old ICSE IX Biology files (`absorption-by-roots`,
  `transpiration`) and six old ICSE IX English literature files that now belong
  to the ICSE X English registry. No file was deleted.
- `scripts/validate-boardprep-migration.mjs` expected counts now match the
  totals after the CBSE chapter (503 chapters, 6,986 questions).
- `scripts/audit-cisce-boardprep.mjs` is the read-only CISCE completeness
  checkup. It never writes to the repository and exits non-zero only on
  schema or registry errors.
- Ten chapters show a wording difference between the registry title and the
  chapter heading (for example "Sense Organs: Eye and Ear" and "Sense Organs").
  Both are human-readable; no content change was made.
- Checks run: migration validator PASSED (503 published + 15 planned file-backed
  chapters, 8 unregistered files, 6,986 questions); CISCE audit PASSED with 0
  schema errors; all JSON and all 230 SVG files parse; 183 figure src paths
  resolve to files on disk; focused BoardPrep tests 17/17 PASSED.
