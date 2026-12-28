import sys, pathlib, math
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def card(x, y, w, h):
    return rect(x, y, w, h, '#ffffff', '#cbd5e1', 2, 16)

def porifera(cx, cy):
    e = [path(f'M {cx-24} {cy-40} C {cx-46} {cy-10}, {cx-44} {cy+28}, {cx-16} {cy+44} L {cx+16} {cy+44} C {cx+44} {cy+28}, {cx+46} {cy-10}, {cx+24} {cy-40} Z', '#fbcfe8', '#be185d', 2.5),
         ellipse(cx, cy - 42, 20, 7, '#fdf2f8', '#be185d', 2.5),
         line(cx - 18, cy + 45, cx + 18, cy + 45, '#be185d', 3)]
    for px, py in [(-16, -10), (14, -4), (-6, 14), (18, 20), (-20, 24), (4, 34)]:
        e.append(circle(cx + px, cy + py, 3.5, '#be185d', '#be185d', 1))
    return e

def cnidaria(cx, cy):
    e = [rect(cx - 13, cy - 22, 26, 66, '#bae6fd', '#0369a1', 2.5, 13),
         ellipse(cx, cy + 46, 22, 7, '#bae6fd', '#0369a1', 2.5),
         ellipse(cx, cy - 22, 8, 4, '#0369a1', '#0369a1', 1)]
    for d in ['M -9 -22 C -22 -40, -30 -34, -36 -50', 'M -4 -24 C -10 -44, -16 -48, -16 -62', 'M 4 -24 C 8 -44, 14 -48, 16 -62', 'M 9 -22 C 20 -40, 28 -36, 34 -50']:
        e.append(path('M %d %d %s' % (cx, cy, d), 'none', '#0369a1', 2.5))
    return e

def flatworm(cx, cy):
    e = [path(f'M {cx-48} {cy+4} C {cx-30} {cy-26}, {cx-12} {cy+22}, {cx+8} {cy-6} C {cx+22} {cy-24}, {cx+38} {cy+12}, {cx+48} {cy-8}', 'none', '#b45309', 20),
         path(f'M {cx-48} {cy+4} C {cx-30} {cy-26}, {cx-12} {cy+22}, {cx+8} {cy-6} C {cx+22} {cy-24}, {cx+38} {cy+12}, {cx+48} {cy-8}', 'none', '#fde68a', 14)]
    e.append(circle(cx - 38, cy - 2, 2.5, '#b45309', '#b45309', 1))
    e.append(circle(cx - 30, cy - 6, 2.5, '#b45309', '#b45309', 1))
    return e

def roundworm(cx, cy):
    d = f'M {cx-48} {cy-20} C {cx-22} {cy-44}, {cx-18} {cy+28}, {cx+2} {cy+6} C {cx+18} {cy-14}, {cx+28} {cy+34}, {cx+48} {cy+12}'
    return [path(d, 'none', '#166534', 20), path(d, 'none', '#86efac', 13)]

def annelid(cx, cy):
    d = f'M {cx-50} {cy+10} C {cx-28} {cy-34}, {cx-6} {cy+30}, {cx+18} {cy+2} C {cx+32} {cy-14}, {cx+40} {cy+2}, {cx+50} {cy-12}'
    e = [path(d, 'none', '#be123c', 22), path(d, 'none', '#fda4af', 15)]
    for i in range(9):
        x = cx - 44 + i * 11
        y = cy + 6 - 6 * math.sin(i / 1.6)
        e.append(line(x - 2, y - 7, x + 2, y + 7, '#be123c', 1.8))
    return e

def arthropod(cx, cy):
    e = [ellipse(cx + 8, cy + 8, 26, 17, '#fed7aa', '#c2410c', 2.5),
         ellipse(cx - 8, cy - 4, 14, 11, '#fdba74', '#c2410c', 2.5),
         circle(cx - 24, cy - 14, 9, '#fdba74', '#c2410c', 2.5)]
    for dx in [-12, 0, 12]:
        e.append(path(f'M {cx+dx} {cy+14} L {cx+dx+6} {cy+30} L {cx+dx+14} {cy+36}', 'none', '#c2410c', 2.5))
        e.append(path(f'M {cx+dx} {cy-2} L {cx+dx+10} {cy-18} L {cx+dx+20} {cy-20}', 'none', '#c2410c', 2.5))
    e.append(path(f'M {cx-29} {cy-20} L {cx-38} {cy-36}', 'none', '#c2410c', 2))
    e.append(path(f'M {cx-23} {cy-22} L {cx-26} {cy-40}', 'none', '#c2410c', 2))
    return e

