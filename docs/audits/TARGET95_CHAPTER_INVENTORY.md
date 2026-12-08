# Target95 — ISC / ICSE chapter inventory

Read model: the verified BoardPrep content tree (`src/app/data/boardprep/content`), which is the
single source of truth for board → class → subject → chapter metadata, plus the Java study
registry exposed by `getStudyChapters()`. Every row below is read from a registry entry; nothing
is inferred. `published` means the registry marks the chapter `published` — the read model
(`getPublishedChapters`) filters planned chapters out of the UI.

## Status vocabulary

| Status | Meaning |
| --- | --- |
| Published | `status: "published"`; chapter file present and its question bank is reachable. |
| Planned | `status: "planned"`; registered for the syllabus but deliberately not rendered. |
| Planned, unauthored | Planned chapter with no `file` field: the syllabus slot exists, the content does not. |
| Missing | A published chapter whose file is absent, or a declared file that cannot be resolved. |
| Pending syllabus | The subject declares no chapters because no official syllabus structure is verified. |

## Headline counts

- Boards in scope: 2 (ICSE, ISC). CBSE also exists in the tree and is out of scope here.
- Subjects with a registry: 47
- Chapters declared: 223 — 94 published, 129 planned (74 of the planned are unauthored syllabus slots)
- Questions inside published chapters: 1380
- Published chapters with a missing file: 0
- Subjects declaring zero chapters (pending syllabus): 27
- Java study-registry chapters (ICSE Computer Applications, served by the study route): 32

## Subject-level inventory

### ICSE (CISCE) — Class IX

| Subject | Declared | Published | Planned | Syllabus baseline |
| --- | --- | --- | --- | --- |
| English | 19 | 15 | 4 | repository-baseline (2027), pending (2028) |
| History & Civics | 14 | 14 | 0 | official-verified (2027) |
| Mathematics | 14 | 14 | 0 | official-verified (2027) |
| Physics | 9 | 9 | 0 | official-verified (2027) |
| Chemistry | 6 | 6 | 0 | official-verified (2027) |
| Biology | 11 | 0 | 11 | official-verified (2027) |
| Geography | 11 | 11 | 0 | official-verified (2027) |
| Hindi | 6 | 6 | 0 | pending (2027) |
| Computer Applications | 0 | 0 | 0 | pending (2027) |

### ICSE (CISCE) — Class X

| Subject | Declared | Published | Planned | Syllabus baseline |
| --- | --- | --- | --- | --- |
| English | 0 | 0 | 0 | pending (2027) |
| History & Civics | 0 | 0 | 0 | pending (2027) |
| Mathematics | 18 | 0 | 18 | official-reported (2027) |
| Physics | 8 | 0 | 8 | official-reported (2027) |
| Chemistry | 12 | 0 | 12 | official-reported (2027) |
| Biology | 14 | 14 | 0 | official-reported (2027) |
| Geography | 0 | 0 | 0 | pending (2027) |
| Hindi | 5 | 5 | 0 | pending (2027) |
| Computer Applications | 0 | 0 | 0 | pending (2027) |

### ISC (CISCE) — Class XI

| Subject | Declared | Published | Planned | Syllabus baseline |
| --- | --- | --- | --- | --- |
| English | 5 | 0 | 5 | official-verified (2027) |
| Mathematics | 15 | 0 | 15 | official-verified (2027) |
| Physics | 10 | 0 | 10 | official-verified (2027) |
| Chemistry | 15 | 0 | 15 | official-verified (2027) |
| Biology | 14 | 0 | 14 | official-verified (2027) |
| Geography | 0 | 0 | 0 | pending (2027) |
| Hindi | 0 | 0 | 0 | pending (2027) |
| Computer Science | 0 | 0 | 0 | pending (2027) |
| History | 0 | 0 | 0 | pending (2027) |
| Political Science | 0 | 0 | 0 | pending (2027) |
| Economics | 0 | 0 | 0 | pending (2027) |
| Accountancy | 0 | 0 | 0 | pending (2027) |
| Business Studies | 0 | 0 | 0 | pending (2027) |
| Commerce | 0 | 0 | 0 | pending (2027) |

