import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def f1():
    e = []
    e.append(rect(170, 120, 620, 390, '#dcfce7', '#15803d', 8, 44))
    e.append(rect(184, 134, 592, 362, '#f0fdf4', '#166534', 2.5, 36))
    # large central vacuole
    e.append(ellipse(490, 330, 172, 102, '#bae6fd', '#0369a1', 3))
    # nucleus and nucleolus
    e.append(circle(285, 225, 44, '#ddd6fe', '#6d28d9', 3))
    e.append(circle(285, 225, 13, '#8b5cf6', '#5b21b6', 2))
    # ER around nucleus
    for r in [58, 70, 82]:
        e.append(path(f'M {285 + r * 0.72} {225 - r * 0.7} A {r} {r} 0 0 1 {285 + r * 0.95} {225 + r * 0.3}', 'none', '#7c3aed', 2.5))
    for dx, dy in [(0, -62), (46, -42), (62, 0), (52, 36)]:
        e.append(circle(285 + dx, 225 + dy, 3, '#7c3aed', '#7c3aed', 1))
    # chloroplasts
    for cx, cy, rot in [(250, 400, -20), (640, 205, 18), (700, 390, -15), (330, 160, 12)]:
        e.append(ellipse(cx, cy, 24, 12, '#86efac', '#15803d', 2.5, f' transform="rotate({rot} {cx} {cy})"'))
        e.append(line(cx - 12, cy, cx + 12, cy, '#15803d', 1.5))
    # mitochondria
    for cx, cy, rot in [(655, 310, 24), (360, 425, -18)]:
        e.append(ellipse(cx, cy, 22, 11, '#fecaca', '#b91c1c', 2.5, f' transform="rotate({rot} {cx} {cy})"'))
        e.append(path(f'M {cx - 10} {cy} q 5 -6 10 0 q 5 6 10 0', 'none', '#b91c1c', 1.8))
    # Golgi bodies
    for i in range(4):
        e.append(path(f'M {540 + i * 6} {440 + i * 9} Q {586} {430 + i * 9} {630 - i * 6} {440 + i * 9}', 'none', '#0f766e', 3))
    # labels
    e.append(lab(174, 200, 55, 130, 'cell wall', 'start'))
    e.append(lab(190, 350, 55, 470, 'cell membrane', 'start'))
    e.append(lab(248, 238, 55, 310, 'nucleus', 'start'))
    e.append(lab(655, 300, 930, 200, 'large central vacuole', 'end'))
    e.append(lab(664, 204, 810, 330, 'chloroplast', 'start'))
    e.append(lab(672, 322, 810, 470, 'mitochondrion', 'start'))
    e.append(t(480, 560, 'Plant cell: a rigid cell wall outside the membrane, a large central vacuole, chloroplasts and a nucleus.', 14, 'middle', 400, '#475569'))
    return wrap('A generalised plant cell', 'A generalised plant cell showing the cell wall, cell membrane, large central vacuole, nucleus, chloroplasts and mitochondrion.', e)

def f2():
    e = []
    e.append(path('M 210 320 C 215 210, 330 130, 480 130 C 640 130, 755 210, 755 320 C 755 430, 640 511, 480 511 C 330 511, 220 430, 210 320 Z', '#f0f9ff', '#0369a1', 4))
    # nucleus
    e.append(circle(455, 290, 58, '#ddd6fe', '#6d28d9', 3))
    e.append(circle(455, 290, 18, '#8b5cf6', '#5b21b6', 2))
    # rough ER around nucleus
    for i, r in enumerate([74, 90, 106]):
        e.append(path(f'M {455 + r * 0.6} {290 + r * 0.75} A {r} {r} 0 0 1 {455 - r * 0.2} {290 + r}', 'none', '#7c3aed', 3))
        for k in range(5):
            a = 0.7 + k * 0.18
            e.append(circle(round(455 + (r + 5) * __import__('math').cos(a), 1), round(290 + (r + 5) * __import__('math').sin(a), 1), 3, '#7c3aed', '#7c3aed', 1))
    # mitochondria
    for cx, cy, rot in [(650, 225, 20), (640, 420, -24), (300, 420, 12)]:
        e.append(ellipse(cx, cy, 25, 12, '#fecaca', '#b91c1c', 2.5, f' transform="rotate({rot} {cx} {cy})"'))
        e.append(path(f'M {cx - 12} {cy} q 6 -7 12 0 q 6 7 12 0', 'none', '#b91c1c', 2))
    # Golgi body
    for i in range(4):
        e.append(path(f'M {565 + i * 6} {448 + i * 9} Q {610} {438 + i * 9} {652 - i * 6} {448 + i * 9}', 'none', '#0f766e', 3))
    for dx, dy in [(580, 486), (612, 490), (640, 484)]:
        e.append(circle(dx, dy, 4, '#0f766e', '#0f766e', 1))
    # centrioles
    e.append(rect(344, 206, 34, 10, '#fca5a5', '#b91c1c', 2, 3))
    e.append(rect(382, 224, 10, 34, '#fca5a5', '#b91c1c', 2, 3))
    # lysosomes and ribosomes
    e.append(circle(540, 470, 13, '#fde68a', '#b45309', 2.5))
    e.append(circle(300, 200, 12, '#fde68a', '#b45309', 2.5))
    for rx, ry in [(380, 430), (600, 150), (690, 320), (345, 480), (520, 190), (620, 330)]:
        e.append(circle(rx, ry, 3.5, '#334155', '#334155', 1))
    # labels
    e.append(lab(214, 250, 55, 140, 'cell membrane', 'start'))
    e.append(lab(398, 276, 55, 300, 'nucleus', 'start'))
    e.append(lab(356, 214, 55, 462, 'centriole', 'start'))
    e.append(lab(664, 216, 790, 150, 'mitochondrion', 'start'))
    e.append(lab(545, 348, 930, 280, 'rough endoplasmic reticulum', 'end', 16))
    e.append(lab(650, 452, 790, 470, 'Golgi body', 'start'))
    e.append(t(480, 560, 'Animal cell: no cell wall and no chloroplasts. Centrioles, lysosomes and small ribosomes are present.', 14, 'middle', 400, '#475569'))
    return wrap('A generalised animal cell', 'A generalised animal cell showing the cell membrane, nucleus, mitochondria, rough endoplasmic reticulum, Golgi body, ribosomes, lysosomes and centrioles.', e)