def mollusca(cx, cy):
    return [path(f'M {cx-44} {cy+24} C {cx-20} {cy+36}, {cx+26} {cy+36}, {cx+46} {cy+16} C {cx+30} {cy+6}, {cx-10} {cy+8}, {cx-44} {cy+24} Z', '#fde68a', '#a16207', 2.5),
            circle(cx - 2, cy - 8, 34, '#d9f99d', '#4d7c0f', 2.5),
            path(f'M {cx-2} {cy-8} m -20 0 a 20 20 0 1 1 20 20 a 12 12 0 1 0 -12 -12', 'none', '#4d7c0f', 2.5),
            path(f'M {cx-36} {cy+14} L {cx-50} {cy+2}', 'none', '#a16207', 2),
            path(f'M {cx-32} {cy+18} L {cx-48} {cy+14}', 'none', '#a16207', 2)]

def echinoderm(cx, cy):
    pts = []
    for i in range(10):
        r = 46 if i % 2 == 0 else 18
        a = -math.pi / 2 + i * math.pi / 5
        pts.append((round(cx + r * math.cos(a), 1), round(cy + r * math.sin(a), 1)))
    e = [poly(pts, '#fcd34d', '#b45309', 2.5)]
    for i in range(5):
        a = -math.pi / 2 + i * 2 * math.pi / 5
        e.append(circle(round(cx + 20 * math.cos(a), 1), round(cy + 20 * math.sin(a), 1), 2.5, '#b45309', '#b45309', 1))
    return e

def f1():
    e = []
    items = [('Porifera', 'pores; cellular level', porifera), ('Cnidaria', 'radial; stinging cells', cnidaria),
             ('Platyhelminthes', 'flat, unsegmented worm', flatworm), ('Nematoda', 'round, unsegmented worm', roundworm),
             ('Annelida', 'segmented body', annelid), ('Arthropoda', 'jointed legs', arthropod),
             ('Mollusca', 'shell; muscular foot', mollusca), ('Echinodermata', 'spiny; radial', echinoderm)]
    for i, (name, note, fn) in enumerate(items):
        col, row = i % 4, i // 4
        x, y = 40 + col * 225, 80 + row * 232
        cx, cy = x + 102, y + 82
        e.append(card(x, y, 205, 208))
        e += fn(cx, cy)
        e.append(t(cx, y + 170, name, 17, 'middle', 700))
        e.append(t(cx, y + 192, note, 12.5, 'middle', 400, '#475569'))
    return wrap('Non-chordate phyla in outline', 'Eight non-chordate phyla shown as simple animals: Porifera, Cnidaria, Platyhelminthes, Nematoda, Annelida, Arthropoda, Mollusca and Echinodermata.', e)

def fish(cx, cy):
    e = [ellipse(cx - 6, cy, 40, 22, '#bae6fd', '#0369a1', 2.5),
         poly([(cx + 30, cy), (cx + 54, cy - 18), (cx + 54, cy + 18)], '#bae6fd', '#0369a1', 2.5),
         poly([(cx - 14, cy - 20), (cx + 6, cy - 36), (cx + 14, cy - 20)], '#bae6fd', '#0369a1', 2.5),
         circle(cx - 30, cy - 6, 4, '#0f172a', '#0f172a', 1),
         path(f'M {cx-18} {cy-14} C {cx-26} {cy}, {cx-26} {cy+8}, {cx-18} {cy+16}', 'none', '#0369a1', 2)]
    for sx in [-2, 10, 22]:
        e.append(path(f'M {cx+sx} {cy-8} q 6 8 0 16', 'none', '#0369a1', 1.5))
    return e

def frog(cx, cy):
    return [ellipse(cx, cy + 6, 34, 24, '#bbf7d0', '#15803d', 2.5),
            circle(cx - 16, cy - 18, 10, '#bbf7d0', '#15803d', 2.5),
            circle(cx + 16, cy - 18, 10, '#bbf7d0', '#15803d', 2.5),
            circle(cx - 16, cy - 18, 3.5, '#0f172a', '#0f172a', 1),
            circle(cx + 16, cy - 18, 3.5, '#0f172a', '#0f172a', 1),
            path(f'M {cx-30} {cy+16} L {cx-48} {cy+30} L {cx-54} {cy+28}', 'none', '#15803d', 4),
            path(f'M {cx+24} {cy+18} L {cx+44} {cy+32} L {cx+42} {cy+40}', 'none', '#15803d', 4),
            path(f'M {cx-8} {cy+26} L {cx-18} {cy+40} L {cx-30} {cy+42}', 'none', '#15803d', 4),
            path(f'M {cx+8} {cy+26} L {cx+14} {cy+42}', 'none', '#15803d', 4),
            path(f'M {cx-6} {cy-2} q 14 6 24 0', 'none', '#15803d', 2)]