### ISC (CISCE) — Class XII

| Subject | Declared | Published | Planned | Syllabus baseline |
| --- | --- | --- | --- | --- |
| English | 0 | 0 | 0 | pending (2027) |
| Mathematics | 7 | 0 | 7 | official-reported (2027) |
| Physics | 10 | 0 | 10 | official-reported (2027) |
| Chemistry | 0 | 0 | 0 | pending (2027) |
| Biology | 0 | 0 | 0 | pending (2027) |
| Hindi | 0 | 0 | 0 | pending (2027) |
| Commerce | 0 | 0 | 0 | pending (2027) |
| Economics | 0 | 0 | 0 | pending (2027) |
| Accountancy | 0 | 0 | 0 | pending (2027) |
| Business Studies | 0 | 0 | 0 | pending (2027) |
| Computer Science | 0 | 0 | 0 | pending (2027) |
| History | 0 | 0 | 0 | pending (2027) |
| Political Science | 0 | 0 | 0 | pending (2027) |
| Psychology | 0 | 0 | 0 | pending (2027) |
| Sociology | 0 | 0 | 0 | pending (2027) |

## Chapter-level inventory

### ICSE (CISCE)

#### Class IX

**English**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Active and Passive Voice | `active-and-passive-voice` | published | 12 | present |
| Comprehension Skills | `comprehension-skills` | published | 12 | present |
| Direct and Indirect Speech | `direct-and-indirect-speech` | published | 12 | present |
| Essay Writing | `essay-writing` | published | 11 | present |
| Letter Writing | `letter-writing` | published | 10 | present |
| Prepositions | `prepositions` | published | 12 | present |
| Subject-Verb Agreement | `subject-verb-agreement` | published | 12 | present |
| Tenses | `tenses` | published | 12 | present |
| A Considerable Speck | `a-considerable-speck` | published | 10 | present |
| Haunted Houses | `haunted-houses` | published | 10 | present |
| Julius Caesar (Acts I and II) | `julius-caesar-acts-1-2` | published | 20 | present |
| The Elevator | `the-elevator` | planned | — | not authored |
| The Girl Who Can | `the-girl-who-can` | planned | — | not authored |
| The Glove and the Lions | `the-glove-and-the-lions` | published | 10 | present |
| The Last Lesson | `the-last-lesson` | published | 10 | present |
| The Pedestrian | `the-pedestrian` | published | 10 | present |
| The Power of Music | `the-power-of-music` | planned | — | not authored |
| When Great Trees Fall | `when-great-trees-fall` | published | 10 | present |
| With the Photographer | `with-the-photographer` | planned | — | not authored |

**History & Civics**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Elections | `elections` | published | 11 | present |
| Our Constitution | `our-constitution` | published | 13 | present |
| The State Legislatures | `the-state-legislatures` | published | 12 | present |
| Jainism and Buddhism | `jainism-and-buddhism` | published | 12 | present |
| Medieval India - Composite Culture | `medieval-india-composite-culture` | published | 12 | present |
| Medieval India - The Cholas | `medieval-india-the-cholas` | published | 12 | present |
| Medieval India - The Delhi Sultanate | `medieval-india-the-delhi-sultanate` | published | 12 | present |
| Medieval India - The Mughal Empire | `medieval-india-the-mughal-empire` | published | 12 | present |
| The Age of the Guptas | `the-age-of-the-guptas` | published | 12 | present |
| The Harappan Civilisation | `the-harappan-civilisation` | published | 12 | present |
| The Mauryan Empire | `the-mauryan-empire` | published | 12 | present |
| The Modern Age in Europe | `the-modern-age-in-europe` | published | 12 | present |
| The Sangam Age | `the-sangam-age` | published | 12 | present |
| The Vedic Period | `the-vedic-period` | published | 12 | present |

