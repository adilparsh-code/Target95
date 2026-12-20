# ISC Class XII Physics — 2027 Content QA and Publication Preparation

**Date:** 15 December 2026  
**Repository:** `adilparsh-code/Target95`  
**Scope:** ISC Class XII Physics only  
**Official source:** [CISCE ISC Regulations and Syllabuses 2027 — Physics (Subject Code 861)](https://cisce.org/wp-content/uploads/2026/02/ISC-2027-Physics.pdf)

## 1. Board structure

The CISCE 2027 Physics assessment has a 70-mark, 3-hour theory paper and a separate 30-mark practical/project/file component (15 + 10 + 5). The nine official theory units and their published weightage are:

| Official unit | Weightage |
|---|---:|
| Electrostatics + Current Electricity | 14 |
| Magnetic Effects of Current and Magnetism + Electromagnetic Induction and Alternating Currents | 16 |
| Electromagnetic Waves | 2 |
| Optics | 18 |
| Dual Nature of Radiation and Matter | 7 |
| Atoms and Nuclei | 6 |
| Electronic Devices | 7 |
| **Total theory** | **70** |

Target95 presents Optics as two learner-facing chapters (Ray Optics and Wave Optics), so the nine official units are organised into ten student-facing chapters.

## 2. Chapter inventory

| Target95 chapter | Official unit | Practice questions |
|---|---|---:|
| Electrostatics | Electrostatics | 22 |
| Current Electricity | Current Electricity | 22 |
| Magnetic Effects of Current and Magnetism | Magnetic Effects of Current and Magnetism | 22 |
| Electromagnetic Induction and Alternating Currents | Electromagnetic Induction and Alternating Currents | 22 |
| Electromagnetic Waves | Electromagnetic Waves | 22 |
| Ray Optics | Optics | 22 |
| Wave Optics | Optics | 22 |
| Dual Nature of Radiation and Matter | Dual Nature of Radiation and Matter | 22 |
| Atoms and Nuclei | Atoms and Nuclei | 22 |
| Electronic Devices | Electronic Devices | 22 |
| **Total** | **9 official units / 10 learner-facing chapters** | **220** |

## 3. Content audit and revisions

- **Electrostatics:** continuous charge distributions, dipole field/potential, capacitor combinations and dielectric conditions added; Coulomb-force and Gauss-law numerical answer values corrected.
- **Current Electricity:** conductivity/resistivity relation, temperature behaviour, cell combinations, Wheatstone/metre bridge and potentiometer sensitivity/applications expanded.
- **Magnetic Effects:** circular-coil field on axis, Ampere-law applications, parallel-wire force, bar-magnet dipole field, orbital magnetic moment and magnetic-material properties expanded.
- **EMI and AC:** phase relations, impedance, resonance, power factor, wattless current, choke coil, Q-factor/bandwidth and transformer-loss reduction clarified.
- **Electromagnetic Waves:** displacement-current idea, transverse properties, spectrum order, sources, detectors and uses prioritised.
- **Ray Optics:** prism i–δ graph, microscope/telescope magnifying power, refracting and reflecting telescope types, resolving power and a combined lens–mirror treatment added.
- **Wave Optics:** coherent sources, YDSE bright/dark conditions, intensity distribution and single-slit minima/central maximum retained as the syllabus focus.
- **Dual Nature:** stopping-potential-versus-frequency graph (slope h/e and threshold-frequency intercept) added; Davisson–Germer treatment kept qualitative.
- **Atoms and Nuclei:** isotopes/isobars/isotones, nuclear radius/density, closest approach, binding-energy curve, Q-value and qualitative reactor components covered.
- **Electronic Devices:** intrinsic/extrinsic semiconductors, p–n junction I–V characteristics, half/full-wave rectification, LED, photodiode, solar cell and Zener regulation covered.

## 4. Scope control

The reviewed student-facing scope does not teach the following as Class XII 2027 syllabus topics: radioactive-decay law/half-life, diffraction grating, Brewster/polarisation treatments, transistor configurations, logic gates or a four-diode bridge rectifier. The chapter source notes link to the primary CISCE PDF; the material and question bank are original Target95 content and are not represented as past-paper questions.

## 5. Automated content checks performed

- 10 chapter JSON files present and parseable.
- 22 questions per chapter; 220 questions total.
- 220 unique question IDs across the subject.
- All questions have an ID, prompt, answer and explanation.
- MCQ options/correct-answer mappings passed the targeted check.
- All question origins are marked `practice`.
- No duplicate question IDs or normalised duplicate prompts were found across the ten chapters.
- Question marks are positive integers; no placeholder/TODO answers were found.
- Each chapter contains lesson material, learning outcomes, figures and board-focus material.

## 6. Release gates and limitations

- The ten Class XII Physics chapters are marked `published` in the feature-branch subject registry.
- Migration validator expected totals were updated to 203 published chapters and 3,263 questions, preserving the existing Mathematics, Chemistry and Class X Physics counts.
- GitHub Actions full validation, schema/data checks, production build and tests must pass on the final PR head before merge.
- Latest-head Codex review and Preview student-facing browser QA must be completed before the release recommendation.
- Real 390×844 mobile viewport testing and independent qualified Physics-teacher academic sign-off remain separate gates; neither is claimed by this internal content audit.
- This branch/Preview publication status does not itself publish the chapters to Production. No Production deployment is performed by this task.


## 7. Academic review corrections applied on the follow-up head

- Corrected the Ray Optics fish-to-bird refraction explanation: air-to-water bends towards the normal, and the apparent bird is farther above the interface.
- Added the hydrogen Bohr orbital speed, kinetic energy and potential energy expressions, with a worked n = 2 example.
- Added pair production and mutual annihilation, including the electron-positron threshold and two-photon rest-annihilation example.
- Added the prescribed A = 240 fission binding-energy estimate (Q = 216 MeV, approximately 200 MeV) and explicit charge/nucleon conservation.
- Added isotope, isobar and isotone nuclide examples.
- Corrected helical-orbit radius to use |q| and clarified the dielectric field-ratio condition in the Electrostatics MCQ.
- Added the CISCE wavelength-unit reminder (nm, not Å) to the hydrogen-spectrum lesson and exam guidance.

These are internal content corrections only. They do not constitute independent qualified-teacher sign-off, real 390×844 mobile QA, or Production approval.
- Updated Dual Nature lesson text, figures, key points and affected answers to express de Broglie wavelengths in nm (including electron/proton numerical results), consistent with the CISCE unit instruction.
- Follow-up full question-bank read-through also corrected the EM spectrum's increasing-wavelength order (X-rays, ultraviolet, visible, microwaves), refined the microwave-heating explanation, clarified the EMI capacitive-reactance prompt, and replaced unrelated `commonMistake` guidance in the metre-bridge, EM-wave, Atoms and Nuclei, and Electronic Devices questions.
- Completed a full read-through of all 220 prompts, answer keys, explanations and student-facing common-mistake notes. Corrected the general electric-field/potential relation to E = −∇V (with the radial special case stated separately).


## 8. Latest release-gate status

**Status checked:** 20 December 2026  
**PR:** [#150](https://github.com/adilparsh-code/Target95/pull/150)  
**Verified PR head:** `45b5f0b0be260e60d9e0986dd25d6e6f557af76e`

- **GitHub Actions:** Target95 Validation run **#1428** (run ID `50007558036`) completed with conclusion `success` on the exact verified PR head `45b5f0b0be260e60d9e0986dd25d6e6f557af76e`. This supersedes the stale reference to run #1396.
- **Vercel:** the commit status for the same head reports **success** and links to the Vercel deployment record [7KxVW7dG5nMkgDiBxnXihRVA23oZ](https://vercel.com/my-self18/target95/7KxVW7dG5nMkgDiBxnXihRVA23oZ). The earlier `build-rate-limit` failure is no longer the current-head status. A successful status is recorded; this audit does not infer Production publication from it.
- **Desktop browser QA:** the latest Preview was inspected at desktop widths; the overview and all ten chapter routes, plus core question interactions, passed that inspection. This is not a mobile test.
- **Mobile QA:** the exact 390 × 844 CSS-pixel viewport remains untested and is an open release gate.
- **Independent review:** a fresh Codex review anchored to this exact head remains pending because the previous review attempt was blocked by the connector usage limit. The earlier review is not treated as a review of this head.
- **Academic sign-off:** internal AI teacher-style review and corrections are documented in this audit, but no independent qualified external ISC Physics teacher's chapter-wise approval has been received. This remains an open release gate.
- **Publication:** PR #150 remains open and unmerged. No Production deployment is claimed or authorised by this audit.

### Release decision

**Content audit: internally reviewed; automated validation: passed on the verified head; release approval: NOT YET GRANTED.**

Do not merge or publish to Production until exact-head independent review, 390 × 844 mobile QA, and qualified external Physics-teacher sign-off are completed and recorded. Re-check CI and Vercel status again if the PR head changes.
