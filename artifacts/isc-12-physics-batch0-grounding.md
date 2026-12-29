# ISC Class XII Physics — Priority 1 syllabus grounding

## Scope decision
This file is the Batch 0 grounding record for ISC XII Physics, the first Priority 1
subject chosen from the existing empty subject scaffold:

- Registry: `src/app/data/boardprep/content/isc/class-12/physics/subject.json`
- Current state: `sections: []`, `syllabusBaselines[0].status: "pending"`, no chapter files.

Priority 1 is ISC XII first; Priority 2 is ICSE X second. Within ISC XII, Physics is
started first because its registry scaffold exists and is completely empty.

## Verified official information

### Examination identity
- Board: CISCE — Council for the Indian School Certificate Examinations
- Examination: ISC — Indian School Certificate, Class XII
- Subject: Physics
- Subject code: 861
- Examination year: 2027
- Academic session: 2026-27

Source for subject identity/structure language: CISCE `Regulations and Syllabus ISC – 2027`
page lists `ISC-2027-Physics.pdf` under Physics.
URL: https://cisce.org/regulations-and-syllabus-isc-2027
Document title on that page: `Physics` with download link `https://cisce.org/wp-content/uploads/2026/02/ISC-2027-Physics.pdf`

### Examination date — timetable
- The CISCE timetable for ICSE 2027 and ISC 2027 was announced on 10 November 2026.
- ISC 2027 examinations run from 9 February 2027 to 8 April 2027.
- Physics — Paper 1 (Theory) is scheduled for Monday, 8 March 2027.
- Candidates receive 15 minutes of reading time before writing each examination.

Sources:
- The Hindu, "CISCE announces ICSE and ISC 2027 examination timetable", published/updated 10 November 2026.
  URL: https://www.thehindu.com/education/cisce-announces-icse-and-isc-2027-examination-timetable/article71685678.ece
- The Times of India, "ISC 2027 timetable OUT: CISCE Class 12 exams from February 9", published 10 November 2026.
  URL: https://timesofindia.indiatimes.com/education/news/cisce-isc-2027-date-sheet-out-class-12-exams-from-february-9-download-full-examination-schedule-here/articleshow/135706932.cms
- The News Mill, "CISCE sets ICSE 2027 exams from February 15, ISC from February 9", 10 November 2026.
  URL: https://thenewsmill.com/2026/11/cisce-schedules-icse-2027-exams-from-february-15-isc-from-february-9/

Caveat: The timetable is not verified here against the CISCE PDF directly. The date above is taken
from news reporting of the official timetable announcement. It is treated as official-reporting source,
not as an independently downloaded CISCE file.

## ISC 2027 Physics structure — from official syllabus language reproduced in syllabus mirrors

These points are drawn from syllabus pages that reproduce the official CISCE document
`ISC Examination Year 2027 — Physics (861)`.

### Papers
- Paper I: Theory — 3 hours, 70 marks.
- Paper II: Practical — 3 hours, 15 marks.
- Project Work — 10 marks.
- Practical File — 5 marks.
- Total: 100 marks.

Caveat: The official PDF could not be retrieved in this environment (HTTP 403). The paper/marks
breakdown above is reproduced from syllabus mirrors that cite the CISCE 2027 Physics syllabus.
It is therefore UNVERIFIED against the primary CISCE PDF here, though it is consistent with the
document title and code recorded above.

### Theory paper — unit weightage as reproduced
The reproduced unit weightage for the 70-mark theory paper is:

- 1. Electrostatics — 14 marks
- 2. Current Electricity — included in the overall 70-mark structure
- 3. Magnetic Effects of Current and Magnetism — 16 marks
- 4. Electromagnetic Induction and Alternating Currents — included in the overall 70-mark structure
- 5. Electromagnetic Waves — 2 marks
- 6. Optics — 18 marks
- 7. Dual Nature of Radiation and Matter — 7 marks
- 8. Atoms and Nuclei — 6 marks
- 9. Electronic Devices — 7 marks
- Total — 70 marks

Some syllabus pages group marks differently (for example showing Optics as 20 and Dual Nature as 13,
or grouping Electrostatics and Current Electricity together as 14). Where sources disagree on the exact
split inside a combined unit, the individual-source figure is recorded as UNVERIFIED against the CISCE PDF.

### Theory unit sequence as reproduced
1. Electrostatics
2. Current Electricity
3. Magnetic Effects of Current and Magnetism
4. Electromagnetic Induction and Alternating Currents
5. Electromagnetic Waves
6. Optics
7. Dual Nature of Radiation and Matter
8. Atoms and Nuclei
9. Electronic Devices

### Sub-topic coverage as reproduced
- Electrostatics: electric charges and fields; Coulomb's law; electric dipole and dipole moment;
  Gauss's theorem and applications; electric potential; potential energy; capacitance and capacitors;
  dielectric constant; combination of capacitors in series and parallel; Van de Graaff generator.
- Current Electricity: mechanism of flow of current in conductors; mobility; drift velocity;
  Ohm's law and its proof; resistance and resistivity; V-I characteristics; electrical energy and power;
  cells, EMF and internal resistance; Kirchhoff's laws; potentiometer.
- Magnetic Effects of Current and Magnetism: moving charges and magnetism; Oersted's experiment;
  Biot-Savart law; Ampere's circuital law; force on a current-carrying conductor;
  moving coil galvanometer; magnetism and matter.
- Electromagnetic Induction and Alternating Currents: electromagnetic induction; AC generator;
  transformer; AC circuits.
- Electromagnetic Waves: electromagnetic spectrum; basic characteristics.
- Optics: reflection; refraction; total internal reflection; lenses; prism; dispersion;
  optical instruments; wave optics including interference, diffraction and polarisation.
- Dual Nature of Radiation and Matter: photoelectric effect; matter waves.
- Atoms and Nuclei: atomic models; radioactivity; nucleus; mass-energy relation; nuclear fission and fusion.
- Electronic Devices: semiconductors; diode; transistor; logic gates.

Caveat: These sub-topic lists are reproduced from syllabus mirrors and are UNVERIFIED against the
downloaded CISCE PDF.

## Notes and restrictions from the mission
- Official documents are the authority; news articles and search snippets are not sufficient when the
  official document is available.
- The official PDF could not be downloaded here, so anything not independently confirmed is marked
  UNVERIFIED rather than asserted.
- Do not invent chapter names, chapter counts, marks, durations, practical requirements or paper codes.
- Do not confuse syllabus coverage with repository content.
- Do not confuse official syllabus information with independently authored Target95 content.
- Do not confuse schema validation with academic approval.

## Effect on the subject registry
The existing `syllabusBaselines[0]` entry should be moved out of `"pending"` and anchored to:
- examYear: 2027
- subject code: 861
- papers and marks: as above with the UNVERIFIED caveat
- exam date: Physics Paper 1 (Theory) on 8 March 2027, with the official-reporting caveat
- source: CISCE `Regulations and Syllabus ISC – 2027`, document `ISC-2027-Physics.pdf`

This is a registry update only. It does not create chapter files. Chapter authoring starts from the
unit sequence above, with a syllabus mapping for each chapter, and each chapter is independently
validated before it is treated as complete.

## Next action
Author ISC XII Physics chapter files against the unit sequence above, beginning with
Electrostatics, with syllabus-section mapping and original content and questions, then validate
with `scripts/validate-boardprep-migration.mjs` and the shared schema in
`src/lib/boardprepContentSchema.mjs`.