**Mathematics**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Circle | `circle` | published | 24 | present |
| Compound Interest | `compound-interest` | published | 28 | present |
| Coordinate Geometry | `coordinate-geometry` | published | 26 | present |
| Expansions | `expansions` | published | 30 | present |
| Factorisation | `factorisation` | published | 30 | present |
| Indices / Exponents | `indices` | published | 28 | present |
| Logarithms | `logarithms` | published | 26 | present |
| Mensuration | `mensuration` | published | 26 | present |
| Rational and Irrational Numbers | `rational-and-irrational-numbers` | published | 28 | present |
| Rectilinear Figures | `rectilinear-figures` | published | 24 | present |
| Simultaneous Linear Equations | `simultaneous-linear-equations` | published | 26 | present |
| Statistics | `statistics` | published | 24 | present |
| Triangles | `triangles` | published | 26 | present |
| Trigonometry | `trigonometry` | published | 26 | present |

**Physics**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Current Electricity | `current-electricity` | published | 26 | present |
| Fluids | `fluids` | published | 26 | present |
| Heat and Energy | `heat-and-energy` | published | 26 | present |
| Laws of Motion | `laws-of-motion` | published | 26 | present |
| Magnetism | `magnetism` | published | 26 | present |
| Measurements and Experimentation | `measurements-and-experimentation` | published | 26 | present |
| Motion in One Dimension | `motion-in-one-dimension` | published | 26 | present |
| Propagation of Sound Waves | `propagation-of-sound-waves` | published | 26 | present |
| Reflection of Light | `reflection-of-light` | published | 26 | present |

**Chemistry**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Atomic Structure and Chemical Bonding | `atomic-structure-and-chemical-bonding` | published | 14 | present |
| Chemical Changes and Reactions | `chemical-changes-and-reactions` | published | 14 | present |
| Study of the First Element - Hydrogen | `study-of-the-first-element-hydrogen` | published | 13 | present |
| The Language of Chemistry | `the-language-of-chemistry` | published | 16 | present |
| The Periodic Table | `the-periodic-table` | published | 13 | present |
| Water | `water` | published | 14 | present |

**Biology**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Absorption by Roots | `absorption-by-roots` | planned | — | not authored |
| Diversity in Animal Kingdom | `diversity-in-animal-kingdom` | planned | — | not authored |
| Economic Importance of Bacteria and Fungi | `economic-importance-of-bacteria-and-fungi` | planned | — | not authored |
| Nutrition | `nutrition` | planned | — | not authored |
| Pollination and Fertilisation | `pollination-and-fertilisation` | planned | — | not authored |
| Respiration in Plants | `respiration-in-plants` | planned | — | not authored |
| Seeds and Germination | `seeds-and-germination` | planned | — | not authored |
| The Cell: A Unit of Life | `the-cell` | planned | — | not authored |
| The Flower | `flower` | planned | — | not authored |
| Tissues | `tissues` | planned | — | not authored |
| Transpiration | `transpiration` | planned | — | not authored |

**Geography**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Atmosphere | `atmosphere` | published | 12 | present |
| Earth as a Planet | `earth-as-a-planet` | published | 11 | present |
| Earthquakes and Volcanoes | `earthquakes-and-volcanoes` | published | 14 | present |
| Hydrosphere: Oceans | `hydrosphere-oceans` | published | 11 | present |
| Interior of the Earth and Rocks | `interior-of-the-earth-and-rocks` | published | 11 | present |
| Latitudes and Longitudes: The Geographic Grid | `geographic-grid` | published | 11 | present |
| Map Reading | `map-reading` | published | 13 | present |
| Maps and Their Uses | `maps-and-their-uses` | published | 11 | present |
| Natural Regions of the World | `natural-regions-of-the-world` | published | 13 | present |
| Pollution | `pollution` | published | 13 | present |
| Weathering and Denudation | `weathering-and-denudation` | published | 11 | present |

**Hindi**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| अपठित गद्यांश | `apathit-gadyansh` | published | 6 | present |
| पत्र-लेखन | `patra-lekhan` | published | 7 | present |
| पर्यायवाची और विलोम शब्द | `paryayvachi-vilom` | published | 8 | present |
| मुहावरे | `muhavare` | published | 8 | present |
| रचना-लेखन (अनुच्छेद और निबंध) | `rachna-lekhan` | published | 5 | present |
| वाक्य-संश्लेषण और शब्द-प्रयोग | `vakya-sanshleshan` | published | 6 | present |

