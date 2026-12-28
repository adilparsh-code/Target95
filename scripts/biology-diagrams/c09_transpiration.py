import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def stoma(cx, cy, scale=1.0):
    e = []
    e.append(ellipse(cx - 11 * scale, cy, 13 * scale, 9 * scale, '#86efac', '#15803d', 2.5))
    e.append(ellipse(cx + 11 * scale, cy, 13 * scale, 9 * scale, '#86efac', '#15803d', 2.5))
    e.append(ellipse(cx, cy, 5 * scale, 8 * scale, '#ffffff', '#15803d', 1.5))
    return e

def f1():
    e = []
    leaf = 'M 120 300 C 160 190, 300 145, 440 150 C 560 154, 660 200, 690 300 C 660 400, 560 446, 440 450 C 300 455, 160 410, 120 300 Z'
    e.append(path(leaf, '#fde047', '#ca8a04', 7))
    e.append(path(leaf, '#dcfce7', '#15803d', 3))
    e.append(path('M 128 300 C 260 292, 520 292, 684 300', 'none', '#15803d', 3))
    for dx, dy in [(-60, -50), (-20, 34), (10, -48), (50, 26)]:
        e.append(path(f'M {430 + dx} 298 Q {460 + dx} {298 + dy} {500 + dx} {298 + dy}', 'none', '#15803d', 2))
    # stem with lenticels on the right
    e.append(rect(780, 215, 84, 250, '#d9f99d', '#4d7c0f', 3.5, 20))
    for ly in [260, 300, 400]:
        e.append(ellipse(822, ly, 22, 8, '#f5e8d3', '#92400e', 2.5))
    # stomata on the lower surface
    e += stoma(380, 448)
    e += stoma(530, 449)
    # water vapour arrows
    e.append(path('M 420 150 C 412 130, 428 118, 420 102', 'none', '#2563eb', 4, ' marker-end="url(#arrow)"'))
    e.append(path('M 380 468 C 372 492, 388 510, 380 530', 'none', '#2563eb', 4, ' marker-end="url(#arrow)"'))
    e.append(path('M 864 356 C 884 362, 896 350, 910 356', 'none', '#2563eb', 4, ' marker-end="url(#arrow)"'))
    # labels
    e.append(t(420, 90, 'cuticular transpiration', 15, 'middle', 700, '#1d4ed8'))
    e.append(t(380, 560, 'stomatal transpiration', 15, 'middle', 700, '#1d4ed8'))
    e.append(t(822, 560, 'lenticular transpiration', 15, 'middle', 700, '#1d4ed8'))
    e.append(lab(548, 160, 690, 110, 'cuticle (waxy layer)', 'start', 15))
    e.append(lab(536, 452, 640, 502, 'stomata', 'start', 15))
    e.append(lab(838, 336, 888, 200, 'lenticel', 'start', 15))
    e.append(t(140, 140, 'leaf', 15, 'middle', 700, '#166534', True))
    e.append(t(822, 492, 'stem', 15, 'middle', 700, '#4d7c0f', True))
    return wrap('Types of transpiration', 'Stomatal transpiration through stomata, lenticular transpiration through lenticels in bark, and cuticular transpiration through the waxy cuticle.', e)

def f2():
    e = []
    # horizontal capillary tube with water and an air bubble
    e.append(rect(250, 320, 520, 46, '#ffffff', '#0369a1', 3.5, 23))
    e.append(rect(254, 324, 336, 38, '#bae6fd', 'none', 0, 19))
    e.append(rect(630, 326, 136, 34, '#bae6fd', 'none', 0, 17))
    e.append(rect(590, 324, 40, 38, '#ffffff', '#0369a1', 3, 19))
    # bung and shoot
    e.append(rect(246, 308, 30, 70, '#a16207', '#78350f', 3, 8))
    e.append(path('M 246 340 C 220 330, 200 300, 190 260 C 180 220, 160 200, 140 190', 'none', '#15803d', 7))
    for lx, ly, rot in [(150, 200, -40), (176, 232, -30), (140, 250, -55), (200, 282, -25), (120, 280, -60)]:
        e.append(ellipse(lx, ly, 30, 14, '#86efac', '#15803d', 2.5, f' transform="rotate({rot} {lx} {ly})"'))
    # reservoir branch below the tube
    e.append(rect(492, 366, 28, 60, '#ffffff', '#0369a1', 3, 8))
    e.append(rect(490, 372, 32, 50, '#bae6fd', 'none', 0, 6))
    e.append(circle(506, 428, 15, '#ffffff', '#0369a1', 3))
    e.append(rect(506, 424, 26, 8, '#94a3b8', '#475569', 2, 3))
    e.append(rect(462, 446, 88, 78, '#ffffff', '#0369a1', 3.5, 14))
    e.append(rect(466, 468, 80, 52, '#bae6fd', 'none', 0, 10))
    # ruler under the capillary
    e.append(rect(300, 384, 470, 20, '#ffffff', '#94a3b8', 2, 5))
    for tx in range(310, 770, 20):
        e.append(line(tx, 384, tx, 392 if (tx - 310) % 100 else 398, '#94a3b8', 1.5))
    # movement of water / bubble toward the shoot
    e.append(arr(770, 300, 660, 300, '#2563eb', 4))
    # labels
    e.append(lab(196, 244, 196, 150, 'cut shoot', 'middle', 16))
    e.append(lab(330, 320, 320, 262, 'capillary tube', 'middle', 16))
    e.append(t(610, 300, 'air bubble', 15, 'middle', 600, '#1d4ed8'))
    e.append(lab(550, 468, 650, 490, 'reservoir', 'start', 16))
    e.append(t(716, 286, 'water uptake', 15, 'middle', 600, '#1d4ed8'))
    e.append(t(480, 570, 'As the shoot transpires, it draws water from the tube. The air bubble moves toward the shoot and shows the water uptake.', 13.5, 'middle', 400, '#475569'))
    return wrap('Potometer in outline', 'A cut shoot fitted to a capillary tube with a reservoir and an air bubble that marks water movement as the shoot takes up water by transpiration.', e)

save('icse-9-transpiration-1.svg', f1())
save('icse-9-transpiration-2.svg', f2())
print('ok transpiration')
