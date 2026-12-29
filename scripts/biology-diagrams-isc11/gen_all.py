import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *
import math

# ============================================================
# ISC XI Biology - Figure diagrams (2 per chapter)
# ============================================================

def f_classification_1():
    e = []
    # Five kingdom boxes
    kingdoms = ['Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia']
    colors = ['#fef3c7', '#dbeafe', '#fce7f3', '#dcfce7', '#fee2e2']
    for i, (k, c) in enumerate(zip(kingdoms, colors)):
        x = 60 + i * 180
        e.append(rect(x, 200, 160, 100, c, '#334155', 2, 12))
        e.append(t(x + 80, 255, k, size=16, anchor='middle', weight=700))
    e.append(t(480, 130, 'Five Kingdom Classification', size=22, anchor='middle', weight=700))
    e.append(t(480, 360, 'Based on cell structure, body organisation and nutrition mode', size=14, anchor='middle', fill='#475569'))
    return wrap('Five Kingdom Classification', 'The five kingdoms of life: Monera, Protista, Fungi, Plantae and Animalia.', e)

def f_classification_2():
    e = []
    e.append(t(480, 130, 'Binomial Nomenclature', size=22, anchor='middle', weight=700))
    e.append(rect(150, 180, 280, 80, '#dbeafe', '#1e40af', 2, 12))
    e.append(t(290, 228, 'Genus (capitalised)', size=16, anchor='middle', weight=700))
    e.append(rect(530, 180, 280, 80, '#dcfce7', '#15803d', 2, 12))
    e.append(t(670, 228, 'specific epithet (lowercase)', size=16, anchor='middle', weight=700))
    e.append(t(480, 320, 'Example: Homo sapiens', size=20, anchor='middle', weight=700, fill='#1e40af'))
    e.append(t(480, 370, 'Author: Carl Linnaeus (1753)', size=14, anchor='middle', fill='#475569'))
    e.append(t(480, 420, 'Rules: italicised or underlined; genus capitalised; epithet lowercase', size=13, anchor='middle', fill='#475569'))
    return wrap('Binomial Nomenclature', 'The two-word Latin naming system: Genus species, as in Homo sapiens.', e)

def f_plant_kingdom_1():
    e = []
    groups = ['Algae', 'Bryophytes', 'Pteridophytes', 'Gymnosperms', 'Angiosperms']
    for i, g in enumerate(groups):
        x = 60 + i * 180
        e.append(rect(x, 200, 160, 100, '#dcfce7', '#15803d', 2, 12))
        e.append(t(x + 80, 255, g, size=14, anchor='middle', weight=700))
    e.append(t(480, 130, 'Plant Kingdom - Evolutionary Progression', size=20, anchor='middle', weight=700))
    e.append(t(480, 360, 'Increasing complexity: from algae to flowering plants', size=14, anchor='middle', fill='#475569'))
    return wrap('Plant Kingdom Progression', 'The five major plant groups in evolutionary order.', e)

def f_plant_kingdom_2():
    e = []
    e.append(t(480, 130, 'Alternation of Generations', size=22, anchor='middle', weight=700))
    # Sporophyte
    e.append(rect(120, 180, 320, 120, '#dcfce7', '#15803d', 2, 12))
    e.append(t(280, 220, 'Sporophyte (2n)', size=16, anchor='middle', weight=700))
    e.append(t(280, 250, 'Diploid; produces spores by meiosis', size=13, anchor='middle', fill='#475569'))
    # Gametophyte
    e.append(rect(520, 180, 320, 120, '#dbeafe', '#1e40af', 2, 12))
    e.append(t(680, 220, 'Gametophyte (n)', size=16, anchor='middle', weight=700))
    e.append(t(680, 250, 'Haploid; produces gametes by mitosis', size=13, anchor='middle', fill='#475569'))
    # Arrows
    e.append(arr(440, 240, 520, 240, '#64748b', 3))
    e.append(t(480, 225, 'meiosis', size=12, anchor='middle', fill='#64748b'))
    e.append(arr(520, 280, 440, 280, '#64748b', 3))
    e.append(t(480, 295, 'fertilisation', size=12, anchor='middle', fill='#64748b'))
    return wrap('Alternation of Generations', 'The haploid-diploid life cycle of plants: sporophyte and gametophyte.', e)