#### Class X

**Mathematics**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Arithmetic Progression | `arithmetic-progression` | planned | 22 | present |
| Banking | `banking` | planned | 22 | present |
| Circles | `circles` | planned | 22 | present |
| Constructions | `constructions` | planned | 22 | present |
| Coordinate Geometry: Reflection | `coordinate-geometry-reflection` | planned | 22 | present |
| Factorisation of Polynomials | `factorisation-and-remainder-theorem` | planned | 22 | present |
| GST (Goods and Services Tax) | `gst` | planned | 22 | present |
| Linear Inequations | `linear-inequations` | planned | 22 | present |
| Loci | `loci` | planned | 22 | present |
| Matrices | `matrices` | planned | 22 | present |
| Mensuration: Cylinder, Cone and Sphere | `mensuration-solids` | planned | 22 | present |
| Probability | `probability` | planned | 22 | present |
| Quadratic Equations | `quadratic-equations` | planned | 22 | present |
| Ratio and Proportion | `ratio-and-proportion` | planned | 22 | present |
| Shares and Dividends | `shares-and-dividends` | planned | 22 | present |
| Similarity | `similarity` | planned | 22 | present |
| Statistics | `statistics` | planned | 22 | present |
| Trigonometry: Identities and Heights & Distances | `trigonometry` | planned | 22 | present |

**Physics**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Electricity and Electromagnetism | `electricity-and-electromagnetism` | planned | 22 | present |
| Force | `force` | planned | 22 | present |
| Machines | `machines` | planned | 22 | present |
| Refraction of Light | `refraction-of-light` | planned | 22 | present |
| Refraction through a Lens | `refraction-through-a-lens` | planned | 22 | present |
| Sound | `sound` | planned | 22 | present |
| Spectrum | `spectrum` | planned | 22 | present |
| Work, Energy and Power | `work-power-energy` | planned | 22 | present |

**Chemistry**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Analytical Chemistry: Use of Ammonium Hydroxide and Sodium Hydroxide | `analytical-chemistry` | planned | 22 | present |
| Chemical Bonding | `chemical-bonding` | planned | 22 | present |
| Electrolysis | `electrolysis` | planned | 22 | present |
| Metallurgy | `metallurgy` | planned | 22 | present |
| Mole Concept and Stoichiometry | `mole-concept-and-stoichiometry` | planned | 22 | present |
| Organic Chemistry | `organic-chemistry` | planned | 22 | present |
| Periodic Properties and Variations of Properties – Physical and Chemical | `periodic-properties` | planned | 22 | present |
| Study of Acids, Bases and Salts | `acids-bases-and-salts` | planned | 22 | present |
| Study of Compounds: Ammonia | `ammonia` | planned | 22 | present |
| Study of Compounds: Hydrogen Chloride | `hydrogen-chloride` | planned | 22 | present |
| Study of Compounds: Nitric Acid | `nitric-acid` | planned | 22 | present |
| Study of Compounds: Sulphuric Acid | `sulphuric-acid` | planned | 22 | present |

**Biology**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Absorption by Roots | `absorption-by-roots` | published | 10 | present |
| Cell Cycle and Cell Division | `cell-cycle-and-cell-division` | published | 12 | present |
| Chemical Coordination in Plants | `chemical-coordination-in-plants` | published | 10 | present |
| Circulatory System | `circulatory-system` | published | 11 | present |
| Endocrine System | `endocrine-system` | published | 9 | present |
| Excretory System | `excretory-system` | published | 10 | present |
| Genetics: Mendel's Laws and Sex-Linked Inheritance | `genetics` | published | 12 | present |
| Nervous System | `nervous-system` | published | 10 | present |
| Photosynthesis | `photosynthesis` | published | 11 | present |
| Pollution and Waste Management | `pollution-and-waste` | published | 10 | present |
| Population | `population` | published | 10 | present |
| Reproductive System | `reproductive-system` | published | 10 | present |
| Sense Organs | `sense-organs` | published | 10 | present |
| Transpiration | `transpiration` | published | 10 | present |

