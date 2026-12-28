import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def e1():
    e = []
    # body outline
    e.append(circle(480, 92, 46, '#f1f5f9', '#94a3b8', 3))
    e.append(rect(458, 130, 44, 34, '#f1f5f9', '#94a3b8', 3, 8))
    e.append(rect(392, 155, 176, 245, '#f1f5f9', '#94a3b8', 3, 44))
    e.append(rect(344, 172, 34, 190, '#f1f5f9', '#94a3b8', 3, 17))
    e.append(rect(582, 172, 34, 190, '#f1f5f9', '#94a3b8', 3, 17))
    e.append(rect(404, 392, 46, 150, '#f1f5f9', '#94a3b8', 3, 20))
    e.append(rect(510, 392, 46, 150, '#f1f5f9', '#94a3b8', 3, 20))
    # brain, pituitary, hypothalamus
    e.append(ellipse(480, 92, 32, 24, '#fde68a', '#b45309', 2.5))
    e.append(circle(480, 120, 7, '#dc2626', '#7f1d1d', 2))
    # thyroid with parathyroids
    e.append(ellipse(470, 170, 10, 17, '#c4b5fd', '#6d28d9', 2.5))
    e.append(ellipse(490, 170, 10, 17, '#c4b5fd', '#6d28d9', 2.5))
    e.append(rect(474, 164, 12, 12, '#c4b5fd', 'none', 0, 3))
    e.append(circle(464, 182, 2.6, '#f59e0b', '#92400e', 1))
    e.append(circle(496, 182, 2.6, '#f59e0b', '#92400e', 1))
    # kidneys and adrenal glands
    e.append(ellipse(430, 330, 22, 32, '#fecaca', '#b91c1c', 2.5))
    e.append(ellipse(530, 330, 22, 32, '#fecaca', '#b91c1c', 2.5))
    e.append(poly([(410, 302), (430, 288), (450, 302)], '#f59e0b', '#92400e', 2.5))
    e.append(poly([(510, 302), (530, 288), (550, 302)], '#f59e0b', '#92400e', 2.5))
    # pancreas
    e.append(path('M 452 374 Q 480 364 512 372 Q 524 380 508 390 Q 478 398 452 388 Z', '#fde047', '#a16207', 2.5))
    # gonads
    e.append(circle(456, 428, 11, '#f9a8d4', '#be185d', 2.5))
    e.append(circle(504, 428, 11, '#f9a8d4', '#be185d', 2.5))
    # labels right
    e.append(lab(487, 118, 700, 118, 'pituitary gland', 'start', 15))
    e.append(t(704, 140, '(below the hypothalamus)', 12.5, 'start', 400, '#475569'))
    e.append(lab(500, 178, 700, 230, 'thyroid gland', 'start', 15))
    e.append(lab(498, 186, 700, 300, 'parathyroid glands', 'start', 15))
    e.append(t(704, 322, '(four small glands on the thyroid)', 12.5, 'start', 400, '#475569'))
    e.append(lab(512, 430, 700, 450, 'gonads (testes or ovaries)', 'start', 15))
    # labels left
    e.append(lab(416, 300, 280, 300, 'adrenal glands (on the kidneys)', 'end', 15))
    e.append(lab(452, 380, 280, 392, 'pancreas', 'end', 15))
    e.append(t(480, 578, 'The hypothalamus controls the pituitary. The pituitary controls several other glands.', 13.5, 'middle', 400, '#475569'))
    return wrap('Position of the major endocrine glands', 'Position of the major endocrine glands: pituitary below the hypothalamus, thyroid and parathyroids in the neck, adrenal glands above the kidneys, pancreas in the abdomen and gonads in the pelvis.', e)