def f_animal_kingdom_1():
    e = []
    phyla = ['Porifera', 'Cnidaria', 'Platyhelminthes', 'Annelida', 'Arthropoda', 'Mollusca', 'Echinodermata', 'Chordata']
    for i, p in enumerate(phyla):
        row = i // 4
        col = i % 4
        x = 60 + col * 230
        y = 180 + row * 120
        e.append(rect(x, y, 210, 80, '#fee2e2', '#b91c1c', 2, 10))
        e.append(t(x + 105, y + 45, p, size=14, anchor='middle', weight=700))
    e.append(t(480, 130, 'Major Animal Phyla', size=22, anchor='middle', weight=700))
    return wrap('Major Animal Phyla', 'The eight major phyla of the animal kingdom.', e)

def f_animal_kingdom_2():
    e = []
    e.append(t(480, 130, 'Chordate Characteristics', size=22, anchor='middle', weight=700))
    features = ['Notochord', 'Dorsal hollow nerve cord', 'Pharyngeal gill slits', 'Post-anal tail']
    for i, feat in enumerate(features):
        y = 180 + i * 70
        e.append(rect(200, y, 560, 50, '#dbeafe', '#1e40af', 2, 10))
        e.append(t(480, y + 32, feat, size=16, anchor='middle', weight=600))
    e.append(t(480, 500, 'Present at some stage of development in all chordates', size=14, anchor='middle', fill='#475569'))
    return wrap('Chordate Characteristics', 'The four defining features of chordates.', e)

def f_morphology_1():
    e = []
    e.append(t(480, 130, 'Flower Structure', size=22, anchor='middle', weight=700))
    parts = [('Calyx (sepals)', 120), ('Corolla (petals)', 240), ('Androecium (stamens)', 360), ('Gynoecium (carpels)', 480)]
    for name, y in parts:
        e.append(rect(200, y, 560, 60, '#dcfce7', '#15803d', 2, 10))
        e.append(t(480, y + 36, name, size=16, anchor='middle', weight=600))
    e.append(t(480, 580, 'From outermost to innermost whorl', size=14, anchor='middle', fill='#475569'))
    return wrap('Flower Structure', 'The four whorls of a flower from outside to inside.', e)

def f_morphology_2():
    e = []
    e.append(t(480, 130, 'Monocot vs Dicot', size=22, anchor='middle', weight=700))
    # Monocot
    e.append(rect(120, 180, 320, 260, '#fef3c7', '#92400e', 2, 12))
    e.append(t(280, 210, 'Monocot', size=18, anchor='middle', weight=700))
    mono = ['Parallel venation', 'Scattered vascular bundles', 'One cotyledon', 'Fibrous root']
    for i, m in enumerate(mono):
        e.append(t(280, 250 + i * 35, m, size=13, anchor='middle', fill='#475569'))
    # Dicot
    e.append(rect(520, 180, 320, 260, '#dcfce7', '#15803d', 2, 12))
    e.append(t(680, 210, 'Dicot', size=18, anchor='middle', weight=700))
    dicot = ['Reticulate venation', 'Ring vascular bundles', 'Two cotyledons', 'Tap root']
    for i, d in enumerate(dicot):
        e.append(t(680, 250 + i * 35, d, size=13, anchor='middle', fill='#475569'))
    return wrap('Monocot vs Dicot', 'Key differences between monocotyledonous and dicotyledonous plants.', e)