**Hindi**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| अपठित गद्यांश | `apathit-gadyansh` | published | 6 | present |
| पत्र-लेखन | `patra-lekhan` | published | 7 | present |
| मुहावरे (अभ्यास सेट 2) | `muhavare-shabd-prayog` | published | 8 | present |
| रचना-लेखन (अनुच्छेद और निबंध) | `rachna-lekhan` | published | 5 | present |
| वाक्य-संश्लेषण और शब्द-प्रयोग | `vakya-sanshleshan` | published | 7 | present |

### ISC (CISCE)

#### Class XI

**English**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Composition | `composition` | planned | — | not authored |
| Comprehension | `comprehension` | planned | — | not authored |
| Directed Writing | `directed-writing` | planned | — | not authored |
| Grammar and Usage | `grammar-and-usage` | planned | — | not authored |
| Literary Devices and Close Reading | `literary-devices` | planned | — | not authored |

**Mathematics**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Binomial Theorem | `binomial-theorem` | planned | — | not authored |
| Circles | `circles` | planned | — | not authored |
| Complex Numbers | `complex-numbers` | planned | — | not authored |
| Derivatives | `derivatives` | planned | — | not authored |
| Limits | `limits` | planned | — | not authored |
| Linear and Quadratic Inequalities | `linear-and-quadratic-inequalities` | planned | — | not authored |
| Permutations and Combinations | `permutations-and-combinations` | planned | — | not authored |
| Probability | `probability` | planned | — | not authored |
| Quadratic Equations | `quadratic-equations` | planned | — | not authored |
| Relations and Functions | `relations-and-functions` | planned | — | not authored |
| Sequences and Series | `sequences-and-series` | planned | — | not authored |
| Sets | `sets` | planned | — | not authored |
| Statistics | `statistics` | planned | — | not authored |
| Straight Line | `straight-line` | planned | — | not authored |
| Trigonometric Functions | `trigonometric-functions` | planned | — | not authored |

**Physics**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Gravitation | `gravitation` | planned | — | not authored |
| Heat and Thermodynamics | `heat-and-thermodynamics` | planned | — | not authored |
| Kinematics | `kinematics` | planned | — | not authored |
| Laws of Motion | `laws-of-motion` | planned | — | not authored |
| Oscillations | `oscillations` | planned | — | not authored |
| Physical World and Measurement | `physical-world-and-measurement` | planned | — | not authored |
| Properties of Bulk Matter | `properties-of-bulk-matter` | planned | — | not authored |
| System of Particles and Rotational Motion | `system-of-particles-and-rotational-motion` | planned | — | not authored |
| Waves | `waves` | planned | — | not authored |
| Work, Energy and Power | `work-energy-and-power` | planned | — | not authored |

**Chemistry**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Alcohols, Phenols and Ethers | `alcohols-phenols-ethers` | planned | — | not authored |
| Aldehydes, Ketones and Carboxylic Acids | `aldehydes-ketones-carboxylic-acids` | planned | — | not authored |
| Chemical Bonding | `chemical-bonding` | planned | — | not authored |
| Chemical Equilibrium | `chemical-equilibrium` | planned | — | not authored |
| Chemical Thermodynamics | `chemical-thermodynamics` | planned | — | not authored |
| Hydrocarbons | `hydrocarbons` | planned | — | not authored |
| Hydrogen | `hydrogen` | planned | — | not authored |
| Mole Concept and Stoichiometry | `mole-concept-stoichiometry` | planned | — | not authored |
| Organic Chemistry: Fundamental Concepts | `organic-chemistry-fundamentals` | planned | — | not authored |
| p-Block Elements: Group 13 & 14 | `p-block-group-13-14` | planned | — | not authored |
| Periodic Table and Periodicity | `periodic-table-and-periodicity` | planned | — | not authored |
| s-Block Elements | `s-block-elements` | planned | — | not authored |
| States of Matter | `states-of-matter` | planned | — | not authored |
| Structure of Atom | `structure-of-atom` | planned | — | not authored |
| Transition Elements | `transition-elements` | planned | — | not authored |

