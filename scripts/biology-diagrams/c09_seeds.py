import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def f1():
    e = []
    # bean seed outline (kidney shape with notch at upper right)
    outer = 'M 600 330 C 600 420, 520 472, 440 472 C 350 472, 280 414, 280 326 C 280 244, 350 184, 434 184 C 488 184, 520 206, 536 232 C 570 248, 600 284, 600 330 Z'
    e.append(path(outer, '#fde68a', '#7c2d12', 7))
    inner = 'M 578 334 C 578 406, 508 448, 440 448 C 366 448, 306 400, 306 328 C 306 256, 366 208, 436 208 C 480 208, 506 226, 520 248 C 548 262, 578 292, 578 334 Z'
    e.append(path(inner, '#fef3c7', '#b45309', 2.5))
    # cotyledon split
    e.append(path('M 520 250 C 470 280, 420 360, 420 446', 'none', '#b45309', 2.5))
    # hilum and micropyle
    e.append(ellipse(544, 232, 22, 10, '#ffffff', '#92400e', 2.5, ' transform="rotate(28 544 232)"'))
    e.append(circle(508, 216, 7, '#3f3f46', '#18181b', 2))
    # plumule (young leaves)
    e.append(ellipse(492, 244, 20, 10, '#86efac', '#15803d', 2.5, ' transform="rotate(-40 492 244)"'))
    e.append(ellipse(510, 232, 18, 9, '#86efac', '#15803d', 2.5, ' transform="rotate(10 510 232)"'))
    # radicle
    e.append(path('M 508 262 Q 542 262 548 300 Q 552 326 536 328 Q 522 300 508 262 Z', '#bbf7d0', '#15803d', 2.5))
    e.append(lab(282, 300, 240, 200, 'testa (seed coat)', 'end', 16))
    e.append(lab(500, 213, 420, 110, 'micropyle', 'end'))
    e.append(lab(548, 226, 620, 110, 'hilum', 'start'))
    e.append(lab(360, 360, 240, 370, 'cotyledon (stores food)', 'end', 16))
    e.append(lab(512, 240, 720, 190, 'plumule', 'start'))
    e.append(lab(546, 306, 720, 330, 'radicle', 'start'))
    e.append(t(480, 560, 'The embryo lies between the two large cotyledons. The radicle forms the root and the plumule forms the shoot.', 14, 'middle', 400, '#475569'))
    return wrap('Structure of a bean seed', 'A bean seed with testa, hilum, micropyle, two large food-storing cotyledons and the embryo (radicle and plumule).', e)

def f2():
    e = []
    e.append(path('M 330 190 Q 470 140 590 190 Q 675 320 625 452 Q 480 488 320 452 Q 272 320 330 190 Z', '#fde68a', '#a16207', 4.5))
    # endosperm
    e.append(path('M 372 218 Q 466 182 560 214 Q 590 320 558 432 Q 480 456 372 430 Q 330 320 372 218 Z', '#fef9c3', '#ca8a04', 2.5))
    # scutellum (single cotyledon)
    e.append(path('M 545 222 Q 628 252 632 322 Q 630 400 545 434 Q 578 328 545 222 Z', '#d9f99d', '#15803d', 3))
    # embryo: plumule and radicle
    e.append(ellipse(590, 282, 20, 10, '#86efac', '#15803d', 2.5, ' transform="rotate(-35 590 282)"'))
    e.append(ellipse(602, 300, 18, 9, '#86efac', '#15803d', 2.5, ' transform="rotate(20 602 300)"'))
    e.append(path('M 584 360 Q 614 362 612 400 Q 610 424 594 422 Q 580 392 584 360 Z', '#bbf7d0', '#15803d', 2.5))
    e.append(lab(430, 330, 210, 280, 'endosperm', 'end', 16))
    e.append(t(206, 304, 'stores food', 13, 'end', 400, '#475569'))
    e.append(lab(606, 252, 756, 160, 'scutellum (cotyledon)', 'start', 16))
    e.append(lab(596, 280, 756, 260, 'plumule', 'start'))
    e.append(lab(600, 398, 756, 360, 'radicle', 'start'))
    e.append(lab(566, 348, 756, 470, 'embryo', 'start'))
    e.append(t(480, 560, 'Maize is a monocot: the endosperm stores food, the scutellum absorbs it for the embryo, and the plumule and radicle lie along one side.', 13, 'middle', 400, '#475569'))
    return wrap('Structure of a maize grain', 'A maize grain with a tough outer covering, a large endosperm, a single cotyledon (scutellum) and the embryo with radicle and plumule.', e)