def e2():
    e = []
    boxes = [
        (70, 130, 320, 92, '#dbeafe', '#1d4ed8', 'Blood glucose rises', 'after a meal'),
        (570, 130, 320, 92, '#dcfce7', '#16a34a', 'Pancreas releases insulin', 'into the blood'),
        (570, 360, 320, 96, '#fef3c7', '#d97706', 'Uptake and storage', 'cells take up glucose; liver stores glycogen'),
        (70, 360, 320, 92, '#fce7f3', '#be185d', 'Blood glucose falls', 'to the normal level'),
    ]
    for x, y, w, h, bg, bc, l1, l2 in boxes:
        e.append(rect(x, y, w, h, bg, bc, 3, 18))
        e.append(t(x + w / 2, y + 40, l1, 18, 'middle', 700))
        e.append(t(x + w / 2, y + 68, l2, 13.5, 'middle', 600, '#334155'))
    e.append(arr(396, 176, 560, 176, '#475569', 5))
    e.append(arr(730, 228, 730, 350, '#475569', 5))
    e.append(arr(564, 408, 400, 408, '#475569', 5))
    e.append(arr(230, 354, 230, 232, '#475569', 5))
    e.append(t(478, 156, 'insulin released', 14, 'middle', 700, '#166534'))
    e.append(t(712, 292, 'insulin', 14, 'middle', 700, '#166534', True))
    e.append(t(482, 388, 'uptake / storage', 14, 'middle', 700, '#92400e'))
    e.append(t(206, 300, 'insulin secretion stops', 14, 'middle', 700, '#9f1239'))
    e.append(rect(150, 496, 660, 70, '#f8fafc', '#94a3b8', 2.5, 16))
    e.append(t(480, 524, 'If blood glucose falls too low: the pancreas releases glucagon.', 15, 'middle', 700))
    e.append(t(480, 550, 'The liver breaks down stored glycogen and releases glucose into the blood.', 14, 'middle', 400, '#475569'))
    return wrap('Blood glucose feedback loop', 'Rising blood glucose after a meal makes the pancreas release insulin. Cells take up glucose and the liver stores glycogen, so glucose falls and insulin secretion stops. If glucose falls too low, glucagon releases stored glycogen.', e)

def x1():
    e = []
    # renal artery and glomerulus inside Bowman's capsule
    e.append(path('M 60 112 C 130 112, 160 140, 206 158', 'none', '#b91c1c', 14))
    e.append(path('M 60 112 C 130 112, 160 140, 206 158', 'none', '#f87171', 9))
    e.append(circle(256, 180, 60, '#fee2e2', '#b91c1c', 3.5))
    e.append(circle(256, 180, 34, '#fecaca', '#b91c1c', 2.5))
    for d in ['M 232 176 C 246 156, 268 160, 276 178', 'M 236 190 C 250 206, 272 200, 280 184', 'M 248 164 C 262 176, 250 196, 236 184']:
        e.append(path(d, 'none', '#dc2626', 3))
    # efferent arteriole leaving
    e.append(path('M 286 142 C 300 124, 312 112, 330 104', 'none', '#b91c1c', 8))
    # tubule: proximal, loop of Henle, distal
    prox = 'M 316 186 C 344 162, 368 214, 398 194 C 420 180, 430 204, 442 228'
    loop = 'M 442 228 C 448 280, 438 420, 448 462 C 452 486, 494 486, 498 462 C 506 420, 494 280, 500 228'
    dist = 'M 500 228 C 516 190, 558 262, 590 232 C 606 216, 632 228, 662 226'
    for d in [prox, loop, dist]:
        e.append(path(d, 'none', '#b45309', 20))
        e.append(path(d, 'none', '#fde68a', 13))
    # collecting duct
    e.append(rect(664, 100, 40, 420, '#fde68a', '#b45309', 4, 18))
    e.append(line(684, 120, 684, 500, '#f59e0b', 2.5, ' stroke-dasharray="8 8"'))
    e.append(arr(684, 518, 684, 566, '#b45309', 5))
    e.append(t(706, 564, 'to pelvis and ureter', 14, 'start', 600, '#92400e'))
    # labels
    e.append(t(60, 96, 'renal artery', 16, 'start', 700, '#991b1b'))
    e.append(lab(240, 170, 60, 152, 'glomerulus', 'start', 16))
    e.append(lab(226, 228, 60, 336, "Bowman's capsule", 'start', 16))
    e.append(lab(382, 198, 60, 396, 'proximal convoluted tubule', 'start', 15))
    e.append(lab(446, 424, 60, 456, 'loop of Henle', 'start', 16))
    e.append(lab(560, 216, 250, 122, 'distal convoluted tubule', 'start', 15))
    e.append(lab(704, 148, 760, 130, 'collecting duct', 'start', 16))
    e.append(t(480, 590, 'Glomerulus filters blood; the tubules reabsorb useful substances; urine drains to the pelvis and ureter.', 13, 'middle', 400, '#475569'))
    return wrap('Structure of a nephron', 'Nephron: renal artery to afferent arteriole, glomerulus in Bowman\'s capsule (filtration), proximal convoluted tubule (reabsorption), loop of Henle, distal convoluted tubule, collecting duct to the pelvis and ureter.', e)

