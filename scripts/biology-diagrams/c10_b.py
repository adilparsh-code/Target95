import sys, pathlib, math
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def p1():
    e = []
    # pot and shoot bending toward the light on the right
    e.append(poly([(350, 445), (470, 445), (456, 535), (364, 535)], '#d97706', '#92400e', 3))
    e.append(rect(342, 432, 136, 20, '#b45309', '#78350f', 3, 6))
    stem = 'M 410 432 C 398 340, 408 262, 478 186'
    e.append(path(stem, 'none', '#166534', 14))
    e.append(path(stem, 'none', '#4ade80', 9))
    # leaves at the tip
    e.append(path('M 480 186 Q 500 150 534 158 Q 520 186 480 186 Z', '#4ade80', '#15803d', 2.5))
    e.append(path('M 478 186 Q 452 152 420 162 Q 438 190 478 186 Z', '#4ade80', '#15803d', 2.5))
    # auxin dots concentrated on the shaded (left) side
    for sx, sy in [(410, 400), (404, 370), (402, 340), (404, 310), (410, 282), (420, 256)]:
        e.append(circle(sx, sy, 5, '#f59e0b', '#92400e', 1.5))
    for sx, sy in [(438, 404), (436, 372), (438, 342), (444, 312)]:
        e.append(circle(sx, sy, 3.5, '#fbbf24', '#92400e', 1))
    # sun on the right
    e.append(circle(820, 140, 36, '#fde047', '#d97706', 3))
    for i in range(8):
        a = i * math.pi / 4
        e.append(line(round(820 + 46 * math.cos(a), 1), round(140 + 46 * math.sin(a), 1), round(820 + 64 * math.cos(a), 1), round(140 + 64 * math.sin(a), 1), '#d97706', 4))
    for ay in [180, 215, 250]:
        e.append(arr(770, ay, 600, ay + 34, '#d97706', 4))
    e.append(t(825, 330, 'light from one side', 15, 'middle', 700, '#b45309'))
    # faster elongation on shaded side
    e.append(arr2(390, 350, 400, 286, '#b45309', 4))
    e.append(arr2(462, 356, 452, 300, '#1d4ed8', 4))
    e.append(lab(398, 300, 230, 455, 'auxin moves to the shaded side', 'middle', 15))
    e.append(lab(392, 352, 180, 508, 'faster elongation on shaded side', 'middle', 15))
    e.append(lab(470, 320, 700, 448, 'slower elongation on lit side', 'start', 15))
    e.append(lab(498, 190, 600, 124, 'bend toward light', 'start', 16))
    e.append(t(480, 578, 'Auxin collects on the shaded side. Cells there elongate more, so the shoot bends toward the light.', 13.5, 'middle', 400, '#475569'))
    return wrap('Phototropism of a shoot tip', 'Under unilateral light, auxin moves to the shaded side. The higher auxin concentration makes shaded-side cells elongate faster, so the shoot bends toward the light.', e)

