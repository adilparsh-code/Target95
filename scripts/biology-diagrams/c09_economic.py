import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def card(x, y, w, h, fill='#ffffff'):
    return rect(x, y, w, h, fill, '#cbd5e1', 2, 16)

def yoghurt(cx, cy):
    return [poly([(cx - 28, cy - 26), (cx + 28, cy - 26), (cx + 20, cy + 32), (cx - 20, cy + 32)], '#ffffff', '#0369a1', 2.5),
            ellipse(cx, cy - 26, 28, 8, '#fef3c7', '#0369a1', 2.5),
            line(cx + 14, cy - 38, cx + 30, cy - 8, '#64748b', 3),
            circle(cx - 8, cy + 4, 3, '#0369a1', '#0369a1', 1), circle(cx + 6, cy + 12, 3, '#0369a1', '#0369a1', 1),
            circle(cx + 2, cy - 4, 3, '#0369a1', '#0369a1', 1), circle(cx - 4, cy + 16, 3, '#0369a1', '#0369a1', 1)]

def rhizobium(cx, cy):
    return [path(f'M {cx-44} {cy-10} C {cx-18} {cy+6}, {cx-6} {cy+26}, {cx+44} {cy+8}', 'none', '#a16207', 7),
            path(f'M {cx-38} {cy-4} L {cx-48} {cy-26} M {cx-22} {cy+4} L {cx-24} {cy-36} M {cx-4} {cy+16} L {cx-2} {cy-28}', 'none', '#a16207', 4),
            circle(cx - 30, cy - 14, 8, '#fbcfe8', '#be185d', 2), circle(cx - 4, cy - 8, 9, '#fbcfe8', '#be185d', 2),
            circle(cx + 24, cy + 2, 8, '#fbcfe8', '#be185d', 2), circle(cx - 40, cy + 6, 4, '#a16207', '#a16207', 1)]

def mushroom(cx, cy):
    return [rect(cx - 12, cy - 4, 24, 40, '#fef9c3', '#a16207', 2, 8),
            path(f'M {cx-44} {cy-4} C {cx-44} {cy-44}, {cx+44} {cy-44}, {cx+44} {cy-4} Z', '#fca5a5', '#b91c1c', 2.5),
            ellipse(cx - 16, cy - 20, 7, 5, '#fff', '#b91c1c', 1.5), ellipse(cx + 12, cy - 26, 8, 5, '#fff', '#b91c1c', 1.5),
            ellipse(cx + 22, cy - 12, 5, 4, '#fff', '#b91c1c', 1.5)]

def fermentation(cx, cy):
    return [path(f'M {cx-12} {cy-40} L {cx-12} {cy-16} L {cx-36} {cy+28} Q {cx-38} {cy+36} {cx-28} {cy+36} L {cx+10} {cy+36} Q {cx+20} {cy+36} {cx+16} {cy+28} L {cx-4} {cy-16} L {cx+4} {cy-16}', 'none', '#7c3aed', 4),
            path(f'M {cx-12} {cy-40} L {cx+4} {cy-40}', 'none', '#7c3aed', 4),
            path(f'M {cx-28} {cy+24} L {cx+12} {cy+24} L {cx+8} {cy+32} L {cx-24} {cy+32} Z', '#ddd6fe', '#7c3aed', 1.5),
            circle(cx - 10, cy + 10, 3, '#7c3aed', '#7c3aed', 1), circle(cx + 2, cy + 2, 3, '#7c3aed', '#7c3aed', 1),
            arr(cx + 26, cy + 4, cx + 52, cy + 4, '#7c3aed', 3), t(cx + 26, cy - 8, 'alcohol', 13, 'start', 600, '#5b21b6')]

def mould(cx, cy):
    e = [circle(cx, cy + 4, 46, '#e0f2fe', '#0369a1', 2.5), circle(cx, cy + 4, 38, 'none', '#7dd3fc', 1.5)]
    e.append(circle(cx - 8, cy, 20, '#bbf7d0', '#15803d', 2))
    e.append(circle(cx - 8, cy, 28, 'none', '#86efac', 1.5, ' stroke-dasharray="4 3"'))
    for dx, dy in [(-18, -12), (-4, -16), (6, -4), (-14, 8), (0, 12), (-22, 2)]:
        e.append(circle(cx + dx, cy + dy, 2.2, '#15803d', '#15803d', 1))
        e.append(line(cx + dx, cy + dy, cx + dx + 3, cy + dy - 8, '#15803d', 1.2))
    return e

def decomposer(cx, cy):
    return [path(f'M {cx-40} {cy-14} C {cx-22} {cy-34}, {cx+8} {cy-30}, {cx+28} {cy-12} C {cx+8} {cy+14}, {cx-22} {cy+12}, {cx-40} {cy-14} Z', '#a7f3d0', '#047857', 2.5),
            line(cx - 40, cy - 14, cx + 28, cy - 12, '#047857', 2),
            path(f'M {cx-14} {cy-4} l 10 8 M {cx+2} {cy-10} l 10 8 M {cx-6} {cy+6} l 8 -10', 'none', '#047857', 1.8),
            arr(cx + 36, cy + 24, cx + 56, cy + 24, '#047857', 3), t(cx + 34, cy + 46, 'nutrients', 13, 'start', 600, '#065f46')]

