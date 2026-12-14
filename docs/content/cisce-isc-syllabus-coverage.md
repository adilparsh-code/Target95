# CISCE ICSE + ISC Syllabus Coverage

**Date:** 11 December 2026
**Scope:** ICSE Classes IX-X and ISC Classes XI-XII BoardPrep subjects.
**Method:** For each subject, read the registry baseline in `subject.json`, compare the registered chapter titles and `syllabusStatus` with the recorded unit list, and record the source state. No topic was invented or removed.

## Source access limitation

CISCE serves its syllabus PDFs from `cisce.org`. From this environment every request returned HTTP 403 with the message:

> Looks like you are accessing from a country which is not allowed to access this resource.

A text proxy (`r.jina.ai`) returned the same block. A third-party mirror of the ICSE Class IX 2027 Mathematics PDF was reachable, but it is not a primary source and was not used to upgrade any baseline. Therefore:

- No subject is marked `official-verified` as a result of this pass.
- Baselines recorded earlier as `official-verified` keep that label only as a record of the earlier check. They were not re-verified here.
- Subjects with no baseline record stay `pending` and are not presented as syllabus-complete.

Status vocabulary:

| Status | Meaning |
|---|---|
| official-verified | The registry records a check against the CISCE syllabus document. Not re-verified in this pass. |
| official-reported | The unit list is reported from the CISCE syllabus page and a 2026-27 publisher reproduction, but the primary PDF was not retained or re-read. |
| repository-baseline | The chapters come from an earlier repository state and were not checked against a CISCE document. |
| pending | No official unit list is recorded. |
| BLOCKED | A primary source was needed and could not be reached. |

## Coverage by subject

| Board | Class | Subject | Exam year | Recorded units | Registered chapters | Published | Coverage status |
|---|---|---|---|---|---:|---:|---|
| ICSE | IX | English | 2027 | Language and literature headings from the repository baseline | 19 | 15 | CONTENT_IN_PROGRESS; baseline not verified |
| ICSE | IX | History & Civics | 2027 | Recorded as official-verified earlier | 14 | 14 | Chapters complete; primary source not re-read (BLOCKED) |
| ICSE | IX | Mathematics | 2027 | 8 units | 14 | 14 | Chapters complete; primary source not re-read (BLOCKED) |
| ICSE | IX | Physics | 2027 | Recorded as official-verified earlier | 9 | 9 | Chapters complete; primary source not re-read (BLOCKED) |
| ICSE | IX | Chemistry | 2027 | Recorded as official-verified earlier | 6 | 6 | Chapters complete; primary source not re-read (BLOCKED) |
| ICSE | IX | Biology | 2027 | 6 units | 11 | 11 | Chapters complete; primary source not re-read (BLOCKED) |
| ICSE | IX | Geography | 2027 | Recorded as official-verified earlier | 11 | 11 | Chapters complete; primary source not re-read (BLOCKED) |
| ICSE | IX | Hindi | 2027 | Language skills only | 6 | 6 | Partial; prescribed texts not covered; baseline pending |
| ICSE | IX | Computer Applications | 2027 | None recorded | 0 | 0 | NOT_STARTED; baseline pending |
| ICSE | X | English | 2027 | None recorded | 0 | 0 | NOT_STARTED; baseline pending |
| ICSE | X | History & Civics | 2027 | None recorded | 0 | 0 | NOT_STARTED; baseline pending |
| ICSE | X | Mathematics | 2027 | 9 units | 18 | 18 | Chapters complete; baseline official-reported |
| ICSE | X | Physics | 2027 | 8 units | 8 | 8 | Chapters complete; baseline official-reported |
| ICSE | X | Chemistry | 2027 | Recorded unit list | 12 | 12 | Chapters complete; baseline official-reported |
| ICSE | X | Biology | 2027 | Recorded unit list | 14 | 14 | Chapters complete; baseline official-reported |
| ICSE | X | Geography | 2027 | None recorded | 0 | 0 | NOT_STARTED; baseline pending |
| ICSE | X | Hindi | 2027 | Language skills only | 5 | 5 | Partial; prescribed texts not covered; baseline pending |
| ICSE | X | Computer Applications | 2027 | None recorded | 0 | 0 | NOT_STARTED; baseline pending |
| ISC | XI | English | 2027 | Recorded as official-verified earlier | 5 | 0 | NOT_STARTED; chapters registered without files |
| ISC | XI | Mathematics | 2027 | Recorded as official-verified earlier | 18 | 17 | Almost complete; one supplementary induction chapter stays planned |
| ISC | XI | Physics | 2027 | 10 units | 10 | 0 | NOT_STARTED; registry only |
| ISC | XI | Chemistry | 2027 | 15 units | 15 | 1 | CONTENT_IN_PROGRESS; Structure of Atom published |
| ISC | XI | Biology | 2027 | 14 units | 14 | 0 | NOT_STARTED; registry only |
| ISC | XI | Geography, Hindi, Computer Science, History, Political Science, Economics, Accountancy, Business Studies, Commerce | 2027 | None recorded | 0 | 0 | NOT_STARTED; baseline pending |
| ISC | XII | English | 2027 | None recorded | 0 | 0 | NOT_STARTED; baseline pending |
| ISC | XII | Mathematics | 2027 | Recorded unit list | 7 | 7 | Chapters complete; baseline official-reported |
| ISC | XII | Physics | 2027 | 10 units | 10 | 10 | Chapters complete; baseline official-reported |
| ISC | XII | Chemistry | 2027 | 10 units | 10 | 10 | Chapters complete; baseline official-reported |
| ISC | XII | Biology, Hindi, Commerce, Economics, Accountancy, Business Studies, Computer Science, History, Political Science, Psychology, Sociology | 2027 | None recorded | 0 | 0 | NOT_STARTED; baseline pending |