def f3():
    e = []
    panels = [
        (36, 'Parenchyma', 'living cells with thin walls', 'thin cell wall', 'Stores food; carries out photosynthesis.'),
        (340, 'Collenchyma', 'unevenly thickened corners', 'unevenly thickened wall', 'Gives flexible support to young stems.'),
        (644, 'Sclerenchyma', 'thick lignified walls', 'thick lignified wall', 'Gives rigid support; dead at maturity.'),
    ]
    for x, name, sub, wall_label, note in panels:
        e.append(rect(x, 82, 280, 452, '#ffffff', '#cbd5e1', 2, 16))
        e.append(t(x + 140, 118, name, 19, 'middle', 700))
        e.append(t(x + 140, 142, sub, 13, 'middle', 400, '#64748b'))
        cells = [(x + 92, 196), (x + 188, 196), (x + 92, 286), (x + 188, 286)]
        for cx, cy in cells:
            w, h = 78, 70
            if name == 'Parenchyma':
                e.append(rect(cx - w / 2, cy - h / 2, w, h, '#dcfce7', '#15803d', 2.5, 16))
                e.append(ellipse(cx + 8, cy + 2, 20, 15, '#bae6fd', '#0369a1', 1.5))
                e.append(circle(cx - 20, cy - 16, 7, '#ffffff', '#7c3aed', 2))
            elif name == 'Collenchyma':
                e.append(rect(cx - w / 2, cy - h / 2, w, h, '#d9f99d', '#4d7c0f', 2.5, 14))
                for dx, dy in [(-30, -26), (30, -26), (-30, 26), (30, 26)]:
                    e.append(circle(cx + dx, cy + dy, 9, '#65a30d', '#3f6212', 2))
                e.append(circle(cx - 6, cy + 2, 7, '#ffffff', '#7c3aed', 2))
            else:
                e.append(rect(cx - w / 2, cy - h / 2, w, h, '#b45309', '#78350f', 3, 14))
                e.append(rect(cx - w / 2 + 16, cy - h / 2 + 16, w - 32, h - 32, '#fef3c7', '#92400e', 1.5, 8))
        anchor = (x + 62, 308) if name != 'Sclerenchyma' else (x + 50, 252)
        e.append(lab(anchor[0], anchor[1], x + 30, 390, wall_label, 'start', 15))
        e.append(t(x + 140, 456, note.split('; ')[0] + ('.' if ';' not in note else ';'), 13.5, 'middle', 400, '#475569'))
        if '; ' in note:
            e.append(t(x + 140, 480, note.split('; ')[1], 13.5, 'middle', 400, '#475569'))
    return wrap('Simple permanent tissues of a plant stem', 'Parenchyma with thin-walled living cells, collenchyma with unevenly thickened walls giving flexible support, and sclerenchyma with thick lignified walls giving rigid support.', e)