**Biology**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Anatomy of Flowering Plants | `anatomy-of-flowering-plants` | planned | — | not authored |
| Animal Kingdom | `animal-kingdom` | planned | — | not authored |
| Biological Classification | `biological-classification` | planned | — | not authored |
| Biomolecules | `biomolecules` | planned | — | not authored |
| Cell Cycle and Cell Division | `cell-cycle-and-cell-division` | planned | — | not authored |
| Cell: The Unit of Life | `cell-unit-of-life` | planned | — | not authored |
| Mineral Nutrition | `mineral-nutrition` | planned | — | not authored |
| Morphology of Flowering Plants | `morphology-of-flowering-plants` | planned | — | not authored |
| Photosynthesis | `photosynthesis` | planned | — | not authored |
| Plant Growth and Development | `plant-growth-and-development` | planned | — | not authored |
| Plant Kingdom | `plant-kingdom` | planned | — | not authored |
| Respiration in Plants | `respiration-in-plants` | planned | — | not authored |
| Structural Organisation in Animals | `structural-organisation-in-animals` | planned | — | not authored |
| Transport in Plants | `transport-in-plants` | planned | — | not authored |

#### Class XII

**Mathematics**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Matrices and Determinants | `algebra-matrices-and-determinants` | planned | 22 | present |
| Calculus | `calculus` | planned | 22 | present |
| Linear Programming | `linear-programming` | planned | 22 | present |
| Probability | `probability` | planned | 22 | present |
| Relations and Functions | `relations-and-functions` | planned | 22 | present |
| Three-Dimensional Geometry | `three-dimensional-geometry` | planned | 22 | present |
| Vector Algebra | `vector-algebra` | planned | 22 | present |

**Physics**

| Chapter | Slug | Status | Questions | Content file |
| --- | --- | --- | --- | --- |
| Atoms and Nuclei | `atoms-nuclei` | planned | 22 | present |
| Current Electricity | `current-electricity` | planned | 22 | present |
| Dual Nature of Radiation and Matter | `dual-nature` | planned | 22 | present |
| Electromagnetic Induction and Alternating Currents | `emi-ac` | planned | 22 | present |
| Electromagnetic Waves | `em-waves` | planned | 22 | present |
| Electronic Devices | `electronic-devices` | planned | 22 | present |
| Electrostatics | `electrostatics` | planned | 22 | present |
| Magnetic Effects of Current and Magnetism | `magnetic-effects` | planned | 22 | present |
| Ray Optics | `ray-optics` | planned | 22 | present |
| Wave Optics | `wave-optics` | planned | 22 | present |

## Java study registry (ICSE Computer Applications)

These chapters are served by `/study/[slug]` from the Java curriculum (`getStudyChapters()`),
not from the BoardPrep tree. They are the product's core computer-science content.