def plant(px, ground, epigeal):
    e = []
    if epigeal:
        sx, sy = px, ground + 18
        e.append(ellipse(sx, sy, 34, 24, '#fde68a', '#92400e', 3))
        # shoot lifts cotyledons above ground
        e.append(path(f'M {sx} {sy - 20} C {sx - 6} {ground - 40}, {sx + 6} {ground - 80}, {sx} {ground - 118}', 'none', '#15803d', 6))
        for dx, rot in [(-26, -28), (26, 28)]:
            e.append(ellipse(sx + dx, ground - 118, 30, 15, '#86efac', '#15803d', 3, f' transform="rotate({rot} {sx + dx} {ground - 118})"'))
        e.append(path(f'M {sx} {ground - 130} Q {sx - 28} {ground - 160} {sx - 14} {ground - 176} Q {sx + 4} {ground - 160} {sx} {ground - 130} Z', '#4ade80', '#15803d', 2.5))
        e.append(path(f'M {sx} {ground - 130} Q {sx + 26} {ground - 158} {sx + 14} {ground - 176} Q {sx - 4} {ground - 160} {sx} {ground - 130} Z', '#4ade80', '#15803d', 2.5))
        # radicle
        e.append(path(f'M {sx} {sy + 22} C {sx - 16} {ground + 62}, {sx + 16} {ground + 90}, {sx} {ground + 112}', 'none', '#a16207', 5))
        for dx in [-22, 20]:
            e.append(path(f'M {sx} {ground + 78} L {sx + dx} {ground + 96}', 'none', '#a16207', 3))
        return e
    sx, sy = px, ground + 22
    # hypogeal: seed stays below ground, plumule shoot emerges
    e.append(ellipse(sx, sy, 34, 24, '#fde68a', '#92400e', 3))
    e.append(path(f'M {sx} {sy - 20} C {sx + 10} {ground - 30}, {sx - 8} {ground - 80}, {sx} {ground - 120}', 'none', '#15803d', 6))
    e.append(path(f'M {sx} {ground - 120} Q {sx - 28} {ground - 150} {sx - 14} {ground - 168} Q {sx + 4} {ground - 150} {sx} {ground - 120} Z', '#4ade80', '#15803d', 2.5))
    e.append(path(f'M {sx} {ground - 120} Q {sx + 26} {ground - 148} {sx + 14} {ground - 168} Q {sx - 4} {ground - 150} {sx} {ground - 120} Z', '#4ade80', '#15803d', 2.5))
    e.append(path(f'M {sx} {sy + 22} C {sx + 16} {ground + 62}, {sx - 12} {ground + 90}, {sx} {ground + 112}', 'none', '#a16207', 5))
    for dx in [-22, 20]:
        e.append(path(f'M {sx} {ground + 78} L {sx + dx} {ground + 96}', 'none', '#a16207', 3))
    return e

def f3():
    e = []
    panels = [(50, 'Epigeal germination', 'e.g. bean', True, 'cotyledon above ground'), (500, 'Hypogeal germination', 'e.g. pea', False, 'cotyledon below ground')]
    for x, title, eg, epi, cap in panels:
        e.append(rect(x, 82, 410, 448, '#ffffff', '#cbd5e1', 2, 16))
        e.append(t(x + 205, 116, title, 20, 'middle', 700))
        e.append(t(x + 205, 140, eg, 14, 'middle', 400, '#64748b', True))
        ground = 330
        e.append(rect(x + 18, ground, 374, 180, '#f5e8d3', 'none', 0, 10))
        e += plant(x + 205, ground, epi)
        e.append(line(x + 18, ground, x + 392, ground, '#92400e', 3.5))
        e.append(rect(x + 96, 470, 218, 34, '#ecfdf5', '#15803d', 1.5, 17))
        e.append(t(x + 205, 493, cap, 15, 'middle', 700, '#166534'))
    # labels on the epigeal panel
    e.append(lab(250, 160, 396, 184, 'plumule', 'end', 15))
    e.append(lab(248, 434, 396, 446, 'radicle', 'start', 15))
    e.append(lab(228, 212, 130, 212, 'cotyledon', 'end', 15))
    # labels on the hypogeal panel
    e.append(lab(702, 160, 866, 184, 'plumule', 'end', 15))
    e.append(lab(700, 434, 792, 452, 'radicle', 'start', 15))
    e.append(t(480, 565, 'In epigeal germination the cotyledons rise above the soil. In hypogeal germination the cotyledons stay below the soil.', 13.5, 'middle', 400, '#475569'))
    return wrap('Epigeal and hypogeal germination', 'In epigeal germination the cotyledons appear above the ground, while in hypogeal germination the cotyledons stay below the ground and only the plumule emerges.', e)

save('icse-9-seeds-and-germination-1.svg', f1())
save('icse-9-seeds-and-germination-2.svg', f2())
save('icse-9-seeds-and-germination-3.svg', f3())
print('ok seeds')