def f4():
    e = []
    cards = [(40, 88), (490, 88), (40, 335), (490, 335)]
    e.append(rect(cards[0][0], cards[0][1], 430, 224, '#ffffff', '#cbd5e1', 2, 16))
    e.append(t(cards[0][0] + 18, cards[0][1] + 32, 'Epithelial tissue', 18, weight=700))
    x, y = cards[0]
    for i in range(6):
        cx = x + 42 + i * 28
        e.append(rect(cx - 12, y + 66, 24, 66, '#fecaca', '#b91c1c', 2, 8))
        e.append(circle(cx, y + 100, 5, '#ffffff', '#b91c1c', 1.5))
    e.append(line(x + 22, y + 136, x + 206, y + 136, '#7c3aed', 5))
    e.append(lab(x + 120, y + 136, x + 44, y + 190, 'basement membrane', 'start', 14))
    e.append(t(x + 220, y + 86, 'Covers surfaces and', 14))
    e.append(t(x + 220, y + 108, 'lines cavities.', 14))
    e.append(t(x + 220, y + 140, 'Cells lie close together', 13.5, fill='#475569'))
    e.append(t(x + 220, y + 160, 'on a basement membrane.', 13.5, fill='#475569'))
    # Connective tissue: bone matrix and blood cells
    x, y = cards[1]
    e.append(rect(x, y, 430, 224, '#ffffff', '#cbd5e1', 2, 16))
    e.append(t(x + 18, y + 32, 'Connective tissue', 18, 700))
    e.append(rect(x + 30, y + 56, 170, 130, '#fde68a', '#a16207', 2.5, 24))
    for ox, oy in [(70, 90), (130, 86), (160, 130), (96, 148), (56, 138)]:
        e.append(ellipse(x + ox, y + oy, 15, 10, '#ffffff', '#a16207', 2))
        e.append(circle(x + ox, y + oy, 4, '#92400e', '#92400e', 1))
    for ox, oy in [(x + 212, y + 92), (x + 232, y + 110), (x + 216, y + 128)]:
        e.append(circle(ox, oy, 12, '#fecaca', '#b91c1c', 2))
    e.append(t(x + 252, y + 108, 'Red blood cells', 12.5, fill='#b91c1c'))
    e.append(t(x + 220, y + 150, 'Bone and blood are', 14))
    e.append(t(x + 220, y + 172, 'connective tissues.', 14))
    e.append(t(x + 30, y + 208, 'Cells are spread in a matrix (bone) or liquid (blood).', 13, fill='#475569'))
    # Muscular tissue: parallel fibres
    x, y = cards[2]
    e.append(rect(x, y, 430, 224, '#ffffff', '#cbd5e1', 2, 16))
    e.append(t(x + 18, y + 32, 'Muscular tissue', 18, 700))
    for i in range(5):
        fy = y + 66 + i * 26
        e.append(path(f'M {x + 34} {fy} L {x + 196} {fy - 6}', 'none', '#be123c', 13))
        e.append(path(f'M {x + 34} {fy} L {x + 196} {fy - 6}', 'none', '#fda4af', 9))
        for sx in range(60, 190, 26):
            e.append(line(x + sx, fy - 5, x + sx, fy + 5, '#be123c', 1.5))
        e.append(ellipse(x + 70 + i * 22, fy, 8, 4, '#7c3aed', '#5b21b6', 1.5))
    e.append(t(x + 216, y + 98, 'Long fibres contract', 14))
    e.append(t(x + 216, y + 120, 'to move body parts.', 14))
    e.append(t(x + 216, y + 156, 'Also found in the', 13.5, fill='#475569'))
    e.append(t(x + 216, y + 176, 'walls of organs.', 13.5, fill='#475569'))
    # Nervous tissue: neuron
    x, y = cards[3]
    e.append(rect(x, y, 430, 224, '#ffffff', '#cbd5e1', 2, 16))
    e.append(t(x + 18, y + 32, 'Nervous tissue', 18, 700))
    e.append(ellipse(x + 66, y + 106, 26, 20, '#ddd6fe', '#6d28d9', 2.5))
    e.append(circle(x + 66, y + 106, 8, '#8b5cf6', '#5b21b6', 2))
    for dx, dy in [(-48, -38), (-52, 6), (-40, 42)]:
        e.append(path(f'M {x + 66} {y + 106} L {x + 66 + dx} {y + 106 + dy}', 'none', '#6d28d9', 2.5))
    e.append(path(f'M {x + 92} {y + 108} C {x + 130} {y + 100}, {x + 150} {y + 110}, {x + 196} {y + 104}', 'none', '#6d28d9', 5))
    for dy in [-14, 0, 14]:
        e.append(line(x + 196, y + 104, x + 214, y + 104 + dy, '#6d28d9', 2.5))
    e.append(t(x + 222, y + 96, 'Neurons carry', 14))
    e.append(t(x + 222, y + 118, 'nerve impulses.', 14))
    e.append(t(x + 222, y + 156, 'Found in the brain,', 13.5, fill='#475569'))
    e.append(t(x + 222, y + 176, 'spinal cord and nerves.', 13.5, fill='#475569'))
    return wrap('The four main animal tissues', 'Epithelial tissue covering a surface and lining a cavity, connective tissue such as bone or blood beneath it, muscular tissue made of fibres, and nervous tissue made of neurons carrying impulses.', e)

save('icse-9-the-cell-1.svg', f1())
save('icse-9-the-cell-2.svg', f2())
save('icse-9-tissues-1.svg', f3())
save('icse-9-tissues-2.svg', f4())
print('ok cell tissues')