def x2():
    e = []
    # torso outline
    e.append(rect(270, 76, 420, 480, 'none', '#e2e8f0', 3, 60))
    # aorta and vena cava
    e.append(rect(444, 92, 28, 296, '#fecaca', '#b91c1c', 3, 12))
    e.append(rect(496, 92, 28, 296, '#bfdbfe', '#1d4ed8', 3, 12))
    # kidneys
    e.append(ellipse(362, 200, 54, 74, '#fca5a5', '#991b1b', 4))
    e.append(ellipse(598, 200, 54, 74, '#fca5a5', '#991b1b', 4))
    e.append(ellipse(408, 205, 12, 24, '#f8fafc', '#991b1b', 2))
    e.append(ellipse(552, 205, 12, 24, '#f8fafc', '#991b1b', 2))
    # renal artery and vein connections
    e.append(line(444, 240, 416, 232, '#dc2626', 9))
    e.append(line(416, 252, 496, 264, '#2563eb', 7))
    e.append(line(472, 254, 546, 240, '#dc2626', 9))
    e.append(line(546, 222, 524, 222, '#2563eb', 7))
    # ureters
    for d in ['M 400 268 C 400 340, 440 380, 462 414', 'M 560 268 C 560 340, 520 380, 498 414']:
        e.append(path(d, 'none', '#b45309', 16))
        e.append(path(d, 'none', '#fde68a', 10))
    # bladder and urethra
    e.append(ellipse(480, 458, 74, 58, '#fde68a', '#b45309', 4))
    e.append(rect(466, 508, 28, 62, '#fde68a', '#b45309', 3.5, 10))
    e.append(t(480, 460, 'urine', 13, 'middle', 600, '#92400e'))
    # labels
    e.append(lab(330, 150, 70, 128, 'kidney', 'start', 17))
    e.append(lab(428, 242, 70, 286, 'renal artery', 'start', 17))
    e.append(lab(406, 332, 70, 380, 'ureter', 'start', 17))
    e.append(lab(414, 452, 70, 476, 'urinary bladder', 'start', 17))
    e.append(lab(492, 542, 640, 542, 'urethra', 'start', 17))
    e.append(t(480, 590, 'Urea is made in the liver. The renal artery carries it to the kidneys, which filter it out as urine.', 13, 'middle', 400, '#475569'))
    return wrap('Kidney, ureter and bladder', 'The kidney filters blood from the renal artery; the ureter carries urine to the urinary bladder for storage; the urethra expels it. Urea made in the liver arrives in the blood.', e)

save('icse-10-endocrine-system-1.svg', e1())
save('icse-10-endocrine-system-2.svg', e2())
save('icse-10-excretory-system-1.svg', x1())
save('icse-10-excretory-system-2.svg', x2())
print('ok c10 c')