def f_anatomy_1():
    e = []
    e.append(t(480, 130, 'Plant Tissue Types', size=22, anchor='middle', weight=700))
    tissues = ['Meristematic', 'Parenchyma', 'Collenchyma', 'Sclerenchyma', 'Xylem', 'Phloem']
    colors = ['#fef3c7', '#dcfce7', '#dbeafe', '#fce7f3', '#fee2e2', '#e0e7ff']
    for i, (tiss, c) in enumerate(zip(tissues, colors)):
        row = i // 3
        col = i % 3
        x = 60 + col * 300
        y = 180 + row * 120
        e.append(rect(x, y, 260, 80, c, '#334155', 2, 10))
        e.append(t(x + 130, y + 46, tiss, size=15, anchor='middle', weight=700))
    return wrap('Plant Tissue Types', 'The six main tissue types in plants.', e)

def f_anatomy_2():
    e = []
    e.append(t(480, 130, 'Xylem vs Phloem', size=22, anchor='middle', weight=700))
    e.append(rect(120, 180, 320, 260, '#dbeafe', '#1e40af', 2, 12))
    e.append(t(280, 210, 'Xylem', size=18, anchor='middle', weight=700, fill='#1e40af'))
    xylem = ['Transports water + minerals', 'Dead cells at maturity', 'Tracheids & vessels', 'Lignified walls', 'Unidirectional (roots→leaves)']
    for i, x in enumerate(xylem):
        e.append(t(280, 250 + i * 32, x, size=12, anchor='middle', fill='#475569'))
    e.append(rect(520, 180, 320, 260, '#dcfce7', '#15803d', 2, 12))
    e.append(t(680, 210, 'Phloem', size=18, anchor='middle', weight=700, fill='#15803d'))
    phloem = ['Transports sugars (food)', 'Living cells', 'Sieve tubes + companion cells', 'No lignin', 'Bidirectional (source→sink)']
    for i, p in enumerate(phloem):
        e.append(t(680, 250 + i * 32, p, size=12, anchor='middle', fill='#475569'))
    return wrap('Xylem vs Phloem', 'Comparison of the two vascular tissues in plants.', e)

def f_structural_1():
    e = []
    e.append(t(480, 130, 'Four Basic Animal Tissues', size=22, anchor='middle', weight=700))
    tissues = [('Epithelial', '#fef3c7', '#92400e'), ('Connective', '#dbeafe', '#1e40af'), ('Muscular', '#fee2e2', '#b91c1c'), ('Nervous', '#dcfce7', '#15803d')]
    for i, (name, fill, stroke) in enumerate(tissues):
        x = 60 + i * 230
        e.append(rect(x, 200, 210, 120, fill, stroke, 2, 12))
        e.append(t(x + 105, 265, name, size=15, anchor='middle', weight=700))
    e.append(t(480, 380, 'All organs are built from these four tissue types', size=14, anchor='middle', fill='#475569'))
    return wrap('Four Basic Animal Tissues', 'The four fundamental tissue types in animals.', e)

def f_structural_2():
    e = []
    e.append(t(480, 130, 'Muscle Types', size=22, anchor='middle', weight=700))
    muscles = [('Skeletal', 'Striated, voluntary', '#fee2e2', '#b91c1c'), ('Smooth', 'Non-striated, involuntary', '#fef3c7', '#92400e'), ('Cardiac', 'Striated, involuntary', '#dbeafe', '#1e40af')]
    for i, (name, desc, fill, stroke) in enumerate(muscles):
        y = 180 + i * 100
        e.append(rect(150, y, 660, 80, fill, stroke, 2, 12))
        e.append(t(300, y + 30, name, size=16, anchor='middle', weight=700))
        e.append(t(300, y + 55, desc, size=13, anchor='middle', fill='#475569'))
    return wrap('Muscle Types', 'The three types of muscle tissue and their properties.', e)

