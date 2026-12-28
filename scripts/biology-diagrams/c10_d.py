import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def g1():
    e = []
    # title already in wrap
    # monohybrid cross grid
    e.append(t(480, 110, 'Monohybrid cross: Tt x Tt', 20, 'middle', 700))
    e.append(t(480, 138, 'Each parent produces T and t gametes in equal numbers.', 14, 'middle', 400, '#475569'))
    # grid
    xs = [260, 420, 580, 740]
    ys = [180, 300, 420, 540]
    # header
    e.append(rect(260, 160, 160, 40, '#e0f2fe', '#0369a1', 2, 8))
    e.append(rect(420, 160, 160, 40, '#e0f2fe', '#0369a1', 2, 8))
    e.append(t(340, 186, 'T', 20, 'middle', 700))
    e.append(t(500, 186, 't', 20, 'middle', 700))
    e.append(rect(100, 180, 160, 120, '#e0f2fe', '#0369a1', 2, 8))
    e.append(rect(100, 300, 160, 120, '#e0f2fe', '#0369a1', 2, 8))
    e.append(t(180, 246, 'T', 20, 'middle', 700))
    e.append(t(180, 366, 't', 20, 'middle', 700))
    # cells
    cells = [('TT', '#dcfce7', 'tall'), ('Tt', '#dcfce7', 'tall'), ('Tt', '#dcfce7', 'tall'), ('tt', '#fecaca', 'dwarf')]
    idx = 0
    for r in range(2):
        for c in range(2):
            x = 260 + c*160
            y = 180 + r*120
            geno = cells[idx][0]
            fill = cells[idx][1]
            e.append(rect(x, y, 160, 120, fill, '#334155', 2, 8))
            e.append(t(x+80, y+50, geno, 26, 'middle', 700))
            e.append(t(x+80, y+80, cells[idx][2], 13, 'middle', 400, '#475569'))
            idx += 1
    e.append(t(480, 470, 'Genotypic ratio 1 TT : 2 Tt : 1 tt', 15, 'middle', 600, '#1d4ed8'))
    e.append(t(480, 496, 'Phenotypic ratio 3 tall : 1 dwarf', 15, 'middle', 600, '#1d4ed8'))
    e.append(t(480, 524, 'T (tall) is dominant over t (dwarf).', 13, 'middle', 400, '#475569'))
    e.append(t(480, 550, 'A Punnett square shows all possible combinations of parental gametes.', 13, 'middle', 400, '#475569'))
    return wrap('Monohybrid inheritance', 'Punnett square for a monohybrid cross (Tt x Tt): genotypic ratio 1:2:1 and phenotypic ratio 3:1, with T dominant over t.', e)

def g2():
    e = []
    e.append(t(480, 110, 'Dihybrid cross: RrYy x RrYy (two traits)', 20, 'middle', 700))
    e.append(t(480, 138, 'Round (R) dominant over wrinkled (r); yellow (Y) dominant over green (y).', 14, 'middle', 400, '#475569'))
    # phenotypic outcome bars
    outcomes = [('Round, yellow', 9, '#dcfce7'), ('Round, green', 3, '#fef3c7'), ('Wrinkled, yellow', 3, '#fce7f3'), ('Wrinkled, green', 1, '#fecaca')]
    y0 = 200
    for i,(name, count, fill) in enumerate(outcomes):
        y = y0 + i*90
        w = count * 60
        e.append(rect(200, y, w, 60, fill, '#334155', 2, 10))
        e.append(t(210, y+24, name, 15, 'start', 600))
        e.append(t(210, y+46, f'{count} / 16', 13, 'start', 400, '#475569'))
    e.append(t(620, 230, 'Phenotypic ratio', 17, 'middle', 700))
    e.append(t(620, 260, '9 : 3 : 3 : 1', 26, 'middle', 700, '#1d4ed8'))
    e.append(t(620, 300, 'Each parent makes four', 13, 'middle', 400, '#475569'))
    e.append(t(620, 322, 'gamete types: RY, Ry, rY, ry.', 13, 'middle', 400, '#475569'))
    e.append(t(620, 360, 'Law of independent assortment:', 13, 'middle', 600, '#475569'))
    e.append(t(620, 382, 'alleles of one trait segregate', 13, 'middle', 400, '#475569'))
    e.append(t(620, 404, 'independently of the other trait.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 540, 'A 4 x 4 Punnett square gives 16 genotype combinations.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 564, 'The dominant phenotype appears whenever at least one dominant allele is present.', 13, 'middle', 400, '#475569'))
    return wrap('Dihybrid inheritance', 'Dihybrid cross (RrYy x RrYy): phenotypic ratio 9 round-yellow : 3 round-green : 3 wrinkled-yellow : 1 wrinkled-green.', e)

