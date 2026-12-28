import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def f1():
    e = []
    # stamen on the left
    e.append(path('M 300 508 C 292 430, 294 350, 302 276', 'none', '#15803d', 5))
    e.append(ellipse(300, 258, 42, 19, '#fde047', '#a16207', 2.5, ' transform="rotate(-16 300 258)"'))
    for px, py in [(268, 246), (282, 268), (318, 244)]:
        e.append(circle(px, py, 4, '#f59e0b', '#92400e', 1))
    # carpel: stigma, style, ovary
    e.append(ellipse(480, 222, 48, 18, '#f9a8d4', '#be185d', 3))
    e.append(rect(466, 234, 28, 108, '#bbf7d0', '#15803d', 3, 10))
    e.append(ellipse(480, 412, 84, 68, '#dcfce7', '#15803d', 3.5))
    e.append(ellipse(480, 422, 28, 25, '#fde68a', '#92400e', 2.5))
    e.append(circle(480, 420, 9, '#ffffff', '#92400e', 1.5))
    # pollen grains on stigma
    for px, py in [(452, 214), (470, 208), (492, 212), (506, 218)]:
        e.append(circle(px, py, 5, '#f59e0b', '#92400e', 1.5))
    # pollen tube growing down the style into the ovule
    e.append(path('M 480 228 C 477 280, 475 330, 478 376 C 479 394, 482 402, 482 412', 'none', '#dc2626', 5))
    e.append(lab(272, 250, 200, 150, 'anther', 'end'))
    e.append(lab(448, 210, 200, 232, 'pollen grain', 'end'))
    e.append(lab(476, 310, 196, 356, 'pollen tube', 'end'))
    e.append(lab(506, 220, 716, 168, 'stigma', 'start'))
    e.append(lab(494, 286, 716, 262, 'style', 'start'))
    e.append(lab(546, 432, 716, 430, 'ovary', 'start'))
    e.append(lab(502, 432, 716, 508, 'ovule', 'start'))
    e.append(t(480, 590, 'The pollen grain germinates on the stigma. The pollen tube carries the male gametes down the style to the ovule.', 13.5, 'middle', 400, '#475569'))
    return wrap('Pollination and the path of the pollen tube', 'Pollen carried to the stigma germinates, and a pollen tube grows through the style into the ovary, enters an ovule and fertilisation takes place.', e)

def f2():
    e = []
    # embryo sac
    e.append(ellipse(470, 270, 200, 115, '#ecfdf5', '#047857', 4))
    e.append(ellipse(470, 270, 188, 103, 'none', '#6ee7b7', 1.5, ' stroke-dasharray="6 5"'))
    # pollen tube entering at the micropyle
    e.append(rect(458, 392, 24, 168, '#bbf7d0', '#15803d', 3, 4))
    e.append(ellipse(470, 386, 17, 6, '#f8fafc', '#047857', 2))
    # egg
    e.append(ellipse(335, 300, 40, 26, '#fde68a', '#92400e', 2.5))
    e.append(circle(322, 300, 9, '#fef3c7', '#92400e', 2))
    # sperm 1 -> egg
    e.append(circle(398, 346, 8, '#fde68a', '#b45309', 2.5))
    e.append(path('M 404 350 C 414 356, 420 358, 428 356', 'none', '#b45309', 2.5))
    e.append(arr(392, 338, 368, 318, '#2563eb', 3))
    # zygote
    e.append(circle(335, 214, 22, '#fef3c7', '#92400e', 2.5))
    e.append(circle(328, 212, 5, '#a78bfa', '#6d28d9', 1.5))
    e.append(circle(342, 214, 5, '#f59e0b', '#b45309', 1.5))
    e.append(path('M 335 272 L 335 240', 'none', '#92400e', 2.5, ' marker-end="url(#arrow)"'))
    # polar nuclei
    e.append(circle(488, 262, 13, '#bfdbfe', '#1d4ed8', 2.5))
    e.append(circle(512, 262, 13, '#bfdbfe', '#1d4ed8', 2.5))
    e.append(circle(488, 262, 4, '#1d4ed8', '#1d4ed8', 1))
    e.append(circle(512, 262, 4, '#1d4ed8', '#1d4ed8', 1))
    # sperm 2 -> polar nuclei
    e.append(circle(522, 336, 8, '#fde68a', '#b45309', 2.5))
    e.append(path('M 528 340 C 538 346, 544 348, 552 346', 'none', '#b45309', 2.5))
    e.append(arr(516, 328, 504, 280, '#2563eb', 3))
    # endosperm
    e.append(circle(578, 206, 22, '#bbf7d0', '#047857', 2.5))
    for dx, dy in [(-7, -4), (6, -5), (0, 7)]:
        e.append(circle(578 + dx, 206 + dy, 4, '#047857', '#047857', 1))
    e.append(path('M 522 250 Q 556 250 566 224', 'none', '#047857', 2.5, ' marker-end="url(#arrow)"'))
    # result boxes
    e.append(rect(50, 498, 360, 58, '#ffffff', '#15803d', 2.5, 14))
    e.append(t(230, 533, 'Ovary develops into fruit', 17, 'middle', 700, '#166534'))
    e.append(rect(530, 498, 380, 58, '#ffffff', '#b45309', 2.5, 14))
    e.append(t(720, 533, 'Ovule develops into seed', 17, 'middle', 700, '#92400e'))
    e.append(arr(300, 496, 340, 390, '#15803d', 3))
    e.append(arr(650, 496, 598, 380, '#b45309', 3))
    # labels
    e.append(lab(392, 356, 250, 430, 'male gamete', 'end', 16))
    e.append(lab(302, 304, 250, 318, 'egg', 'end', 16))
    e.append(lab(312, 226, 250, 212, 'zygote (2n)', 'end', 16))
    e.append(lab(500, 268, 706, 372, 'polar nuclei', 'start'))
    e.append(lab(592, 192, 706, 160, 'endosperm (3n)', 'start'))
    return wrap('Double fertilisation in outline', 'One male gamete fuses with the egg to form the zygote, and the other fuses with the polar nuclei to form the endosperm. The ovary becomes the fruit and the ovule becomes the seed.', e)

save('icse-9-pollination-and-fertilisation-1.svg', f1())
save('icse-9-pollination-and-fertilisation-2.svg', f2())
print('ok pollination')