## Unit lists that are recorded

- **ICSE IX Mathematics:** Pure Arithmetic; Commercial Mathematics; Algebra; Geometry; Statistics; Mensuration; Trigonometry; Coordinate Geometry.
- **ICSE IX Biology:** Basic Biology; Flowering Plants; Plant Physiology; Diversity in Animal Kingdom; Economic Importance of Bacteria and Fungi; Human Anatomy and Physiology.
- **ICSE X Mathematics:** Commercial Mathematics; Algebra; Geometry; Mensuration; Trigonometry; Statistics; Probability; Coordinate Geometry; and the internal-assessment component.
- **ICSE X Physics:** Force; Work, Power and Energy; Machines; Refraction of Light; Refraction through a Lens; Spectrum; Sound; Electricity and Electromagnetism.
- **ISC XI Physics:** Physical World and Measurement; Kinematics; Laws of Motion; Work, Energy and Power; Motion of System of Particles and Rigid Body; Gravitation; Properties of Bulk Matter; Heat and Thermodynamics; Oscillations and Waves.
- **ISC XI Chemistry:** Mole Concept; Structure of Atom; Periodic Table; Chemical Bonding; States of Matter; Thermodynamics; Equilibrium; Hydrogen; s-Block; p-Block Groups 13 and 14; Transition Elements; Organic Fundamentals; Hydrocarbons; Alcohols, Phenols and Ethers; Aldehydes, Ketones and Carboxylic Acids.
- **ISC XI Biology:** Biological Classification; Plant Kingdom; Animal Kingdom; Morphology of Flowering Plants; Anatomy of Flowering Plants; Structural Organisation in Animals; Cell Unit of Life; Biomolecules; Cell Cycle and Cell Division; Transport in Plants; Mineral Nutrition; Photosynthesis; Respiration in Plants; Plant Growth and Development.
- **ISC XII Physics:** Electrostatics; Current Electricity; Magnetic Effects; EMI and AC; Electromagnetic Waves; Ray Optics; Wave Optics; Dual Nature; Atoms and Nuclei; Electronic Devices.
- **ISC XII Chemistry:** Solutions; Electrochemistry; Chemical Kinetics; d- and f-Block Elements; Coordination Compounds; Haloalkanes and Haloarenes; Alcohols, Phenols and Ethers; Aldehydes, Ketones and Carboxylic Acids; Organic Compounds containing Nitrogen; Biomolecules.

## Supplementary material

- The ISC XI Mathematics **Mathematical Induction** chapter is supplementary and stays planned. It is not counted as a published chapter.
- No supplementary chapter was removed or relabelled as official.

## What would close the gap

1. Read the current CISCE ICSE 2027 and ISC 2027 syllabus PDFs from a network that is not geo-blocked, and store the SHA-256 and page references.
2. Map each official topic and subtopic to a chapter section, not only to a chapter title.
3. Record the mapping in this file with the exact unit and sub-unit names.
4. Obtain an independent subject-expert review for each chapter before calling it academically approved.

Until steps 1-3 are done, this file reports chapter coverage, not verified topic coverage.
