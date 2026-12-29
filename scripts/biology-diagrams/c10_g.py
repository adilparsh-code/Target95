import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def r1():
    e = []
    e.append(t(480, 100, 'Human male reproductive system', 20, 'middle', 700))
    # bladder
    e.append(rect(400, 150, 160, 60, '#fef3c7', '#a16207', 2.5, 12))
    e.append(t(480, 186, 'urinary bladder', 13, 'middle', 400, '#475569'))
    # testes
    e.append(ellipse(360, 420, 40, 50, '#fecaca', '#b91c1c', 3))
    e.append(ellipse(600, 420, 40, 50, '#fecaca', '#b91c1c', 3))
    e.append(t(360, 490, 'testis', 13, 'middle', 600))
    e.append(t(600, 490, 'testis', 13, 'middle', 600))
    # scrotum
    e.append(rect(300, 390, 360, 90, '#fde68a', '#b45309', 2, 20, ' fill-opacity="0.4"'))
    e.append(t(480, 500, 'scrotum', 13, 'middle', 400, '#475569'))
    # vas deferens
    e.append(path('M 360 370 C 380 300, 420 260, 460 210', 'none', '#334155', 3))
    e.append(path('M 600 370 C 580 300, 540 260, 500 210', 'none', '#334155', 3))
    e.append(t(480, 220, 'vas deferens', 12, 'middle', 400, '#475569'))
    # urethra
    e.append(rect(460, 210, 40, 200, '#bfdbfe', '#1d4ed8', 2, 10))
    e.append(t(520, 310, 'urethra', 12, 'start', 400, '#475569'))
    # penis
    e.append(rect(440, 410, 80, 60, '#fecaca', '#b91c1c', 2.5, 12))
    e.append(t(480, 446, 'penis', 12, 'middle', 400, '#475569'))
    # prostate
    e.append(ellipse(480, 260, 30, 20, '#e9d5ff', '#7c3aed', 2.5))
    e.append(t(520, 266, 'prostate', 12, 'start', 400, '#475569'))
    e.append(t(480, 540, 'Testes produce sperm and testosterone; sperm travel via vas deferens.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 564, 'The scrotum keeps the testes cooler than body temperature for sperm production.', 13, 'middle', 400, '#475569'))
    return wrap('Male reproductive system', 'Male reproductive organs: testes, scrotum, vas deferens, prostate, urethra and penis.', e)

def r2():
    e = []
    e.append(t(480, 100, 'Human female reproductive system', 20, 'middle', 700))
    # uterus
    e.append(rect(380, 220, 200, 160, '#fce7f3', '#be185d', 3, 24))
    e.append(t(480, 300, 'uterus', 16, 'middle', 700, '#be185d'))
    # fallopian tubes
    e.append(path('M 380 250 C 300 230, 260 260, 220 300', 'none', '#334155', 3))
    e.append(path('M 580 250 C 660 230, 700 260, 740 300', 'none', '#334155', 3))
    e.append(t(290, 220, 'fallopian tube', 12, 'middle', 400, '#475569'))
    e.append(t(670, 220, 'fallopian tube', 12, 'middle', 400, '#475569'))
    # ovaries
    e.append(ellipse(200, 310, 30, 22, '#fecaca', '#b91c1c', 3))
    e.append(ellipse(760, 310, 30, 22, '#fecaca', '#b91c1c', 3))
    e.append(t(200, 350, 'ovary', 13, 'middle', 600))
    e.append(t(760, 350, 'ovary', 13, 'middle', 600))
    # cervix and vagina
    e.append(rect(440, 380, 80, 60, '#fde68a', '#b45309', 2.5, 12))
    e.append(t(480, 416, 'cervix', 12, 'middle', 400, '#475569'))
    e.append(rect(450, 440, 60, 90, '#fde68a', '#b45309', 2.5, 12))
    e.append(t(480, 490, 'vagina', 12, 'middle', 400, '#475569'))
    # labels
    e.append(t(480, 200, 'fundus', 12, 'middle', 400, '#475569'))
    e.append(t(480, 560, 'Ovaries produce eggs and hormones (oestrogen, progesterone).', 13, 'middle', 400, '#475569'))
    e.append(t(480, 584, 'Fertilisation usually occurs in the fallopian tube; the embryo implants in the uterus.', 13, 'middle', 400, '#475569'))
    return wrap('Female reproductive system', 'Female reproductive organs: ovaries, fallopian tubes, uterus, cervix and vagina.', e)

def s1():
    e = []
    e.append(t(480, 100, 'Human eye: structure', 20, 'middle', 700))
    # eyeball
    e.append(circle(480, 300, 140, '#f1f5f9', '#334155', 3))
    # cornea
    e.append(path('M 340 300 Q 300 300 340 220', 'none', '#1d4ed8', 4))
    e.append(path('M 340 300 Q 300 300 340 380', 'none', '#1d4ed8', 4))
    e.append(t(290, 300, 'cornea', 12, 'end', 600, '#1d4ed8'))
    # iris
    e.append(circle(420, 300, 40, '#a7f3d0', '#047857', 2.5))
    e.append(t(420, 306, 'iris', 12, 'middle', 600))
    # pupil
    e.append(circle(420, 300, 16, '#0f172a', '#0f172a', 2))
    e.append(t(420, 340, 'pupil', 11, 'middle', 400, '#475569'))
    # lens
    e.append(ellipse(470, 300, 14, 30, '#fde68a', '#b45309', 2.5))
    e.append(t(470, 345, 'lens', 11, 'middle', 400, '#475569'))
    # retina
    e.append(path('M 620 180 Q 640 300 620 420', 'none', '#dc2626', 4))
    e.append(t(660, 300, 'retina', 12, 'start', 600, '#dc2626'))
    # optic nerve
    e.append(line(620, 300, 760, 300, '#7c3aed', 3))
    e.append(t(780, 306, 'optic nerve', 12, 'start', 600, '#7c3aed'))
    # labels
    e.append(t(480, 480, 'Light enters through the cornea and pupil, is focused by the lens onto the retina.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 504, 'The retina converts light into nerve impulses sent to the brain via the optic nerve.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 528, 'The iris controls the size of the pupil; the ciliary body changes the lens shape.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 560, 'Key idea: cornea + lens focus light; retina detects it.', 13, 'middle', 600, '#1d4ed8'))
    return wrap('Human eye', 'Structure of the human eye: cornea, iris, pupil, lens, retina and optic nerve.', e)

def s2():
    e = []
    e.append(t(480, 100, 'Human ear: structure', 20, 'middle', 700))
    # outer ear
    e.append(path('M 180 200 Q 120 300 180 400', 'none', '#334155', 4))
    e.append(t(140, 300, 'pinna', 12, 'end', 600))
    e.append(rect(180, 285, 120, 30, '#fde68a', '#b45309', 2.5, 8))
    e.append(t(240, 330, 'ear canal', 11, 'middle', 400, '#475569'))
    # eardrum
    e.append(line(300, 270, 300, 330, '#dc2626', 4))
    e.append(t(300, 250, 'eardrum', 11, 'middle', 600, '#dc2626'))
    # middle ear bones
    for i,name in enumerate(['malleus','incus','stapes']):
        cx = 340 + i*60
        e.append(circle(cx, 300, 14, '#bfdbfe', '#1d4ed8', 2.5))
        e.append(t(cx, 330, name, 10, 'middle', 400, '#475569'))
    e.append(t(420, 250, 'ossicles', 12, 'middle', 600))
    # inner ear
    e.append(circle(560, 300, 40, '#e9d5ff', '#7c3aed', 3))
    e.append(t(560, 306, 'cochlea', 12, 'middle', 600, '#7c3aed'))
    e.append(circle(640, 260, 18, '#e9d5ff', '#7c3aed', 2.5))
    e.append(t(640, 230, 'semicircular', 10, 'middle', 400, '#475569'))
    e.append(t(640, 244, 'canals', 10, 'middle', 400, '#475569'))
    # auditory nerve
    e.append(line(600, 300, 760, 300, '#7c3aed', 3))
    e.append(t(780, 306, 'auditory nerve', 12, 'start', 600, '#7c3aed'))
    e.append(t(480, 400, 'Sound waves travel: pinna -> ear canal -> eardrum -> ossicles -> cochlea.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 424, 'The cochlea converts vibrations into nerve impulses sent to the brain.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 448, 'Semicircular canals help maintain balance.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 480, 'Key idea: outer ear collects, middle ear amplifies, inner ear detects.', 13, 'middle', 600, '#1d4ed8'))
    return wrap('Human ear', 'Structure of the human ear: outer ear (pinna, ear canal), middle ear (eardrum, ossicles), inner ear (cochlea, semicircular canals).', e)

def t1():
    e = []
    e.append(t(480, 100, 'Transpiration: pathway of water', 20, 'middle', 700))
    e.append(t(480, 156, 'Water moves from soil to air through the plant.', 14, 'middle', 400, '#475569'))
    # plant
    # roots
    e.append(rect(440, 460, 80, 60, '#dcfce7', '#15803d', 3, 12))
    e.append(t(480, 496, 'roots', 13, 'middle', 600))
    # stem
    e.append(rect(470, 260, 20, 200, '#86efac', '#15803d', 2.5, 6))
    # leaves
    for i in range(3):
        x = 360 + i*120
        e.append(ellipse(x, 230, 50, 28, '#86efac', '#15803d', 2.5))
    e.append(t(480, 200, 'leaves', 13, 'middle', 600))
    # soil water
    e.append(circle(480, 540, 12, '#93c5fd', '#2563eb', 2))
    e.append(t(480, 566, 'soil water', 12, 'middle', 400, '#2563eb'))
    e.append(arr(480, 528, 480, 470, '#2563eb', 4))
    # xylem
    e.append(t(510, 360, 'xylem', 12, 'start', 600, '#1d4ed8'))
    e.append(arr(480, 460, 480, 260, '#1d4ed8', 4))
    # transpiration
    for i in range(3):
        x = 360 + i*120
        e.append(arr(x, 202, x, 150, '#dc2626', 4))
    e.append(t(480, 130, 'water vapour (transpiration)', 13, 'middle', 600, '#dc2626'))
    # stomata
    e.append(t(480, 260, 'stomata on leaf surface', 12, 'middle', 400, '#475569'))
    e.append(t(480, 590, 'Transpiration pull draws water up the xylem from roots to leaves.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 614, 'It cools the plant and helps mineral transport.', 13, 'middle', 400, '#475569'))
    return wrap('Transpiration', 'Pathway of water from soil through roots and xylem to leaves, then lost as vapour through stomata.', e, height=640)

def t2():
    e = []
    e.append(t(480, 100, 'Factors affecting transpiration rate', 20, 'middle', 700))
    factors = [('Light', 'stomata open in light -> faster', '#dcfce7'),
               ('Temperature', 'higher temp -> faster evaporation', '#fecaca'),
               ('Humidity', 'high humidity -> slower', '#bfdbfe'),
               ('Wind', 'moving air removes vapour -> faster', '#fef3c7'),
               ('Leaf surface', 'more stomata -> faster', '#e9d5ff')]
    y0 = 170
    for i,(name, desc, fill) in enumerate(factors):
        y = y0 + i*80
        e.append(rect(160, y, 260, 60, fill, '#334155', 2.5, 12))
        e.append(t(290, y+26, name, 16, 'middle', 700))
        e.append(t(290, y+48, desc, 11, 'middle', 400, '#475569'))
    # potometer
    e.append(t(680, 170, 'Potometer (measures rate)', 16, 'middle', 700))
    e.append(rect(600, 200, 160, 40, '#f1f5f9', '#334155', 2.5, 8))
    e.append(t(680, 226, 'shoot', 12, 'middle', 400))
    e.append(rect(640, 240, 80, 60, '#93c5fd', '#1d4ed8', 2.5, 8))
    e.append(t(680, 276, 'water reservoir', 11, 'middle', 400, '#475569'))
    e.append(line(680, 300, 680, 360, '#1d4ed8', 3))
    e.append(circle(680, 370, 8, '#1d4ed8', '#1d4ed8', 2))
    e.append(t(680, 400, 'air bubble moves', 11, 'middle', 400, '#475569'))
    e.append(t(680, 420, 'as water is absorbed', 11, 'middle', 400, '#475569'))
    e.append(t(480, 590, 'Rate = distance moved by bubble / time.', 13, 'middle', 600, '#1d4ed8'))
    return wrap('Factors affecting transpiration', 'Factors that change transpiration rate plus a simple potometer setup.', e)

save('icse-10-reproductive-system-1.svg', r1())
save('icse-10-reproductive-system-2.svg', r2())
save('icse-10-sense-organs-1.svg', s1())
save('icse-10-sense-organs-2.svg', s2())
save('icse-10-transpiration-1.svg', t1())
save('icse-10-transpiration-2.svg', t2())
print('done batch 3')
