## ISC XI Chemistry — content continuation

Baseline branch: `feat/boardprep-icse-isc-completion`

Registry currently lists 15 chapters: 4 published and 11 planned. The four published files are retained unchanged. The next work is to create the remaining eleven missing lessons using the exact existing chapter JSON schema, original explanations/examples and practice questions. Keep `reviewStatus: "draft"` until a chemistry subject teacher verifies the material. Do not copy textbook passages, guidebook material or specimen-paper questions.

### Current grouped syllabus inventory
**Physical Chemistry**
- Mole Concept and Stoichiometry — published (`chapters/mole-concept-stoichiometry.json`)
- Structure of Atom — published (`chapters/structure-of-atom.json`)
- Periodic Table and Periodicity — published (`chapters/periodic-table-and-periodicity.json`)
- Chemical Bonding — published (`chapters/chemical-bonding.json`)
- States of Matter — planned (file missing)
- Chemical Thermodynamics — planned (file missing)
- Chemical Equilibrium — planned (file missing)

**Inorganic Chemistry**
- Hydrogen — planned (file missing)
- s-Block Elements — planned (file missing)
- p-Block Elements: Group 13 & 14 — planned (file missing)
- Transition Elements — planned (file missing)

**Organic Chemistry**
- Organic Chemistry: Fundamental Concepts — planned (file missing)
- Hydrocarbons — planned (file missing)
- Alcohols, Phenols and Ethers — planned (file missing)
- Aldehydes, Ketones and Carboxylic Acids — planned (file missing)

### Quality gates
- Validate registry IDs, slugs, paths, schema and question IDs.
- Verify chemistry equations, units, numerical answers and explanations.
- Use the official CISCE syllabus as the syllabus authority; publisher material is supplementary, not a substitute.
- Do not mark lessons published before academic review.
- Run BoardPrep data validation, migration validation, tests and build after adding chapters.