def f_cell_unit_1():
    e = []
    e.append(t(480, 130, 'Prokaryotic vs Eukaryotic Cell', size=22, anchor='middle', weight=700))
    e.append(rect(120, 180, 320, 260, '#fef3c7', '#92400e', 2, 12))
    e.append(t(280, 210, 'Prokaryotic', size=18, anchor='middle', weight=700))
    prok = ['No true nucleus', 'No membrane-bound organelles', 'Circular DNA', '70S ribosomes', 'Peptidoglycan cell wall']
    for i, p in enumerate(prok):
        e.append(t(280, 250 + i * 32, p, size=12, anchor='middle', fill='#475569'))
    e.append(rect(520, 180, 320, 260, '#dcfce7', '#15803d', 2, 12))
    e.append(t(680, 210, 'Eukaryotic', size=18, anchor='middle', weight=700))
    euk = ['True nucleus with membrane', 'Membrane-bound organelles', 'Linear DNA', '80S ribosomes', 'Cellulose/chitin wall (plants/fungi)']
    for i, p in enumerate(euk):
        e.append(t(680, 250 + i * 32, p, size=12, anchor='middle', fill='#475569'))
    return wrap('Prokaryotic vs Eukaryotic', 'Comparison of prokaryotic and eukaryotic cell features.', e)

def f_cell_unit_2():
    e = []
    e.append(t(480, 130, 'Cell Membrane: Fluid Mosaic Model', size=22, anchor='middle', weight=700))
    # Phospholipid bilayer
    e.append(rect(150, 200, 660, 200, '#dbeafe', '#1e40af', 2, 12))
    e.append(t(480, 230, 'Phospholipid bilayer', size=16, anchor='middle', weight=700, fill='#1e40af'))
    e.append(t(480, 260, 'Hydrophilic heads (outer)', size=13, anchor='middle', fill='#475569'))
    e.append(t(480, 290, 'Hydrophobic tails (inner)', size=13, anchor='middle', fill='#475569'))
    e.append(t(480, 320, 'Embedded proteins, cholesterol, carbohydrates', size=13, anchor='middle', fill='#475569'))
    e.append(t(480, 360, 'Dynamic, fluid structure allows lateral movement of components', size=13, anchor='middle', fill='#475569'))
    e.append(t(480, 400, 'Regulates transport: selective permeability', size=13, anchor='middle', fill='#475569'))
    return wrap('Fluid Mosaic Model', 'The fluid mosaic model of cell membrane structure.', e)

def f_biomolecules_1():
    e = []
    e.append(t(480, 130, 'Four Major Biomolecule Classes', size=22, anchor='middle', weight=700))
    biomols = [('Carbohydrates', 'C, H, O (1:2:1)', '#fef3c7', '#92400e'), ('Proteins', 'Amino acids', '#dbeafe', '#1e40af'), ('Lipids', 'Fatty acids + glycerol', '#dcfce7', '#15803d'), ('Nucleic acids', 'Nucleotides', '#fee2e2', '#b91c1c')]
    for i, (name, desc, fill, stroke) in enumerate(biomols):
        x = 60 + i * 230
        e.append(rect(x, 200, 210, 120, fill, stroke, 2, 12))
        e.append(t(x + 105, 240, name, size=15, anchor='middle', weight=700))
        e.append(t(x + 105, 270, desc, size=11, anchor='middle', fill='#475569'))
    return wrap('Four Major Biomolecule Classes', 'Carbohydrates, proteins, lipids and nucleic acids.', e)

def f_biomolecules_2():
    e = []
    e.append(t(480, 130, 'DNA vs RNA', size=22, anchor='middle', weight=700))
    e.append(rect(120, 180, 320, 260, '#dbeafe', '#1e40af', 2, 12))
    e.append(t(280, 210, 'DNA', size=18, anchor='middle', weight=700, fill='#1e40af'))
    dna = ['Double-stranded helix', 'Deoxyribose sugar', 'Bases: A, T, G, C', 'A pairs with T, G with C', 'Stores genetic information']
    for i, d in enumerate(dna):
        e.append(t(280, 250 + i * 32, d, size=12, anchor='middle', fill='#475569'))
    e.append(rect(520, 180, 320, 260, '#dcfce7', '#15803d', 2, 12))
    e.append(t(680, 210, 'RNA', size=18, anchor='middle', weight=700, fill='#15803d'))
    rna = ['Single-stranded', 'Ribose sugar', 'Bases: A, U, G, C', 'A pairs with U, G with C', 'Protein synthesis (mRNA, tRNA, rRNA)']
    for i, r in enumerate(rna):
        e.append(t(680, 250 + i * 32, r, size=12, anchor='middle', fill='#475569'))
    return wrap('DNA vs RNA', 'Comparison of the two nucleic acids.', e)