def n1():
    e = []
    e.append(t(480, 100, 'Neuron: structure and impulse direction', 20, 'middle', 700))
    # soma
    e.append(circle(300, 300, 55, '#fde68a', '#b45309', 3))
    e.append(t(300, 306, 'cell body', 13, 'middle', 600))
    # nucleus
    e.append(circle(300, 300, 16, '#fca5a5', '#b91c1c', 2))
    # dendrites
    for i in range(5):
        ang = -60 + i*30
        import math
        x = 300 + 55*math.cos(math.radians(ang))
        y = 300 + 55*math.sin(math.radians(ang))
        x2 = x + 70*math.cos(math.radians(ang))
        y2 = y + 70*math.sin(math.radians(ang))
        e.append(line(x, y, x2, y2, '#334155', 3))
        e.append(circle(x2, y2, 4, '#334155', '#334155', 1))
    e.append(t(180, 180, 'dendrites', 14, 'middle', 600))
    e.append(line(200, 195, 245, 240, '#64748b', 1.5))
    # axon
    e.append(rect(355, 290, 380, 22, '#bfdbfe', '#1d4ed8', 2.5, 11))
    e.append(t(545, 326, 'axon', 14, 'middle', 600))
    # myelin
    for i in range(6):
        x = 370 + i*58
        e.append(rect(x, 282, 40, 38, '#fef3c7', '#a16207', 2, 6))
    e.append(t(545, 260, 'myelin sheath', 13, 'middle', 600, '#a16207'))
    # axon terminals
    for i in range(4):
        x = 735 + i*18
        y = 285 + (i%2)*20
        e.append(circle(x, y, 6, '#fca5a5', '#b91c1c', 2))
    e.append(t(790, 300, 'axon terminals', 13, 'start', 600))
    # impulse arrow
    e.append(arr(120, 300, 240, 300, '#dc2626', 4))
    e.append(t(100, 280, 'impulse in', 13, 'end', 600, '#dc2626'))
    e.append(arr(355, 301, 730, 301, '#dc2626', 4))
    e.append(t(760, 280, 'impulse out', 13, 'start', 600, '#dc2626'))
    e.append(t(480, 420, 'Dendrites receive the impulse; the axon conducts it away from the cell body.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 444, 'The myelin sheath insulates and speeds up conduction.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 468, 'At the synapse the impulse passes to the next neuron or to a muscle.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 520, 'A neuron has three parts: dendrites, cell body and axon.', 13, 'middle', 600, '#1d4ed8'))
    return wrap('Neuron (nerve cell)', 'Structure of a neuron showing dendrites, cell body with nucleus, myelinated axon and axon terminals, with impulse direction.', e)

def n2():
    e = []
    e.append(t(480, 100, 'Reflex arc: the pathway of a reflex action', 20, 'middle', 700))
    # stimulus
    e.append(rect(60, 260, 120, 60, '#fecaca', '#b91c1c', 3, 12))
    e.append(t(120, 296, 'stimulus', 14, 'middle', 600))
    e.append(t(120, 340, 'e.g. hot object', 12, 'middle', 400, '#475569'))
    # receptor
    e.append(circle(260, 290, 32, '#fde68a', '#b45309', 3))
    e.append(t(260, 296, 'receptor', 12, 'middle', 600))
    # sensory neuron
    e.append(rect(330, 278, 120, 24, '#bfdbfe', '#1d4ed8', 2.5, 12))
    e.append(t(390, 316, 'sensory neuron', 12, 'middle', 600))
    # spinal cord
    e.append(rect(490, 230, 120, 120, '#e9d5ff', '#7c3aed', 3, 16))
    e.append(t(550, 280, 'spinal', 14, 'middle', 700))
    e.append(t(550, 302, 'cord', 14, 'middle', 700))
    e.append(t(550, 326, '(CNS)', 12, 'middle', 400, '#475569'))
    # motor neuron
    e.append(rect(650, 278, 120, 24, '#bfdbfe', '#1d4ed8', 2.5, 12))
    e.append(t(710, 316, 'motor neuron', 12, 'middle', 600))
    # effector
    e.append(rect(810, 260, 120, 60, '#dcfce7', '#15803d', 3, 12))
    e.append(t(870, 296, 'effector', 14, 'middle', 600))
    e.append(t(870, 340, 'e.g. muscle', 12, 'middle', 400, '#475569'))
    # arrows
    e.append(arr(180, 290, 225, 290, '#dc2626', 4))
    e.append(arr(292, 290, 328, 290, '#dc2626', 4))
    e.append(arr(450, 290, 488, 290, '#dc2626', 4))
    e.append(arr(610, 290, 648, 290, '#dc2626', 4))
    e.append(arr(770, 290, 808, 290, '#dc2626', 4))
    e.append(t(480, 400, 'A reflex action is automatic and does not need the brain.', 14, 'middle', 600, '#1d4ed8'))
    e.append(t(480, 428, 'The impulse travels: receptor -> sensory neuron -> spinal cord -> motor neuron -> effector.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 452, 'The brain is informed afterwards; the response is already over.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 476, 'Reflexes protect the body from harm and are faster than voluntary actions.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 520, 'Key idea: a reflex arc bypasses the brain for speed.', 13, 'middle', 600, '#0f172a'))
    return wrap('Reflex arc', 'Pathway of a reflex action: stimulus, receptor, sensory neuron, spinal cord, motor neuron, effector (muscle).', e)

save('icse-10-genetics-1.svg', g1())
save('icse-10-genetics-2.svg', g2())
save('icse-10-nervous-system-1.svg', n1())
save('icse-10-nervous-system-2.svg', n2())
print('done batch 1')