def lizard(cx, cy):
    e = [path(f'M {cx-46} {cy+2} C {cx-22} {cy-18}, {cx+8} {cy-14}, {cx+28} {cy} C {cx+38} {cy+8}, {cx+46} {cy+26}, {cx+52} {cy+30}', '#fde68a', '#b45309', 2.5),
         ellipse(cx + 26, cy - 2, 12, 8, '#fde68a', '#b45309', 2.5),
         circle(cx + 36, cy - 4, 2, '#0f172a', '#0f172a', 1)]
    for dx, dy in [(-24, 8), (-4, 8), (12, 8)]:
        e.append(path(f'M {cx+dx} {cy+dy} L {cx+dx-10} {cy+dy+18} L {cx+dx-18} {cy+dy+20}', 'none', '#b45309', 2.5))
    e.append(path(f'M {cx-14} {cy-8} L {cx-22} {cy-22} L {cx-30} {cy-22}', 'none', '#b45309', 2.5))
    for sx, sy in [(-30, -2), (-20, -6), (-10, -8), (2, -6), (12, -4)]:
        e.append(circle(cx + sx, cy + sy, 2, '#b45309', '#b45309', 1))
    return e

def bird(cx, cy):
    return [ellipse(cx, cy + 8, 34, 26, '#dbeafe', '#1d4ed8', 2.5),
            circle(cx - 26, cy - 20, 15, '#dbeafe', '#1d4ed8', 2.5),
            poly([(cx - 39, cy - 22), (cx - 56, cy - 16), (cx - 39, cy - 12)], '#f59e0b', '#b45309', 2),
            circle(cx - 30, cy - 22, 3, '#0f172a', '#0f172a', 1),
            path(f'M {cx-8} {cy+4} C {cx+8} {cy-6}, {cx+26} {cy+2}, {cx+30} {cy+18} C {cx+12} {cy+24}, {cx-2} {cy+18}, {cx-8} {cy+4} Z', '#93c5fd', '#1d4ed8', 2),
            path(f'M {cx+30} {cy+16} L {cx+52} {cy+8} M {cx+30} {cy+20} L {cx+54} {cy+22}', 'none', '#1d4ed8', 2.5),
            path(f'M {cx-4} {cy+30} L {cx-8} {cy+46} M {cx+10} {cy+32} L {cx+8} {cy+46}', 'none', '#b45309', 2.5)]

def mammal(cx, cy):
    return [ellipse(cx, cy + 10, 36, 24, '#fbcfe8', '#be185d', 2.5),
            circle(cx - 26, cy - 16, 16, '#fbcfe8', '#be185d', 2.5),
            ellipse(cx - 34, cy - 36, 7, 14, '#fbcfe8', '#be185d', 2.5, ' transform="rotate(-18 %d %d)"' % (cx - 34, cy - 36)),
            ellipse(cx - 16, cy - 34, 7, 14, '#fbcfe8', '#be185d', 2.5, ' transform="rotate(14 %d %d)"' % (cx - 16, cy - 34)),
            circle(cx - 34, cy - 18, 3.5, '#0f172a', '#0f172a', 1),
            circle(cx - 41, cy - 10, 2.5, '#be185d', '#be185d', 1),
            path(f'M {cx-18} {cy+30} L {cx-20} {cy+48} M {cx+2} {cy+32} L {cx+2} {cy+48} M {cx+20} {cy+30} L {cx+22} {cy+48}', 'none', '#be185d', 4),
            path(f'M {cx+34} {cy+2} C {cx+50} {cy-4}, {cx+52} {cy-18}, {cx+44} {cy-24}', 'none', '#be185d', 3)]

def f2():
    e = []
    items = [('Pisces', 'scales and fins', fish), ('Amphibia', 'moist skin', frog), ('Reptilia', 'dry scales', lizard), ('Aves', 'feathers', bird), ('Mammalia', 'hair; mammary glands', mammal)]
    for i, (name, note, fn) in enumerate(items):
        x, y = 34 + i * 180, 100
        cx, cy = x + 82, y + 150
        e.append(card(x, y, 164, 380))
        e += fn(cx, cy)
        e.append(t(cx, y + 292, name, 19, 'middle', 700))
        e.append(t(cx, y + 318, note, 13.5, 'middle', 400, '#475569'))
        e.append(t(cx, y + 350, ['fish', 'frog', 'lizard', 'bird', 'rabbit'][i], 13, 'middle', 400, '#64748b', True))
    return wrap('The five classes of vertebrates', 'Pisces with scales and fins, Amphibia with moist skin, Reptilia with dry scales, Aves with feathers, and Mammalia with hair and mammary glands.', e)

save('icse-9-diversity-in-animal-kingdom-1.svg', f1())
save('icse-9-diversity-in-animal-kingdom-2.svg', f2())
print('ok diversity')