def f_cell_cycle_1():
    e = []
    e.append(t(480, 130, 'Cell Cycle Phases', size=22, anchor='middle', weight=700))
    phases = [('G1', 'Growth'), ('S', 'DNA synthesis'), ('G2', 'Preparation'), ('M', 'Mitosis'), ('C', 'Cytokinesis')]
    colors = ['#fef3c7', '#dbeafe', '#dcfce7', '#fee2e2', '#e0e7ff']
    for i, ((name, desc), c) in enumerate(zip(phases, colors)):
        x = 60 + i * 180
        e.append(rect(x, 200, 160, 100, c, '#334155', 2, 12))
        e.append(t(x + 80, 235, name, size=18, anchor='middle', weight=700))
        e.append(t(x + 80, 265, desc, size=11, anchor='middle', fill='#475569'))
    e.append(t(480, 360, 'Interphase (G1+S+G2) ~ 90% of cycle; M phase ~ 10%', size=14, anchor='middle', fill='#475569'))
    return wrap('Cell Cycle Phases', 'The five phases of the cell cycle.', e)

def f_cell_cycle_2():
    e = []
    e.append(t(480, 130, 'Mitosis: Four Stages', size=22, anchor='middle', weight=700))
    stages = [('Prophase', 'Chromatin condenses, nuclear envelope breaks down'), ('Metaphase', 'Chromosomes align at equatorial plate'), ('Anaphase', 'Sister chromatids separate to opposite poles'), ('Telophase', 'Nuclear envelopes reform, chromosomes decondense')]
    for i, (name, desc) in enumerate(stages):
        y = 180 + i * 80
        e.append(rect(120, y, 720, 60, '#dcfce7', '#15803d', 2, 10))
        e.append(t(250, y + 25, name, size=15, anchor='middle', weight=700))
        e.append(t(250, y + 48, desc, size=12, anchor='middle', fill='#475569'))
    return wrap('Mitosis Stages', 'The four stages of mitosis: prophase, metaphase, anaphase, telophase.', e)

def f_mineral_1():
    e = []
    e.append(t(480, 130, 'Essential Mineral Nutrients', size=22, anchor='middle', weight=700))
    macros = ['N - Nitrogen', 'P - Phosphorus', 'K - Potassium', 'Ca - Calcium', 'Mg - Magnesium', 'S - Sulphur']
    micros = ['Fe - Iron', 'Mn - Manganese', 'Zn - Zinc', 'Cu - Copper', 'Mo - Molybdenum', 'B - Boron']
    e.append(t(240, 180, 'Macronutrients', size=16, anchor='middle', weight=700, fill='#1e40af'))
    for i, m in enumerate(macros):
        e.append(t(240, 210 + i * 28, m, size=13, anchor='middle', fill='#475569'))
    e.append(t(720, 180, 'Micronutrients', size=16, anchor='middle', weight=700, fill='#15803d'))
    for i, m in enumerate(micros):
        e.append(t(720, 210 + i * 28, m, size=13, anchor='middle', fill='#475569'))
    return wrap('Essential Mineral Nutrients', 'Macronutrients and micronutrients required by plants.', e)