| Class | Chapter | Slug | Question bank entries |
| --- | --- | --- | --- |
| ICSE X | Introduction to OOP Concepts | `introduction-to-oop-concepts` | 30 |
| ICSE X | Elementary Concept of Objects and Classes | `elementary-concept-of-objects-and-classes` | 35 |
| ICSE X | Identifiers and Literals | `identifiers-and-literals` | 40 |
| ICSE X | Operators in Java | `operators-in-java` | 45 |
| ICSE X | Basic Structure of a Class | `basic-structure-of-a-class` | 35 |
| ICSE X | Data Processing in Java | `data-processing-in-java` | 50 |
| ICSE X | Mathematical Library Methods | `mathematical-library-methods` | 40 |
| ICSE X | Nested for Loops | `nested-for-loops` | 50 |
| ICSE X | Ethical Computing | `ethical-computing` | 25 |
| ICSE X | Revision of Class IX | `revision-of-class-ix` | 80 |
| ICSE X | Library Classes | `library-classes` | 45 |
| ICSE X | Arrays | `arrays` | 75 |
| ICSE X | String Handling | `string-handling` | 65 |
| ICSE X | Class as Basis of Computation | `class-as-basis-of-computation` | 50 |
| ICSE X | Constructors | `constructors` | 40 |
| ICSE X | Custom Methods | `custom-methods` | 55 |
| ICSE X | Polymorphism | `polymorphism` | 45 |
| ICSE X | Exception Handling | `exception-handling` | 43 |
| ICSE X | Recursion | `recursion` | 43 |
| ICSE X | Searching and Sorting | `searching-sorting` | 43 |
| ICSE X | Packages and Access Modifiers | `packages-access-modifiers` | 43 |
| ICSE X | Disruptive Technologies | `disruptive-technologies` | 30 |
| ICSE X | Methods (Legacy) | `methods` | 45 |
| ICSE X | Strings (Legacy) | `strings` | 60 |
| ICSE X | Constructor (Legacy) | `constructor` | 30 |
| ICSE IX | Conditional Statements | `conditional-statements` | 55 |
| ICSE IX | Iterative Statements | `iterative-statements` | 65 |
| ICSE IX | Introduction to Java (Legacy) | `introduction` | 25 |
| ICSE IX | Variables & Data Types (Legacy) | `variables-data-types` | 40 |
| ICSE IX | Operators (Legacy) | `operators` | 35 |
| ICSE IX | If Else (Legacy) | `if-else` | 50 |
| ICSE IX | Loops (Legacy) | `loops` | 70 |

## Planned syllabus slots without authored content

Count: 74. These are registered chapter slots with no `file` field;
the syllabus position is known, the chapter JSON is not written yet.

