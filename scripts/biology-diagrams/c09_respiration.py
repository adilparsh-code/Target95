import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def hexagon(cx, cy, r):
    import math
    pts = [(round(cx + r * math.cos(math.radians(60 * i)), 1), round(cy + r * math.sin(math.radians(60 * i)), 1)) for i in range(6)]
    return poly(pts, '#fef3c7', '#b45309', 3)

def burst(cx, cy, r, fill='#fde047', stroke='#d97706'):
    import math
    pts = []
    for i in range(16):
        rr = r if i % 2 == 0 else r * 0.72
        a = math.pi * 2 * i / 16
        pts.append((round(cx + rr * math.cos(a), 1), round(cy + rr * math.sin(a), 1)))
    return poly(pts, fill, stroke, 2.5)

def f1():
    e = []
    e.append(hexagon(170, 235, 68))
    e.append(t(170, 230, 'Glucose', 19, 'middle', 700))
    e.append(t(170, 252, 'C6H12O6', 14, 'middle', 400, '#92400e'))
    e.append(lab(170, 162, 170, 122, 'glucose', 'middle'))
    # oxygen
    e.append(circle(150, 405, 24, '#fecaca', '#b91c1c', 3))
    e.append(t(150, 412, 'O', 22, 'middle', 700, '#b91c1c'))
    e.append(circle(196, 420, 24, '#fecaca', '#b91c1c', 3))
    e.append(t(196, 427, 'O', 22, 'middle', 700, '#b91c1c'))
    e.append(lab(150, 382, 150, 344, 'oxygen (O2)', 'end'))
    # arrows to the energy burst
    e.append(arr(245, 250, 402, 292, '#64748b', 4))
    e.append(arr(230, 405, 402, 320, '#64748b', 4))
    e.append(burst(480, 300, 74))
    e.append(t(480, 295, 'Energy', 21, 'middle', 700, '#78350f'))
    e.append(t(480, 318, 'released', 15, 'middle', 600, '#78350f'))
    e.append(t(480, 338, '(ATP)', 13, 'middle', 600, '#78350f'))
    e.append(lab(500, 372, 500, 430, 'energy for the cell', 'middle', 16))
    # carbon dioxide
    e.append(circle(770, 190, 24, '#e2e8f0', '#334155', 3))
    e.append(t(770, 197, 'C', 20, 'middle', 700, '#0f172a'))
    e.append(circle(728, 206, 20, '#fecaca', '#b91c1c', 3))
    e.append(t(728, 212, 'O', 18, 'middle', 700, '#b91c1c'))
    e.append(circle(812, 206, 20, '#fecaca', '#b91c1c', 3))
    e.append(t(812, 212, 'O', 18, 'middle', 700, '#b91c1c'))
    e.append(arr(552, 268, 690, 205, '#64748b', 4))
    e.append(t(780, 258, 'carbon dioxide (CO2)', 16, 'middle', 600))
    # water
    e.append(circle(770, 400, 24, '#fecaca', '#b91c1c', 3))
    e.append(t(770, 407, 'O', 20, 'middle', 700, '#b91c1c'))
    e.append(circle(728, 418, 15, '#ffffff', '#334155', 2.5))
    e.append(t(728, 423, 'H', 14, 'middle', 700))
    e.append(circle(812, 418, 15, '#ffffff', '#334155', 2.5))
    e.append(t(812, 423, 'H', 14, 'middle', 700))
    e.append(arr(552, 334, 690, 392, '#64748b', 4))
    e.append(t(780, 468, 'water (H2O)', 16, 'middle', 600))
    e.append(t(480, 560, 'Aerobic respiration: glucose + oxygen → carbon dioxide + water + energy.', 16, 'middle', 600, '#334155'))
    return wrap('Aerobic respiration in outline', 'Glucose is broken down using oxygen to release carbon dioxide, water and energy for the cell.', e)

def f2():
    e = []
    e.append(rect(190, 105, 580, 385, '#f0f9ff', '#0369a1', 4, 70))
    e.append(hexagon(272, 225, 34))
    e.append(t(272, 230, 'glucose', 12, 'middle', 700, '#92400e'))
    e.append(arr(304, 236, 352, 280, '#64748b', 3.5))
    e.append(rect(340, 282, 112, 48, '#fde68a', '#b45309', 2.5, 10))
    e.append(t(396, 311, 'pyruvate', 15, 'middle', 700, '#78350f'))
    e.append(arr(456, 306, 478, 314, '#64748b', 3.5))
    # mitochondrion
    e.append(ellipse(600, 330, 150, 82, '#fecaca', '#b91c1c', 4))
    for i, sx in enumerate([500, 550, 600, 650, 700]):
        e.append(path(f'M {sx} {300 if i % 2 == 0 else 302} C {sx - 18} 318, {sx + 18} 342, {sx} 360', 'none', '#b91c1c', 2.5))
    e.append(circle(720, 240, 26, '#fde047', '#d97706', 2.5))
    e.append(t(720, 246, 'ATP', 15, 'middle', 800, '#78350f'))
    e.append(lab(290, 150, 230, 118, 'cytoplasm', 'end'))
    e.append(lab(660, 268, 700, 150, 'mitochondrion', 'start'))
    e.append(lab(728, 262, 700, 420, 'energy release', 'start'))
    e.append(t(560, 240, 'later steps', 15, 'middle', 700, '#7f1d1d'))
    e.append(t(480, 545, 'Early steps of respiration take place in the cytoplasm. Later steps take place in the mitochondrion and release most of the energy.', 13.5, 'middle', 400, '#475569'))
    return wrap('Location of respiration in a cell', 'Early steps of respiration occur in the cytoplasm and later steps occur in the mitochondrion, where energy is released for the cell.', e)

save('icse-9-respiration-in-plants-1.svg', f1())
save('icse-9-respiration-in-plants-2.svg', f2())
print('ok respiration')