def f_mineral_2():
    e = []
    e.append(t(480, 130, 'Nitrogen Cycle', size=22, anchor='middle', weight=700))
    steps = [('Nitrogen fixation', 'N₂ → NH₃ (by bacteria)'), ('Nitrification', 'NH₃ → NO₂⁻ → NO₃⁻'), ('Assimilation', 'Plants absorb NO₃⁻/NH₄⁺'), ('Ammonification', 'Decomposers → NH₃'), ('Denitrification', 'NO₃⁻ → N₂ (back to atmosphere)')]
    for i, (name, desc) in enumerate(steps):
        y = 180 + i * 70
        e.append(rect(120, y, 720, 55, '#dcfce7', '#15803d', 2, 10))
        e.append(t(260, y + 22, name, size=14, anchor='middle', weight=700))
        e.append(t(260, y + 42, desc, size=11, anchor='middle', fill='#475569'))
    return wrap('Nitrogen Cycle', 'The five steps of the nitrogen cycle.', e)

def f_transport_1():
    e = []
    e.append(t(480, 130, 'Xylem Transport: Cohesion-Tension', size=22, anchor='middle', weight=700))
    e.append(rect(300, 180, 360, 300, '#dbeafe', '#1e40af', 2, 12))
    e.append(t(480, 210, 'Xylem Vessel', size=16, anchor='middle', weight=700, fill='#1e40af'))
    # Water column
    for i in range(5):
        y = 240 + i * 50
        e.append(rect(380, y, 200, 35, '#93c5fd', '#1e40af', 1.5, 6))
    e.append(t(480, 500, 'Transpiration pull → cohesion → adhesion → water uptake', size=13, anchor='middle', fill='#475569'))
    return wrap('Xylem Transport', 'Cohesion-tension theory of water transport in xylem.', e)

def f_transport_2():
    e = []
    e.append(t(480, 130, 'Phloem: Pressure-Flow Hypothesis', size=22, anchor='middle', weight=700))
    e.append(rect(120, 180, 320, 260, '#dcfce7', '#15803d', 2, 12))
    e.append(t(280, 210, 'Source (Leaf)', size=16, anchor='middle', weight=700, fill='#15803d'))
    e.append(t(280, 250, 'Sugar loaded into phloem', size=12, anchor='middle', fill='#475569'))
    e.append(t(280, 280, 'High osmotic pressure', size=12, anchor='middle', fill='#475569'))
    e.append(t(280, 310, 'Water enters by osmosis', size=12, anchor='middle', fill='#475569'))
    e.append(t(280, 340, 'High hydrostatic pressure', size=12, anchor='middle', fill='#475569'))
    e.append(rect(520, 180, 320, 260, '#fef3c7', '#92400e', 2, 12))
    e.append(t(680, 210, 'Sink (Root/Fruit)', size=16, anchor='middle', weight=700, fill='#92400e'))
    e.append(t(680, 250, 'Sugar unloaded from phloem', size=12, anchor='middle', fill='#475569'))
    e.append(t(680, 280, 'Low osmotic pressure', size=12, anchor='middle', fill='#475569'))
    e.append(t(680, 310, 'Water exits phloem', size=12, anchor='middle', fill='#475569'))
    e.append(t(680, 340, 'Low hydrostatic pressure', size=12, anchor='middle', fill='#475569'))
    e.append(arr(440, 310, 520, 310, '#64748b', 3))
    e.append(t(480, 300, 'mass flow', size=12, anchor='middle', fill='#64748b'))
    return wrap('Phloem Pressure-Flow', 'The pressure-flow hypothesis for sugar transport in phloem.', e)