def p2():
    e = []
    cols = [
        ('PROMOTER', '#dcfce7', '#16a34a', '#166534', 'Auxin', '', 'auxin: elongate', ['Promotes cell', 'elongation in shoots', 'and roots.']),
        ('PROMOTER', '#dcfce7', '#16a34a', '#166534', 'Gibberellin', '', 'gibberellin: elongate / grow', ['Elongates internodes;', 'promotes seed', 'germination.']),
        ('PROMOTER', '#dcfce7', '#16a34a', '#166534', 'Cytokinin', '', 'cytokinin: divide', ['Promotes cell division', 'and shoot formation.']),
        ('INHIBITOR', '#ffe4e6', '#e11d48', '#9f1239', 'Abscisic acid', '(ABA)', 'ABA: inhibit / close', ['Inhibits growth;', 'causes dormancy;', 'closes stomata.']),
        ('RIPENER', '#fef3c7', '#d97706', '#92400e', 'Ethylene', '', 'ethylene: ripen', ['Promotes ripening', 'of fruits and', 'leaf fall.']),
    ]
    for i, (cat, bg, border, dark, name, sub, foot, effect) in enumerate(cols):
        x = 32 + i * 182
        cx = x + 84
        e.append(rect(x, 96, 168, 420, '#ffffff', border, 2.5, 16))
        e.append(rect(x, 96, 168, 36, bg, border, 2, 16))
        e.append(t(cx, 120, cat, 12.5, 'middle', 800, dark))
        e.append(t(cx, 166, name, 19, 'middle', 700))
        if sub:
            e.append(t(cx, 188, sub, 15, 'middle', 600, '#475569'))
        cy = 262
        if i == 0:
            e.append(path(f'M {cx} 306 C {cx - 8} 280, {cx + 8} 250, {cx + 18} 222', 'none', '#16a34a', 6))
            e.append(arrow_head := path(f'M {cx + 18} 222 l -14 4 l 10 10 z', '#16a34a', '#166534', 1.5))
            e.append(path(f'M {cx - 14} 306 C {cx - 22} 280, {cx - 6} 250, {cx + 4} 228', 'none', '#86efac', 5))
        elif i == 1:
            e.append(line(cx, 306, cx, 220, '#16a34a', 6))
            for ly in [280, 252]:
                e.append(ellipse(cx - 16, ly, 15, 8, '#86efac', '#15803d', 2))
                e.append(ellipse(cx + 16, ly, 15, 8, '#86efac', '#15803d', 2))
            e.append(arr2(cx + 26, 298, cx + 26, 224, '#b45309', 3))
        elif i == 2:
            e.append(circle(cx - 22, cy, 30, '#dcfce7', '#15803d', 2.5))
            e.append(circle(cx + 22, cy, 30, '#dcfce7', '#15803d', 2.5))
            e.append(circle(cx - 22, cy, 11, '#7c3aed', '#5b21b6', 2))
            e.append(circle(cx + 22, cy, 11, '#7c3aed', '#5b21b6', 2))
        elif i == 3:
            e.append(ellipse(cx, cy - 14, 40, 22, '#bbf7d0', '#15803d', 2.5))
            e.append(line(cx, cy + 8, cx, cy + 48, '#15803d', 5))
            e.append(ellipse(cx - 18, cy + 30, 14, 8, '#86efac', '#15803d', 2, f' transform="rotate(30 {cx - 18} {cy + 30})"'))
            e.append(ellipse(cx + 18, cy + 30, 14, 8, '#fecaca', '#b91c1c', 2, f' transform="rotate(-30 {cx + 18} {cy + 30})"'))
            e.append(t(cx, cy - 8, 'stoma closed', 11, 'middle', 700, '#166534'))
        else:
            e.append(circle(cx, cy + 6, 34, '#fdba74', '#c2410c', 2.5))
            e.append(line(cx, cy - 28, cx + 6, cy - 44, '#92400e', 4))
            e.append(ellipse(cx + 22, cy - 44, 14, 8, '#86efac', '#15803d', 2, f' transform="rotate(-20 {cx + 22} {cy - 44})"'))
            e.append(arr(cx - 46, cy, cx - 30, cy, '#c2410c', 3))
        y0 = 352
        for j, line_text in enumerate(effect):
            e.append(t(cx, y0 + j * 22, line_text, 13, 'middle', 400, '#475569'))
        e.append(rect(x + 10, 452, 148, 46, bg, border, 1.5, 10))
        parts = [p.strip() for p in foot.split(': ')]
        e.append(t(cx, 472, parts[0], 13, 'middle', 700, dark))
        e.append(t(cx, 490, parts[1], 13.5, 'middle', 700, dark))
    e.append(t(480, 556, 'Green cards: promoters that increase growth. Rose card: inhibitor that slows growth. Amber card: ripener.', 13.5, 'middle', 400, '#475569'))
    return wrap('Hormone effects summary', 'Plant hormones: auxin elongates cells, gibberellin elongates internodes and promotes germination, cytokinin promotes cell division, abscisic acid inhibits growth and closes stomata, and ethylene ripens fruit.', e)

def h1():
    e = []
    e.append(rect(272, 176, 436, 356, '#fecaca', '#b91c1c', 5, 44))
    e.append(rect(300, 198, 160, 114, '#dbeafe', '#1d4ed8', 3, 14))
    e.append(rect(300, 326, 160, 170, '#dbeafe', '#1d4ed8', 3, 14))
    e.append(rect(510, 198, 160, 114, '#fee2e2', '#b91c1c', 3, 14))
    e.append(rect(510, 326, 160, 178, '#fee2e2', '#b91c1c', 10, 14))
    e.append(t(380, 244, 'Right atrium', 17, 'middle', 700, '#1e3a8a'))
    e.append(t(380, 268, '(deoxygenated)', 13, 'middle', 600, '#1e40af'))
    e.append(t(380, 386, 'Right ventricle', 17, 'middle', 700, '#1e3a8a'))
    e.append(t(380, 410, '(deoxygenated)', 13, 'middle', 600, '#1e40af'))
    e.append(t(590, 244, 'Left atrium', 17, 'middle', 700, '#991b1b'))
    e.append(t(590, 268, '(oxygenated)', 13, 'middle', 600, '#b91c1c'))
    e.append(t(590, 386, 'Left ventricle', 17, 'middle', 700, '#991b1b'))
    e.append(t(590, 410, '(oxygenated)', 13, 'middle', 600, '#b91c1c'))
    e.append(t(590, 434, 'thick wall', 13, 'middle', 700, '#991b1b'))
    # valves between atria and ventricles
    for vx in [380, 590]:
        e.append(poly([(vx - 26, 314), (vx - 14, 336), (vx - 2, 314)], '#fde68a', '#a16207', 2))
        e.append(poly([(vx + 2, 314), (vx + 14, 336), (vx + 26, 314)], '#fde68a', '#a16207', 2))
    e.append(t(380, 470, 'AV valve', 12.5, 'middle', 600, '#78350f'))
    e.append(t(590, 470, 'AV valve', 12.5, 'middle', 600, '#78350f'))
    # vessels
    e.append(arr(170, 126, 332, 196, '#2563eb', 6))
    e.append(t(166, 108, 'vena cava', 17, 'start', 700, '#1e3a8a'))
    e.append(arr(300, 452, 150, 452, '#2563eb', 6))
    e.append(t(140, 492, 'pulmonary artery', 17, 'start', 700, '#1e3a8a'))
    e.append(arr(792, 126, 640, 196, '#dc2626', 6))
    e.append(t(794, 108, 'pulmonary vein', 17, 'start', 700, '#991b1b'))
    e.append(line(668, 396, 764, 396, '#dc2626', 14))
    e.append(line(764, 396, 764, 300, '#dc2626', 14))
    e.append(arr(764, 310, 764, 212, '#dc2626', 6))
    e.append(t(790, 250, 'aorta', 17, 'start', 700, '#991b1b'))
    e.append(t(480, 556, 'Blood flow: vena cava → right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein', 13, 'middle', 400, '#475569'))
    e.append(t(480, 578, '→ left atrium → left ventricle → aorta. The left ventricle has the thickest wall.', 13, 'middle', 400, '#475569'))
    return wrap('Sectional view of the human heart', 'Sectional view of the human heart with the right atrium and ventricle (deoxygenated), left atrium and ventricle (oxygenated, thick wall), vena cava, pulmonary artery, pulmonary veins and aorta.', e)

