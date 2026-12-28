import sys, pathlib, math
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def f1():
    e = []
    # stem and thalamus
    e.append(rect(466, 470, 28, 100, '#bbf7d0', '#15803d', 3, 4))
    e.append(ellipse(480, 468, 108, 28, '#bbf7d0', '#15803d', 3))
    # sepals
    e.append(path('M 410 458 C 350 448, 300 470, 280 505 C 330 505, 380 490, 420 478 Z', '#86efac', '#15803d', 3))
    e.append(path('M 550 458 C 610 448, 660 470, 680 505 C 630 505, 580 490, 540 478 Z', '#86efac', '#15803d', 3))
    # petals
    e.append(path('M 425 452 C 335 432, 245 368, 255 272 C 335 282, 405 354, 450 438 Z', '#fbcfe8', '#be185d', 3))
    e.append(path('M 535 452 C 625 432, 715 368, 705 272 C 625 282, 555 354, 510 438 Z', '#fbcfe8', '#be185d', 3))
    # ovary, ovules, style, stigma
    e.append(ellipse(480, 380, 56, 48, '#d9f99d', '#4d7c0f', 3))
    for ox, oy in [(460, 366), (500, 366), (458, 394), (498, 394)]:
        e.append(ellipse(ox, oy, 11, 9, '#fde68a', '#92400e', 1.8))
    e.append(rect(471, 252, 18, 84, '#bbf7d0', '#15803d', 3, 8))
    e.append(ellipse(463, 246, 17, 11, '#f9a8d4', '#be185d', 2.5))
    e.append(ellipse(497, 246, 17, 11, '#f9a8d4', '#be185d', 2.5))
    # stamens
    e.append(line(422, 456, 322, 228, '#15803d', 4))
    e.append(ellipse(314, 214, 34, 16, '#fde047', '#a16207', 2.5, ' transform="rotate(-24 314 214)"'))
    e.append(line(538, 456, 638, 228, '#15803d', 4))
    e.append(ellipse(646, 214, 34, 16, '#fde047', '#a16207', 2.5, ' transform="rotate(24 646 214)"'))
    # labels
    e.append(lab(288, 224, 226, 140, 'anther', 'end'))
    e.append(lab(350, 330, 226, 286, 'filament', 'end'))
    e.append(lab(460, 372, 190, 404, 'ovule', 'end'))
    e.append(lab(322, 492, 226, 530, 'sepal', 'end'))
    e.append(lab(504, 244, 696, 120, 'stigma', 'start'))
    e.append(lab(490, 300, 696, 200, 'style', 'start'))
    e.append(lab(538, 388, 696, 404, 'ovary', 'start'))
    e.append(lab(690, 332, 730, 296, 'petal', 'start'))
    e.append(lab(580, 474, 696, 540, 'thalamus', 'start'))
    e.append(t(480, 590, 'Four whorls on the thalamus: calyx (sepals), corolla (petals), androecium (stamens), gynoecium (carpels).', 13.5, 'middle', 400, '#475569'))
    return wrap('A typical bisexual flower in outline', 'Longitudinal section of a bisexual flower showing the thalamus, sepal, petal, filament, anther, stigma, style, ovary and ovule.', e)

def ovule(cx, cy):
    return ellipse(cx, cy, 9, 11, '#fde047', '#92400e', 1.8)

def f2():
    e = []
    cards = [('marginal', 'e.g. pea'), ('axile', 'e.g. China rose'), ('parietal', 'e.g. mustard'), ('basal', 'e.g. sunflower'), ('free-central', 'e.g. Dianthus')]
    for i, (name, note) in enumerate(cards):
        x = 34 + i * 182
        cx, cy = x + 82, 270
        e.append(rect(x, 120, 164, 390, '#ffffff', '#cbd5e1', 2, 16))
        e.append(circle(cx, cy, 62, '#ffffff', '#15803d', 4))
        e.append(circle(cx, cy, 55, '#f0fdf4', '#15803d', 1.8))
        e.append(t(cx, 452, name, 19, 'middle', 700))
        e.append(t(cx, 478, note, 13.5, 'middle', 400, '#475569'))
        if name == 'marginal':
            e.append(line(cx + 50, cy - 34, cx + 50, cy + 34, '#b45309', 6))
            for oy in [-24, 0, 24]:
                e.append(line(cx + 50, cy + oy, cx + 40, cy + oy, '#92400e', 2))
                e.append(ovule(cx + 34, cy + oy))
        elif name == 'axile':
            for ang in [-90, 30, 150]:
                a = math.radians(ang)
                e.append(line(cx, cy, cx + 52 * math.cos(a), cy + 52 * math.sin(a), '#15803d', 2.5))
                for r in [26, 42]:
                    e.append(ovule(round(cx + r * math.cos(a), 1), round(cy + r * math.sin(a), 1)))
            e.append(circle(cx, cy, 10, '#b45309', '#92400e', 2))
        elif name == 'parietal':
            for ang in [0, 120, 240]:
                a = math.radians(ang)
                wx, wy = cx + 53 * math.cos(a), cy + 53 * math.sin(a)
                ix, iy = cx + 34 * math.cos(a), cy + 34 * math.sin(a)
                e.append(line(round(wx, 1), round(wy, 1), round(ix, 1), round(iy, 1), '#b45309', 6))
                e.append(ovule(round(cx + 40 * math.cos(a) - 8 * math.sin(a), 1), round(cy + 40 * math.sin(a) + 8 * math.cos(a), 1)))
                e.append(ovule(round(cx + 40 * math.cos(a) + 8 * math.sin(a), 1), round(cy + 40 * math.sin(a) - 8 * math.cos(a), 1)))
        elif name == 'basal':
            e.append(ellipse(cx, cy + 38, 30, 8, '#b45309', '#92400e', 2))
            e.append(line(cx, cy + 34, cx, cy + 12, '#92400e', 3))
            e.append(ovule(cx, cy))
        elif name == 'free-central':
            e.append(line(cx, cy - 30, cx, cy + 30, '#b45309', 6))
            for dx, dy in [(-18, -16), (18, -16), (-18, 14), (18, 14)]:
                e.append(line(cx, cy + dy // 2, cx + dx, cy + dy, '#92400e', 2))
                e.append(ovule(cx + dx, cy + dy))
    e.append(lab(150, 246, 130, 94, 'ovule', 'end'))
    e.append(lab(298, 270, 250, 94, 'placenta', 'end'))
    return wrap('Types of placentation', 'Five ovary sections: marginal, axile, parietal, basal and free-central placentation, with the ovules and placenta labelled.', e)

save('icse-9-flower-1.svg', f1())
save('icse-9-flower-2.svg', f2())
print('ok flower')