def f_photosynthesis_1():
    e = []
    e.append(t(480, 130, 'Photosynthesis: Two Stages', size=22, anchor='middle', weight=700))
    e.append(rect(120, 180, 320, 260, '#fef3c7', '#92400e', 2, 12))
    e.append(t(280, 210, 'Light Reactions', size=16, anchor='middle', weight=700, fill='#92400e'))
    light = ['Thylakoid membrane', 'Photosystems I & II', 'Water split (photolysis)', 'Produces: ATP + NADPH', 'O₂ released']
    for i, l in enumerate(light):
        e.append(t(280, 250 + i * 32, l, size=12, anchor='middle', fill='#475569'))
    e.append(rect(520, 180, 320, 260, '#dcfce7', '#15803d', 2, 12))
    e.append(t(680, 210, 'Calvin Cycle', size=16, anchor='middle', weight=700, fill='#15803d'))
    calvin = ['Stroma', 'RuBisCO fixes CO₂', 'Uses ATP + NADPH', 'Produces glucose', 'Regenerates RuBP']
    for i, c in enumerate(calvin):
        e.append(t(680, 250 + i * 32, c, size=12, anchor='middle', fill='#475569'))
    e.append(arr(440, 310, 520, 310, '#64748b', 3))
    e.append(t(480, 300, 'ATP, NADPH', size=12, anchor='middle', fill='#64748b'))
    return wrap('Photosynthesis Stages', 'Light reactions and Calvin cycle in photosynthesis.', e)

def f_photosynthesis_2():
    e = []
    e.append(t(480, 130, 'C3 vs C4 vs CAM Plants', size=22, anchor='middle', weight=700))
    plants = [('C3', 'CO₂ fixed by RuBisCO directly', '#dbeafe', '#1e40af'), ('C4', 'CO₂ first fixed into 4-carbon compound', '#dcfce7', '#15803d'), ('CAM', 'Stomata open at night; CO₂ stored as malate', '#fef3c7', '#92400e')]
    for i, (name, desc, fill, stroke) in enumerate(plants):
        y = 180 + i * 100
        e.append(rect(150, y, 660, 80, fill, stroke, 2, 12))
        e.append(t(250, y + 30, name, size=16, anchor='middle', weight=700))
        e.append(t(520, y + 45, desc, size=13, anchor='middle', fill='#475569'))
    return wrap('C3 vs C4 vs CAM', 'Three photosynthetic pathways and their key differences.', e)

def f_respiration_1():
    e = []
    e.append(t(480, 130, 'Cellular Respiration: Three Stages', size=22, anchor='middle', weight=700))
    stages = [('Glycolysis', 'Cytoplasm; glucose → 2 pyruvate; 2 ATP, 2 NADH'), ('Krebs Cycle', 'Mitochondrial matrix; pyruvate → CO₂; 1 ATP, NADH, FADH₂'), ('ETC', 'Inner membrane; O₂ is final acceptor; ~34 ATP')]
    for i, (name, desc) in enumerate(stages):
        y = 180 + i * 90
        e.append(rect(120, y, 720, 70, '#fee2e2', '#b91c1c', 2, 10))
        e.append(t(260, y + 25, name, size=15, anchor='middle', weight=700))
        e.append(t(560, y + 40, desc, size=12, anchor='middle', fill='#475569'))
    e.append(t(480, 470, 'Total: ~36-38 ATP per glucose (aerobic)', size=14, anchor='middle', weight=700, fill='#1e40af'))
    return wrap('Cellular Respiration Stages', 'Glycolysis, Krebs cycle and electron transport chain.', e)

def f_respiration_2():
    e = []
    e.append(t(480, 130, 'Aerobic vs Anaerobic Respiration', size=22, anchor='middle', weight=700))
    e.append(rect(120, 180, 320, 260, '#dcfce7', '#15803d', 2, 12))
    e.append(t(280, 210, 'Aerobic', size=18, anchor='middle', weight=700, fill='#15803d'))
    aer = ['Requires O₂', 'Complete oxidation', '36-38 ATP per glucose', 'CO₂ + H₂O products', 'Mitochondria involved']
    for i, a in enumerate(aer):
        e.append(t(280, 250 + i * 32, a, size=12, anchor='middle', fill='#475569'))
    e.append(rect(520, 180, 320, 260, '#fef3c7', '#92400e', 2, 12))
    e.append(t(680, 210, 'Anaerobic', size=18, anchor='middle', weight=700, fill='#92400e'))
    ana = ['No O₂ required', 'Incomplete oxidation', '2 ATP per glucose', 'Ethanol or lactic acid', 'Cytoplasm only']
    for i, a in enumerate(ana):
        e.append(t(680, 250 + i * 32, a, size=12, anchor='middle', fill='#475569'))
    return wrap('Aerobic vs Anaerobic', 'Comparison of aerobic and anaerobic respiration.', e)