def h2():
    e = []
    cards = [
        (36, 'Artery', 'artery thick wall', '#fecaca', '#b91c1c', 'thick', ['Thick elastic wall.', 'Narrow lumen.', 'Carries blood at high pressure', 'away from the heart.']),
        (340, 'Vein', 'vein with valve', '#dbeafe', '#1d4ed8', 'thin', ['Thin wall.', 'Wide lumen.', 'Valves stop backflow.', 'Carries blood at low pressure', 'back to the heart.']),
        (644, 'Capillary', 'capillary thin wall', '#dcfce7', '#15803d', 'cap', ['Wall is one cell thick.', 'Connects arterioles to venules.', 'Materials are exchanged', 'with the tissues.']),
    ]
    for x, name, foot, bg, bc, kind, lines in cards:
        cx = x + 140
        e.append(rect(x, 96, 280, 420, '#ffffff', '#cbd5e1', 2, 16))
        e.append(t(cx, 134, name, 21, 'middle', 700))
        cy = 236
        if kind == 'thick':
            e.append(circle(cx, cy, 68, bg, bc, 5))
            e.append(circle(cx, cy, 30, '#ffffff', bc, 3))
            e.append(t(cx, cy + 5, 'narrow', 12.5, 'middle', 600, '#b91c1c'))
        elif kind == 'thin':
            e.append(circle(cx, cy, 68, bg, bc, 5))
            e.append(circle(cx, cy, 54, '#ffffff', bc, 2.5))
            e.append(path(f'M {cx - 54} {cy} Q {cx - 26} {cy - 22} {cx} {cy}', '#fdba74', '#b45309', 3))
            e.append(path(f'M {cx + 54} {cy} Q {cx + 26} {cy - 22} {cx} {cy}', '#fdba74', '#b45309', 3))
            e.append(path(f'M {cx - 54} {cy} Q {cx - 26} {cy + 22} {cx} {cy}', '#fdba74', '#b45309', 3))
            e.append(path(f'M {cx + 54} {cy} Q {cx + 26} {cy + 22} {cx} {cy}', '#fdba74', '#b45309', 3))
            e.append(t(cx + 4, cy + 4, 'valve', 12, 'middle', 700, '#92400e'))
        else:
            e.append(circle(cx, cy, 26, bg, bc, 5))
            e.append(circle(cx, cy, 17, '#ffffff', bc, 2))
            e.append(circle(cx, cy, 9, '#fecaca', '#b91c1c', 2))
        e.append(rect(x + 22, 336, 236, 36, bg, bc, 1.5, 18))
        e.append(t(cx, 360, foot, 15, 'middle', 700, '#0f172a'))
        y0 = 404
        for j, line_text in enumerate(lines):
            e.append(t(cx, y0 + j * 21, line_text, 13.5, 'middle', 400, '#475569'))
    e.append(t(480, 552, 'Arteries carry blood away from the heart; veins carry blood back; capillaries are the site of exchange.', 13.5, 'middle', 400, '#475569'))
    return wrap('Blood vessel comparison', 'Comparison of an artery with a thick elastic wall and narrow lumen, a vein with a thin wall, wide lumen and valves, and a capillary with a one-cell-thick wall.', e)

save('icse-10-chemical-coordination-in-plants-1.svg', p1())
save('icse-10-chemical-coordination-in-plants-2.svg', p2())
save('icse-10-circulatory-system-1.svg', h1())
save('icse-10-circulatory-system-2.svg', h2())
print('ok c10 b')