- ICSE (CISCE) Class IX — English: With the Photographer
- ICSE (CISCE) Class IX — English: The Elevator
- ICSE (CISCE) Class IX — English: The Girl Who Can
- ICSE (CISCE) Class IX — English: The Power of Music
- ICSE (CISCE) Class IX — Biology: The Cell: A Unit of Life
- ICSE (CISCE) Class IX — Biology: Tissues
- ICSE (CISCE) Class IX — Biology: The Flower
- ICSE (CISCE) Class IX — Biology: Pollination and Fertilisation
- ICSE (CISCE) Class IX — Biology: Seeds and Germination
- ICSE (CISCE) Class IX — Biology: Respiration in Plants
- ICSE (CISCE) Class IX — Biology: Absorption by Roots
- ICSE (CISCE) Class IX — Biology: Transpiration
- ICSE (CISCE) Class IX — Biology: Diversity in Animal Kingdom
- ICSE (CISCE) Class IX — Biology: Economic Importance of Bacteria and Fungi
- ICSE (CISCE) Class IX — Biology: Nutrition
- ISC (CISCE) Class XI — English: Composition
- ISC (CISCE) Class XI — English: Directed Writing
- ISC (CISCE) Class XI — English: Grammar and Usage
- ISC (CISCE) Class XI — English: Comprehension
- ISC (CISCE) Class XI — English: Literary Devices and Close Reading
- ISC (CISCE) Class XI — Mathematics: Sets
- ISC (CISCE) Class XI — Mathematics: Relations and Functions
- ISC (CISCE) Class XI — Mathematics: Trigonometric Functions
- ISC (CISCE) Class XI — Mathematics: Complex Numbers
- ISC (CISCE) Class XI — Mathematics: Quadratic Equations
- ISC (CISCE) Class XI — Mathematics: Linear and Quadratic Inequalities
- ISC (CISCE) Class XI — Mathematics: Permutations and Combinations
- ISC (CISCE) Class XI — Mathematics: Binomial Theorem
- ISC (CISCE) Class XI — Mathematics: Sequences and Series
- ISC (CISCE) Class XI — Mathematics: Straight Line
- ISC (CISCE) Class XI — Mathematics: Circles
- ISC (CISCE) Class XI — Mathematics: Limits
- ISC (CISCE) Class XI — Mathematics: Derivatives
- ISC (CISCE) Class XI — Mathematics: Statistics
- ISC (CISCE) Class XI — Mathematics: Probability
- ISC (CISCE) Class XI — Physics: Physical World and Measurement
- ISC (CISCE) Class XI — Physics: Kinematics
- ISC (CISCE) Class XI — Physics: Laws of Motion
- ISC (CISCE) Class XI — Physics: Work, Energy and Power
- ISC (CISCE) Class XI — Physics: System of Particles and Rotational Motion
- ISC (CISCE) Class XI — Physics: Gravitation
- ISC (CISCE) Class XI — Physics: Properties of Bulk Matter
- ISC (CISCE) Class XI — Physics: Heat and Thermodynamics
- ISC (CISCE) Class XI — Physics: Oscillations
- ISC (CISCE) Class XI — Physics: Waves
- ISC (CISCE) Class XI — Chemistry: Mole Concept and Stoichiometry
- ISC (CISCE) Class XI — Chemistry: Structure of Atom
- ISC (CISCE) Class XI — Chemistry: Periodic Table and Periodicity
- ISC (CISCE) Class XI — Chemistry: Chemical Bonding
- ISC (CISCE) Class XI — Chemistry: States of Matter
- ISC (CISCE) Class XI — Chemistry: Chemical Thermodynamics
- ISC (CISCE) Class XI — Chemistry: Chemical Equilibrium
- ISC (CISCE) Class XI — Chemistry: Hydrogen
- ISC (CISCE) Class XI — Chemistry: s-Block Elements
- ISC (CISCE) Class XI — Chemistry: p-Block Elements: Group 13 & 14
- ISC (CISCE) Class XI — Chemistry: Transition Elements
- ISC (CISCE) Class XI — Chemistry: Organic Chemistry: Fundamental Concepts
- ISC (CISCE) Class XI — Chemistry: Hydrocarbons
- ISC (CISCE) Class XI — Chemistry: Alcohols, Phenols and Ethers
- ISC (CISCE) Class XI — Chemistry: Aldehydes, Ketones and Carboxylic Acids
- ISC (CISCE) Class XI — Biology: Biological Classification
- ISC (CISCE) Class XI — Biology: Plant Kingdom
- ISC (CISCE) Class XI — Biology: Animal Kingdom
- ISC (CISCE) Class XI — Biology: Morphology of Flowering Plants
- ISC (CISCE) Class XI — Biology: Anatomy of Flowering Plants
- ISC (CISCE) Class XI — Biology: Structural Organisation in Animals
- ISC (CISCE) Class XI — Biology: Cell: The Unit of Life
- ISC (CISCE) Class XI — Biology: Biomolecules
- ISC (CISCE) Class XI — Biology: Cell Cycle and Cell Division
- ISC (CISCE) Class XI — Biology: Transport in Plants
- ISC (CISCE) Class XI — Biology: Mineral Nutrition
- ISC (CISCE) Class XI — Biology: Photosynthesis
- ISC (CISCE) Class XI — Biology: Respiration in Plants
- ISC (CISCE) Class XI — Biology: Plant Growth and Development

## Pending-syllabus subjects

No official syllabus structure has been verified for these subjects, so they list zero chapters.
Their chapter lists must not be inferred or back-filled from memory.

| Subject | Syllabus baseline | Recorded note |
| --- | --- | --- |
| ICSE (CISCE) Class IX — Computer Applications | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ICSE (CISCE) Class X — English | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ICSE (CISCE) Class X — History & Civics | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ICSE (CISCE) Class X — Geography | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ICSE (CISCE) Class X — Computer Applications | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XI — Geography | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XI — Hindi | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XI — Computer Science | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XI — History | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XI — Political Science | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XI — Economics | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XI — Accountancy | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XI — Business Studies | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XI — Commerce | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — English | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Chemistry | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Biology | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Hindi | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Commerce | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Economics | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Accountancy | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Business Studies | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Computer Science | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — History | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Political Science | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Psychology | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |
| ISC (CISCE) Class XII — Sociology | pending (2027) | Syllabus structure not yet verified against an official source. No chapter titles are listed, so no unverified content is presented to students. |

## Missing / inconsistent registry entries

_None._ All declared files resolve._

