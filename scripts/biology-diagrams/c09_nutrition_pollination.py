import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def f1():
    e = []
    # gum and jaw
    e.append(rect(240, 395, 500, 165, '#fecdd3', '#be123c', 3, 30))
    for gx in range(280, 720, 34):
        e.append(circle(gx, 415, 5, '#fda4af', '#be123c', 1.2))
    # tooth roots
    for d in ['M 402 380 C 402 440, 420 500, 436 548 L 466 548 C 474 500, 478 440, 478 380 Z',
              'M 558 380 C 558 440, 540 500, 524 548 L 494 548 C 486 500, 482 440, 482 380 Z']:
        e.append(path(d, '#fef3c7', '#0f172a', 3))
    # root canals
    e.append(path('M 452 392 C 450 450, 448 500, 448 544', 'none', '#dc2626', 2.5))
    e.append(path('M 456 392 C 458 450, 460 500, 462 544', 'none', '#2563eb', 2.5))
    e.append(path('M 508 392 C 510 450, 512 500, 508 544', 'none', '#dc2626', 2.5))
    e.append(path('M 512 392 C 514 450, 516 500, 518 544', 'none', '#2563eb', 2.5))
    # crown: enamel, dentine, pulp
    e.append(path('M 370 210 Q 380 138 480 138 Q 580 138 590 210 L 610 382 Q 590 402 480 402 Q 370 402 350 382 Z', '#ffffff', '#0f172a', 3))
    e.append(path('M 392 218 Q 400 164 480 164 Q 560 164 568 218 L 586 368 Q 570 386 480 386 Q 390 386 374 368 Z', '#fde68a', '#a16207', 2))
    e.append(path('M 440 240 Q 480 214 520 240 L 534 366 Q 480 392 426 366 Z', '#fecaca', '#b91c1c', 2))
    e.append(path('M 466 246 C 462 290, 470 330, 464 372', 'none', '#dc2626', 2.5))
    e.append(path('M 480 244 C 484 290, 478 330, 484 376', 'none', '#2563eb', 2.5))
    e.append(path('M 494 248 C 496 290, 500 330, 498 370', 'none', '#dc2626', 2))
    # labels
    e.append(lab(388, 178, 300, 160, 'crown', 'end'))
    e.append(lab(372, 300, 300, 250, 'enamel', 'end'))
    e.append(lab(396, 346, 300, 340, 'dentine', 'end'))
    e.append(lab(284, 440, 300, 470, 'gum', 'end'))
    e.append(lab(482, 268, 650, 250, 'pulp (nerves, blood vessels)', 'start', 16))
    e.append(lab(470, 516, 650, 500, 'root', 'start'))
    e.append(t(480, 585, 'Crown = the part above the gum. Root = the part fixed in the jaw.', 14, 'middle', 400, '#475569'))
    return wrap('Section of a tooth', 'Longitudinal section of a tooth showing the crown, enamel, dentine, pulp with nerves and blood vessels, root and gum.', e)

def f2():
    e = []
    e.append(path('M 330 78 Q 480 58 630 78 L 652 560 L 308 560 Z', '#f1f5f9', '#cbd5e1', 2.5))
    # mouth and salivary gland
    e.append(ellipse(480, 118, 42, 17, '#fecaca', '#b91c1c', 2.5))
    e.append(line(447, 118, 513, 118, '#b91c1c', 1.5))
    e.append(ellipse(420, 150, 23, 13, '#fde68a', '#b45309', 2.5))
    e.append(line(440, 150, 462, 128, '#b45309', 2))
    # oesophagus
    e.append(path('M 480 135 L 480 238', 'none', '#b91c1c', 11))
    e.append(path('M 480 135 L 480 238', 'none', '#fca5a5', 6))
    # liver
    e.append(path('M 338 250 Q 400 238 440 256 L 442 300 Q 392 314 350 300 Z', '#d97706', '#92400e', 2.5))
    # stomach
    e.append(path('M 442 236 C 390 236, 372 292, 398 322 C 430 354, 502 346, 502 300 C 502 274, 482 260, 472 240 Z', '#fecaca', '#b91c1c', 2.5))
    # pancreas
    e.append(path('M 505 318 Q 546 312 562 328 Q 542 344 505 336 Z', '#fde68a', '#b45309', 2.5))
    # large intestine frame
    d = 'M 400 505 L 400 368 Q 400 348 420 348 L 540 348 Q 560 348 560 368 L 560 490 Q 560 512 530 516 L 480 520 L 480 538'
    e.append(path(d, 'none', '#b45309', 19))
    e.append(path(d, 'none', '#fcd34d', 13))
    # small intestine coil
    d2 = 'M 445 372 C 505 362, 522 390, 462 394 C 412 398, 420 422, 480 420 C 530 418, 532 446, 470 448 C 422 450, 430 476, 488 476'
    e.append(path(d2, 'none', '#b91c1c', 14))
    e.append(path(d2, 'none', '#fca5a5', 9))
    # anus
    e.append(ellipse(480, 548, 15, 8, '#7f1d1d', '#450a0a', 2))
    # villus inset card
    e.append(rect(716, 86, 218, 196, '#ffffff', '#94a3b8', 2, 14))
    e.append(t(825, 112, 'villus', 17, 'middle', 700))
    e.append(path('M 760 268 L 760 186 Q 760 138 825 138 Q 890 138 890 186 L 890 268 Z', '#fecaca', '#b91c1c', 2.5))
    e.append(path('M 770 264 L 770 188 Q 770 150 825 150 Q 880 150 880 188 L 880 264', 'none', '#ffffff', 2.5, ' stroke-dasharray="5 4"'))
    e.append(path('M 806 262 C 798 220, 814 190, 808 160', 'none', '#dc2626', 3))
    e.append(path('M 846 262 C 854 220, 838 190, 844 160', 'none', '#2563eb', 3))
    e.append(path('M 826 262 C 824 220, 828 190, 826 164', 'none', '#eab308', 3))
    e.append(t(825, 304, 'finger-like projection that absorbs food', 12.5, 'middle', 400, '#475569'))
    e.append(lab(505, 368, 760, 284, '', 'start'))
    # labels
    e.append(lab(442, 114, 260, 108, 'mouth', 'end'))
    e.append(lab(400, 148, 260, 158, 'salivary gland', 'end'))
    e.append(lab(472, 200, 260, 214, 'oesophagus', 'end'))
    e.append(lab(362, 282, 260, 285, 'liver', 'end'))
    e.append(lab(398, 306, 260, 360, 'stomach', 'end'))
    e.append(lab(398, 470, 260, 460, 'large intestine', 'end'))
    e.append(lab(556, 330, 650, 300, 'pancreas', 'start'))
    e.append(lab(500, 424, 650, 396, 'small intestine', 'start'))
    e.append(lab(494, 548, 650, 548, 'anus', 'start'))
    return wrap('Human digestive system in outline', 'Outline of the human digestive system with the mouth, salivary gland, oesophagus, stomach, liver, pancreas, small intestine, large intestine, anus and a villus inset.', e)

save('icse-9-nutrition-1.svg', f1())
save('icse-9-nutrition-2.svg', f2())
print('ok nutrition')
