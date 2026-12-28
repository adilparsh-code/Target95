import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def cell3(cx, top, inset, vac, gap=False):
    out = []
    x, y, w, h = cx - 100, top, 200, 170
    out.append(rect(x, y, w, h, '#dcfce7', '#15803d', 5, 26))
    if gap:
        out.append(rect(x + inset, y + inset, w - 2 * inset, h - 2 * inset, '#fef9c3', '#a16207', 1.5, 18, ' stroke-dasharray="5 4"'))
    px, py, pw, ph = x + inset, y + inset, w - 2 * inset, h - 2 * inset
    out.append(rect(px, py, pw, ph, '#bbf7d0', '#166534', 2.5, 18))
    out.append(ellipse(px + pw / 2 + 10, py + ph / 2 + 6, vac[0], vac[1], '#bae6fd', '#0369a1', 2.5))
    out.append(circle(px + 24, py + 24, 12, '#ffffff', '#7c3aed', 2.5))
    return out

def a1():
    e = []
    e.append(rect(120, 160, 740, 320, '#dcfce7', '#15803d', 4, 26))
    # root hair and layers
    e.append(rect(30, 288, 110, 46, '#dcfce7', '#15803d', 4, 22))
    e.append(rect(120, 160, 42, 320, '#bbf7d0', '#15803d', 2, 0))
    e.append(rect(500, 160, 40, 320, '#fef3c7', '#15803d', 2, 0))
    e.append(path('M 520 162 C 512 220, 528 260, 520 320 C 512 380, 528 420, 520 478', 'none', '#dc2626', 6))
    e.append(rect(540, 160, 34, 320, '#d9f99d', '#15803d', 2, 0))
    e.append(rect(592, 215, 104, 200, '#fecaca', '#b91c1c', 3.5, 16))
    e.append(rect(724, 215, 110, 200, '#fecaca', '#b91c1c', 3.5, 16))
    for sx in [618, 648, 678]:
        e.append(path(f'M {sx} 232 C {sx - 12} 260, {sx + 12} 290, {sx} 318 C {sx - 12} 346, {sx + 12} 376, {sx} 398', 'none', '#b91c1c', 2))
    for sx in [752, 782, 812]:
        e.append(path(f'M {sx} 232 C {sx - 12} 260, {sx + 12} 290, {sx} 318 C {sx - 12} 346, {sx + 12} 376, {sx} 398', 'none', '#b91c1c', 2))
    # cortex cells
    for col in range(4):
        for row in range(3):
            e.append(rect(175 + col * 82, 180 + row * 100, 74, 82, '#f0fdf4', '#15803d', 2, 10))
    # soil water and pathway arrows
    for sx, sy in [(52, 210), (76, 345), (48, 390)]:
        e.append(circle(sx, sy, 9, '#93c5fd', '#2563eb', 1.5))
    e.append(arr(78, 312, 150, 312, '#2563eb', 4))
    e.append(arr(205, 312, 452, 312, '#2563eb', 4))
    e.append(arr(548, 312, 590, 312, '#2563eb', 4))
    # labels
    e.append(lab(70, 288, 60, 112, 'root hair', 'start'))
    e.append(lab(300, 200, 270, 118, 'cortex', 'middle'))
    e.append(lab(520, 190, 505, 114, 'Casparian strip', 'middle'))
    e.append(t(505, 134, '(endodermis)', 12, 'middle', 600))
    e.append(lab(654, 250, 770, 114, 'xylem vessel', 'middle'))
    e.append(t(480, 516, 'Water pathway inward: soil → root hair → cortex → endodermis → pericycle → xylem vessel.', 15, 'middle', 600, '#1d4ed8'))
    e.append(t(480, 550, 'The root hair increases the surface area for absorption. Most water passes through the cortex.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 574, 'The Casparian strip forces water through the endodermal cells into the pericycle and then into the xylem.', 13, 'middle', 400, '#475569'))
    return wrap('Longitudinal section of a root tip region', 'Path of water: soil solution to root hair, cortex parenchyma, endodermis with Casparian strip, pericycle and xylem vessel.', e)

def a2():
    e = []
    for cx, title, note in [(170, 'Turgid', 'in pure water (hypotonic)'), (480, 'Flaccid', 'in equal concentration (isotonic)'), (790, 'Plasmolysed', 'in hypertonic solution')]:
        e.append(t(cx, 142, title, 20, 'middle', 700))
        e.append(t(cx, 366, note, 13.5, 'middle', 400, '#475569'))
    e += cell3(170, 165, 6, (64, 46))
    e += cell3(480, 165, 10, (48, 36))
    e += cell3(790, 165, 42, (28, 24), gap=True)
    # protoplasm retracts inside the plasmolysed cell
    e.append(lab(724, 255, 930, 100, 'protoplasm retracts from the wall', 'end', 15))
    e.append(arr(276, 250, 372, 250, '#64748b', 4))
    e.append(arr(586, 250, 682, 250, '#64748b', 4))
    e.append(arr(800, 414, 180, 414, '#2563eb', 4))
    e.append(t(480, 442, 'reversible in water: the plasmolysed cell returns to the turgid state', 14.5, 'middle', 700, '#1d4ed8'))
    e.append(t(480, 500, 'Plasmolysis: in a hypertonic solution water leaves the cell by osmosis and the protoplasm shrinks away from the cell wall.', 13.5, 'middle', 400, '#475569'))
    e.append(t(480, 528, 'Deplasmolysis: when the cell is placed in pure water, water enters again and the protoplasm fills the cell.', 13.5, 'middle', 400, '#475569'))
    return wrap('Plasmolysis and deplasmolysis', 'Turgid cell in pure water, flaccid cell in equal concentration, and plasmolysed cell in hypertonic solution with the protoplasm retracted from the wall; the change is reversible in water.', e)

def chrom_x(cx, cy, c, s=1.0):
    return [line(cx - 11 * s, cy - 16 * s, cx + 11 * s, cy + 16 * s, c, 7),
            line(cx + 11 * s, cy - 16 * s, cx - 11 * s, cy + 16 * s, c, 7)]

def chrom_v(cx, cy, c, rot=0):
    if rot == 0:
        return [path(f'M {cx - 12} {cy + 16} L {cx} {cy - 12} L {cx + 12} {cy + 16}', 'none', c, 6)]
    return [path(f'M {cx - 12} {cy - 16} L {cx} {cy + 12} L {cx + 12} {cy - 16}', 'none', c, 6)]

def c1():
    e = []
    cards = ['Prophase', 'Metaphase', 'Anaphase', 'Telophase']
    for i, title in enumerate(cards):
        x = 58 + i * 214
        cx, cy = x + 100, 232
        e.append(rect(x, 86, 200, 410, '#ffffff', '#cbd5e1', 2, 16))
        e.append(t(cx, 120, title, 19, 'middle', 700))
        if i == 0:
            e.append(circle(cx, cy, 62, '#f0f9ff', '#0369a1', 3))
            e.append(circle(cx, cy, 40, 'none', '#0369a1', 2, ' stroke-dasharray="6 5"'))
            e += chrom_x(cx - 16, cy - 14, '#dc2626', 0.7)
            e += chrom_x(cx + 16, cy + 10, '#1d4ed8', 0.7)
            e += chrom_x(cx + 14, cy - 18, '#dc2626', 0.55)
            e.append(t(cx, 340, 'chromosomes condense;', 13, 'middle', 400, '#475569'))
            e.append(t(cx, 360, 'the spindle starts to form.', 13, 'middle', 400, '#475569'))
        elif i == 1:
            e.append(circle(cx, cy, 62, '#f0f9ff', '#0369a1', 3))
            for dy in [-36, -18, 0, 18, 36]:
                e.append(line(cx - 56, cy, cx + 56, cy + dy, '#94a3b8', 1.2))
                e.append(line(cx + 56, cy, cx - 56, cy + dy, '#94a3b8', 1.2))
            e.append(line(cx, cy - 56, cx, cy + 56, '#0369a1', 2, ' stroke-dasharray="6 5"'))
            for dy in [-30, 0, 30]:
                e += chrom_x(cx, cy + dy, '#dc2626' if dy != 0 else '#1d4ed8', 0.7)
            e.append(lab(cx, cy - 48, cx + 2, 168, 'metaphase plate', 'middle', 14))
            e.append(t(cx, 346, 'chromosomes line up on', 13, 'middle', 400, '#475569'))
            e.append(t(cx, 366, 'the equator of the cell.', 13, 'middle', 400, '#475569'))
        elif i == 2:
            e.append(ellipse(cx, cy, 64, 54, '#f0f9ff', '#0369a1', 3))
            for dy in [-26, 0, 26]:
                e.append(line(cx - 56, cy, cx - 34, cy + dy, '#94a3b8', 1.2))
                e.append(line(cx + 56, cy, cx + 34, cy + dy, '#94a3b8', 1.2))
                e += chrom_v(cx - 36, cy + dy, '#dc2626', 180)
                e += chrom_v(cx + 36, cy + dy, '#1d4ed8', 180)
            e.append(t(cx, 346, 'chromatids are pulled', 13, 'middle', 400, '#475569'))
            e.append(t(cx, 366, 'to opposite poles.', 13, 'middle', 400, '#475569'))
        else:
            e.append(path(f'M {cx - 62} {cy} C {cx - 62} {cy - 48}, {cx - 26} {cy - 50}, {cx - 12} {cy - 30} C {cx - 2} {cy - 38}, {cx + 2} {cy - 38}, {cx + 12} {cy - 30} C {cx + 26} {cy - 50}, {cx + 62} {cy - 48}, {cx + 62} {cy} C {cx + 62} {cy + 48}, {cx + 26} {cy + 50}, {cx + 12} {cy + 30} C {cx + 2} {cy + 38}, {cx - 2} {cy + 38}, {cx - 12} {cy + 30} C {cx - 26} {cy + 50}, {cx - 62} {cy + 48}, {cx - 62} {cy} Z', '#f0f9ff', '#0369a1', 3))
            for sx in [-32, 32]:
                e.append(circle(cx + sx, cy, 24, 'none', '#0369a1', 2, ' stroke-dasharray="5 4"'))
                e += chrom_x(cx + sx - 8, cy - 8, '#dc2626', 0.45)
                e += chrom_x(cx + sx + 8, cy + 8, '#1d4ed8', 0.45)
            e.append(lab(cx, cy - 34, cx - 4, 168, 'two daughter nuclei', 'middle', 14))
            e.append(lab(cx, cy + 30, cx, 392, 'cleavage furrow', 'middle', 14))
            e.append(t(cx, 452, 'nuclei re-form; cytokinesis', 13, 'middle', 400, '#475569'))
            e.append(t(cx, 472, 'splits the cell into two.', 13, 'middle', 400, '#475569'))
        if i < 3:
            e.append(arr(x + 201, 232, x + 213, 232, '#475569', 3))
    e.append(t(480, 545, 'Mitosis: one diploid cell divides once to give two genetically identical diploid daughter cells.', 14, 'middle', 600, '#334155'))
    return wrap('Stages of mitosis', 'Four stages of mitosis: prophase, metaphase with the metaphase plate, anaphase, and telophase with the cleavage furrow forming two daughter nuclei.', e)

def c2():
    e = []
    cards = ['Homologue pairing', 'Meiosis I', 'Meiosis II', 'Four haploid cells']
    for i, title in enumerate(cards):
        x = 58 + i * 214
        cx, cy = x + 100, 232
        e.append(rect(x, 86, 200, 410, '#ffffff', '#cbd5e1', 2, 16))
        e.append(t(cx, 120, title, 16.5, 'middle', 700))
        if i == 0:
            e.append(circle(cx, cy, 64, '#f0f9ff', '#0369a1', 3))
            e += chrom_x(cx - 32, cy - 18, '#dc2626', 0.72)
            e += chrom_x(cx - 8, cy - 18, '#1d4ed8', 0.72)
            e += chrom_x(cx + 10, cy + 18, '#dc2626', 0.72)
            e += chrom_x(cx + 34, cy + 18, '#1d4ed8', 0.72)
            e.append(circle(cx - 20, cy - 26, 8, 'none', '#b45309', 2.5))
            e.append(t(cx, 340, 'homologues pair up;', 13, 'middle', 400, '#475569'))
            e.append(t(cx, 360, 'crossing over exchanges', 13, 'middle', 400, '#475569'))
            e.append(t(cx, 380, 'segments between them.', 13, 'middle', 400, '#475569'))
        elif i == 1:
            e.append(ellipse(cx, cy, 60, 64, '#f0f9ff', '#0369a1', 3))
            e.append(path(f'M {cx} {cy - 58} C {cx - 20} {cy - 8}, {cx - 20} {cy + 8}, {cx} {cy + 58}', 'none', '#94a3b8', 2))
            e += chrom_x(cx - 22, cy - 28, '#dc2626', 0.65)
            e += chrom_x(cx + 22, cy - 28, '#1d4ed8', 0.65)
            e += chrom_x(cx - 22, cy + 28, '#dc2626', 0.65)
            e += chrom_x(cx + 22, cy + 28, '#1d4ed8', 0.65)
            e.append(t(cx, 340, 'homologues separate:', 13, 'middle', 400, '#475569'))
            e.append(t(cx, 360, 'the chromosome number', 13, 'middle', 400, '#475569'))
            e.append(t(cx, 380, 'is halved (2n → n).', 13, 'middle', 400, '#475569'))
        elif i == 2:
            for sx in [-44, 44]:
                e.append(circle(cx + sx, cy, 40, '#f0f9ff', '#0369a1', 3))
                e.append(line(cx + sx, cy - 10, cx + sx, cy + 10, '#94a3b8', 2))
                e += chrom_v(cx + sx - 10, cy - 22, '#dc2626')
                e += chrom_v(cx + sx + 10, cy - 22, '#1d4ed8')
                e += chrom_v(cx + sx - 10, cy + 22, '#dc2626', 180)
                e += chrom_v(cx + sx + 10, cy + 22, '#1d4ed8', 180)
            e.append(t(cx, 340, 'chromatids separate', 13, 'middle', 400, '#475569'))
            e.append(t(cx, 360, 'as in mitosis.', 13, 'middle', 400, '#475569'))
        else:
            for sx, sy in [(-36, -34), (36, -34), (-36, 34), (36, 34)]:
                e.append(circle(cx + sx, cy + sy, 26, '#f0f9ff', '#0369a1', 2.5))
                e += chrom_v(cx + sx - 8, cy + sy, '#dc2626', 0)
                e += chrom_v(cx + sx + 8, cy + sy, '#1d4ed8', 0)
            e.append(t(cx, 340, 'four haploid cells, each', 13, 'middle', 400, '#475569'))
            e.append(t(cx, 360, 'with half the chromosomes.', 13, 'middle', 400, '#475569'))
        if i < 3:
            e.append(arr(x + 201, 232, x + 213, 232, '#475569', 3))
    e.append(t(480, 545, 'Meiosis: two divisions give four haploid cells. Crossing over in Meiosis I increases variation.', 14, 'middle', 600, '#334155'))
    return wrap('Meiosis I and II', 'Meiosis I: homologues pair during crossing over and separate at metaphase I, halving the chromosome number. Meiosis II: chromatids separate as in mitosis, giving four haploid cells.', e)

save('icse-10-absorption-by-roots-1.svg', a1())
save('icse-10-absorption-by-roots-2.svg', a2())
save('icse-10-cell-cycle-and-cell-division-1.svg', c1())
save('icse-10-cell-cycle-and-cell-division-2.svg', c2())
print('ok c10 a')
