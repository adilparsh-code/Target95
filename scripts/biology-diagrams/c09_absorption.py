import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def cell(cx, top, wall=True, inset=10, vac=(60, 46), prot='#bbf7d0', gap=False):
    out = []
    x, y, w, h = cx - 100, top, 200, 180
    out.append(rect(x, y, w, h, '#dcfce7', '#15803d', 5, 26))
    if gap:
        out.append(rect(x + inset, y + inset, w - 2 * inset, h - 2 * inset, '#fef9c3', '#a16207', 1.5, 20, ' stroke-dasharray="5 4"'))
    px, py, pw, ph = x + inset, y + inset, w - 2 * inset, h - 2 * inset
    out.append(rect(px, py, pw, ph, prot, '#166534', 2.5, 20))
    mx, my = px + pw / 2, py + ph / 2
    out.append(ellipse(mx + 12, my + 8, vac[0], vac[1], '#bae6fd', '#0369a1', 2.5))
    out.append(circle(px + 26, py + 26, 13, '#ffffff', '#7c3aed', 2.5))
    return out

def f1():
    e = []
    for cx, title, note in [(170, 'Turgid', 'in dilute solution'), (480, 'Flaccid', 'in equal concentration'), (790, 'Plasmolysed', 'in concentrated solution')]:
        e.append(t(cx, 175, title, 20, 'middle', 700))
        e.append(t(cx, 450, note, 14, 'middle', 400, '#475569'))
    e += cell(170, 200, inset=6, vac=(64, 48))
    e += cell(480, 200, inset=10, vac=(48, 38), prot='#d1fae5')
    e += cell(790, 200, inset=42, vac=(30, 26), prot='#d1fae5', gap=True)
    # protoplast pulled away: draw dashed lines inside shrunken cell
    e.append(lab(76, 384, 150, 505, 'cell wall', 'end'))
    e.append(lab(256, 384, 300, 555, 'cell membrane', 'end'))
    e.append(lab(184, 340, 380, 505, 'vacuole', 'start'))
    e.append(lab(700, 250, 640, 118, 'protoplast pulls away from wall', 'start', 16))
    e.append(t(480, 585, 'Water moves in by osmosis: cell swells and becomes turgid; water loss makes it flaccid or plasmolysed.', 14, 'middle', 400, '#475569'))
    return wrap('A plant cell and its water relations', 'Three plant cells: turgid in dilute solution with the protoplast pressing on the wall, flaccid at equilibrium, and plasmolysed in concentrated solution with the protoplast pulled away from the wall.', e)

def f2():
    e = []
    e.append(rect(30, 125, 900, 410, '#f5e8d3', '#d6bfa0', 2, 18))
    # root body (epidermal cell) on the right
    e.append(rect(560, 200, 180, 280, '#dcfce7', '#15803d', 5, 18))
    e.append(rect(575, 215, 150, 250, '#bbf7d0', '#166534', 2.5, 12))
    # root hair tube
    e.append(path('M 560 330 C 470 325, 360 330, 250 340 C 240 341, 240 361, 250 362 C 360 372, 470 377, 560 372 Z', '#dcfce7', '#15803d', 5))
    e.append(path('M 560 340 C 470 337, 360 342, 262 350 C 258 351, 258 353, 262 354 C 360 360, 470 366, 560 364', 'none', '#166534', 2))
    e.append(ellipse(650, 360, 56, 88, '#bae6fd', '#0369a1', 2.5))
    e.append(circle(618, 245, 16, '#ffffff', '#7c3aed', 2.5))
    for sx, sy, r in [(90, 250, 15), (140, 460, 18), (80, 420, 12), (190, 480, 14), (330, 480, 16), (420, 470, 12), (470, 200, 15), (300, 200, 13), (120, 180, 14), (390, 165, 12), (840, 420, 16), (860, 250, 13)]:
        e.append(circle(sx, sy, r, '#e7d3b5', '#b08b5e', 1.5))
    for dx, dy in [(150, 390), (185, 385), (220, 380)]:
        e.append(arr(dx, dy, dx + 52, dy - 2, '#2563eb', 3.5))
    # soil water droplets
    for sx, sy in [(200, 250), (240, 440), (430, 230)]:
        e.append(path(f'M {sx} {sy - 10} C {sx - 8} {sy}, {sx - 8} {sy + 8}, {sx} {sy + 8} C {sx + 8} {sy + 8}, {sx + 8} {sy}, {sx} {sy - 10} Z', '#93c5fd', '#2563eb', 1.5))
    e.append(lab(300, 342, 250, 168, 'root hair', 'end'))
    e.append(lab(561, 225, 770, 160, 'cell wall', 'start'))
    e.append(lab(578, 300, 770, 225, 'cell membrane', 'start'))
    e.append(lab(706, 400, 930, 320, 'vacuole (concentrated cell sap)', 'end', 16))
    e.append(lab(195, 420, 250, 560, 'soil water (dilute)', 'end', 16))
    e.append(lab(255, 378, 260, 95, 'water enters by osmosis', 'end', 17))
    return wrap('Absorption by a root hair', 'A root hair cell with a concentrated vacuole absorbing water from the soil by osmosis, showing the cell wall and cell membrane.', e)

save('icse-9-absorption-by-roots-1.svg', f1())
save('icse-9-absorption-by-roots-2.svg', f2())
print('ok absorption')