def f1():
    e = []
    items = [('Yoghurt – bacteria', 'Lactobacillus turns milk into curd', yoghurt),
             ('Rhizobium in a root nodule', 'fixes nitrogen for the plant', rhizobium),
             ('Mushroom – fungus food', 'edible fungi are rich in protein', mushroom),
             ('Fermentation – yeast', 'sugar is converted to alcohol', fermentation),
             ('Antibiotic mould', 'Penicillium gives penicillin', mould),
             ('Decomposer recycling', 'saprotrophs return nutrients to soil', decomposer)]
    for i, (name, note, fn) in enumerate(items):
        x, y = 50 + (i % 3) * 295, 82 + (i // 3) * 235
        cx, cy = x + 136, y + 66
        e.append(card(x, y, 272, 215))
        e += fn(cx, cy)
        e.append(t(cx, y + 172, name, 17, 'middle', 700))
        e.append(t(cx, y + 196, note, 13.5, 'middle', 400, '#475569'))
    return wrap('Useful roles of bacteria and fungi', 'Bacteria used in milk products and nitrogen fixation, and fungi used as food, in fermentation and as a source of antibiotics, with saprotrophic recycling in nature.', e)

def f2():
    e = []
    for x, title in [(50, 'Crop disease (fungal blight)'), (344, 'Food spoilage (mould)'), (638, 'Control by storage')]:
        e.append(card(x, 110, 272, 360))
        e.append(t(x + 136, 448, title, 16, 'middle', 700))
    # crop disease: leaf with spots and fungal growth
    cx, cy = 186, 280
    e.append(path(f'M {cx-70} {cy+30} C {cx-40} {cy-58}, {cx+40} {cy-58}, {cx+70} {cy+20} C {cx+36} {cy+62}, {cx-36} {cy+62}, {cx-70} {cy+30} Z', '#86efac', '#15803d', 3))
    e.append(line(cx - 62, cy + 32, cx + 62, cy + 16, '#15803d', 3))
    for dx, dy, r in [(-26, -8, 12), (8, -20, 14), (30, 4, 11), (-6, 26, 12)]:
        e.append(circle(cx + dx, cy + dy, r, '#a16207', '#713f12', 2))
        e.append(circle(cx + dx, cy + dy, r + 5, 'none', '#ca8a04', 1.5, ' stroke-dasharray="3 3"'))

    # food spoilage: bread slice with mould
    cx = 480
    e.append(path(f'M {cx-62} {cy+22} L {cx-62} {cy-28} Q {cx-40} {cy-52} {cx-6} {cy-40} Q {cx+30} {cy-54} {cx+62} {cy-28} L {cx+62} {cy+22} Q {cx+30} {cy+48} {cx} {cy+40} Q {cx-30} {cy+48} {cx-62} {cy+22} Z', '#fde68a', '#a16207', 3))
    for dx, dy, r, c in [(-34, -6, 13, '#4d7c0f'), (-8, 10, 15, '#3f6212'), (24, -8, 12, '#4d7c0f'), (40, 16, 9, '#3f6212'), (-36, 20, 8, '#365314')]:
        e.append(circle(cx + dx, cy + dy, r, c, c, 1))
    for dx, dy in [(-40, -18), (-18, -22), (10, 2), (34, 2), (22, 26), (-16, 26)]:
        e.append(circle(cx + dx, cy + dy, 3, '#1a2e05', '#1a2e05', 1))

    # control: sealed jar + cool storage
    cx = 774
    e.append(rect(cx - 78, cy - 26, 78, 74, '#e0f2fe', '#0369a1', 3, 12))
    e.append(rect(cx - 84, cy - 40, 90, 18, '#0369a1', '#0369a1', 2, 5))
    e.append(t(cx - 39, cy + 24, 'sealed', 14, 'middle', 600, '#0369a1'))
    e.append(rect(cx + 2, cy - 30, 72, 80, '#dbeafe', '#1d4ed8', 3, 12))
    e.append(line(cx + 38, cy - 30, cx + 38, cy + 50, '#1d4ed8', 2))
    for sx in [20, 44]:
        for sy in [-8, 20]:
            e.append(path(f'M {cx+sx} {cy+sy-7} L {cx+sx} {cy+sy+7} M {cx+sx-6} {cy+sy} L {cx+sx+6} {cy+sy}', 'none', '#1d4ed8', 2))
    e.append(t(480, 520, 'Fungal disease damages crops. Mould spoils damp, warm food. Clean, dry, cool storage prevents spoilage.', 14, 'middle', 400, '#475569'))
    return wrap('Harmful roles and control', 'A plant disease caused by a fungus and spoiled food with fungal growth, with control by cleanliness and proper storage.', e)

save('icse-9-economic-importance-of-bacteria-and-fungi-1.svg', f1())
save('icse-9-economic-importance-of-bacteria-and-fungi-2.svg', f2())
print('ok economic')