def f_plant_growth_1():
    e = []
    e.append(t(480, 130, 'Plant Growth Regulators', size=22, anchor='middle', weight=700))
    hormones = [('Auxins', 'Cell elongation, apical dominance'), ('Gibberellins', 'Stem elongation, seed germination'), ('Cytokinins', 'Cell division, delay senescence'), ('Ethylene', 'Fruit ripening, leaf abscission'), ('Abscisic acid', 'Stomatal closure, seed dormancy')]
    for i, (name, desc) in enumerate(hormones):
        y = 180 + i * 70
        e.append(rect(120, y, 720, 55, '#dcfce7', '#15803d', 2, 10))
        e.append(t(260, y + 22, name, size=14, anchor='middle', weight=700))
        e.append(t(560, y + 32, desc, size=12, anchor='middle', fill='#475569'))
    return wrap('Plant Growth Regulators', 'The five major plant hormones and their functions.', e)

def f_plant_growth_2():
    e = []
    e.append(t(480, 130, 'Meristem Types and Growth', size=22, anchor='middle', weight=700))
    meristems = [('Apical meristem', 'Primary growth: length increase', '#dbeafe', '#1e40af'), ('Lateral meristem', 'Secondary growth: girth increase', '#dcfce7', '#15803d'), ('Intercalary meristem', 'Regrowth in grasses and monocots', '#fef3c7', '#92400e')]
    for i, (name, desc, fill, stroke) in enumerate(meristems):
        y = 180 + i * 100
        e.append(rect(150, y, 660, 80, fill, stroke, 2, 12))
        e.append(t(300, y + 30, name, size=15, anchor='middle', weight=700))
        e.append(t(560, y + 45, desc, size=13, anchor='middle', fill='#475569'))
    return wrap('Meristem Types', 'The three types of meristems and their roles in plant growth.', e)

# Map chapter id to figure functions
biology_figure_map = {
    'isc-11-bio-classification': [f_classification_1, f_classification_2],
    'isc-11-bio-plant-kingdom': [f_plant_kingdom_1, f_plant_kingdom_2],
    'isc-11-bio-animal-kingdom': [f_animal_kingdom_1, f_animal_kingdom_2],
    'isc-11-bio-morphology': [f_morphology_1, f_morphology_2],
    'isc-11-bio-anatomy': [f_anatomy_1, f_anatomy_2],
    'isc-11-bio-structural-organisation-in-animals': [f_structural_1, f_structural_2],
    'isc-11-bio-cell-the-unit-of-life': [f_cell_unit_1, f_cell_unit_2],
    'isc-11-bio-biomolecules': [f_biomolecules_1, f_biomolecules_2],
    'isc-11-bio-cell-cycle-and-cell-division': [f_cell_cycle_1, f_cell_cycle_2],
    'isc-11-bio-mineral-nutrition': [f_mineral_1, f_mineral_2],
    'isc-11-bio-transport-in-plants': [f_transport_1, f_transport_2],
    'isc-11-bio-photosynthesis': [f_photosynthesis_1, f_photosynthesis_2],
    'isc-11-bio-respiration-in-plants': [f_respiration_1, f_respiration_2],
    'isc-11-bio-plant-growth-and-development': [f_plant_growth_1, f_plant_growth_2],
}

# Generate all SVGs
for cid, fig_funcs in biology_figure_map.items():
    for i, func in enumerate(fig_funcs, 1):
        slug = cid.replace('isc-11-bio-', '')
        svg_name = f'isc-11-{slug}-{i}.svg'
        svg = func()
        save(svg_name, svg)
        print(f'Generated {svg_name}')

print(f'\nTotal SVGs generated: {sum(len(v) for v in biology_figure_map.values())}')
