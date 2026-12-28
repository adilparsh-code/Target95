import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def p1():
    e = []
    e.append(t(480, 100, 'Photosynthesis: overall equation and site', 20, 'middle', 700))
    e.append(t(480, 132, '6 CO2 + 6 H2O + light energy  ->  C6H12O6 + 6 O2', 17, 'middle', 600, '#1d4ed8'))
    e.append(t(480, 160, 'Chlorophyll traps light; the reaction happens in chloroplasts.', 13, 'middle', 400, '#475569'))
    # leaf cross section
    e.append(rect(120, 220, 720, 260, '#dcfce7', '#15803d', 3, 24))
    e.append(t(480, 250, 'Leaf (cross section)', 16, 'middle', 700))
    # upper epidermis
    e.append(rect(120, 270, 720, 30, '#bbf7d0', '#15803d', 2, 0))
    e.append(t(200, 290, 'upper epidermis', 12, 'start', 400, '#475569'))
    # palisade
    for i in range(6):
        x = 160 + i*105
        e.append(rect(x, 305, 60, 90, '#86efac', '#15803d', 2, 10))
        e.append(circle(x+30, 350, 14, '#16a34a', '#15803d', 1.5))
    e.append(t(200, 410, 'palisade mesophyll (most chloroplasts)', 12, 'start', 400, '#475569'))
    # spongy
    e.append(rect(120, 400, 720, 60, '#d9f99d', '#15803d', 2, 0))
    e.append(t(200, 445, 'spongy mesophyll (air spaces)', 12, 'start', 400, '#475569'))
    # lower epidermis with stomata
    e.append(rect(120, 460, 720, 20, '#bbf7d0', '#15803d', 2, 0))
    for sx in [200, 360, 520, 680]:
        e.append(ellipse(sx, 470, 18, 6, '#93c5fd', '#1d4ed8', 2))
    e.append(t(480, 495, 'stomata (lower epidermis): CO2 in, O2 out', 12, 'middle', 400, '#475569'))
    # inputs/outputs
    e.append(arr(480, 200, 480, 220, '#2563eb', 4))
    e.append(t(480, 192, 'light', 13, 'middle', 600, '#2563eb'))
    e.append(t(80, 320, 'CO2', 14, 'end', 700, '#2563eb'))
    e.append(arr(100, 320, 120, 320, '#2563eb', 4))
    e.append(t(880, 320, 'O2', 14, 'start', 700, '#15803d'))
    e.append(arr(840, 320, 860, 320, '#15803d', 4))
    e.append(t(480, 520, 'Chloroplasts in palisade cells contain chlorophyll, which absorbs light.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 544, 'Water reaches the leaf through xylem; food (glucose) leaves through phloem.', 13, 'middle', 400, '#475569'))
    return wrap('Photosynthesis: leaf and chloroplast', 'Cross section of a leaf showing palisade mesophyll with chloroplasts, spongy mesophyll, and stomata; overall equation at top.', e)

def p2():
    e = []
    e.append(t(480, 100, 'Chloroplast structure', 20, 'middle', 700))
    e.append(t(480, 132, 'The site of photosynthesis inside a plant cell.', 14, 'middle', 400, '#475569'))
    # outer membrane
    e.append(rect(200, 180, 560, 320, '#dcfce7', '#15803d', 3, 26))
    e.append(t(260, 210, 'outer membrane', 13, 'start', 400, '#475569'))
    # inner membrane
    e.append(rect(220, 200, 520, 280, '#bbf7d0', '#15803d', 2, 22))
    e.append(t(260, 230, 'inner membrane', 13, 'start', 400, '#475569'))
    # stroma
    e.append(rect(240, 220, 480, 240, '#fef9c3', '#a16207', 1.5, 18, ' stroke-dasharray="4 3"'))
    e.append(t(480, 260, 'stroma', 16, 'middle', 700, '#a16207'))
    e.append(t(480, 286, '(dark reactions / Calvin cycle)', 13, 'middle', 400, '#475569'))
    # thylakoids
    for i in range(4):
        y = 320 + i*36
        e.append(rect(270, y, 420, 24, '#93c5fd', '#1d4ed8', 2, 12))
        e.append(t(480, y+17, 'thylakoid (light reactions)', 12, 'middle', 600, '#1d4ed8'))
    # grana
    e.append(rect(280, 320, 60, 144, '#60a5fa', '#1d4ed8', 2, 8, ' fill-opacity="0.4"'))
    e.append(t(310, 478, 'granum (stack of thylakoids)', 12, 'middle', 400, '#475569'))
    # labels
    e.append(lab(200, 340, 100, 300, 'stroma', 'end'))
    e.append(lab(760, 340, 860, 300, 'thylakoid', 'start'))
    e.append(t(480, 520, 'Light reactions occur in thylakoid membranes; dark reactions occur in stroma.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 544, 'Chlorophyll in thylakoids absorbs light and produces ATP and NADPH.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 568, 'The stroma uses ATP and NADPH to fix CO2 into glucose.', 13, 'middle', 400, '#475569'))
    return wrap('Chloroplast structure', 'Chloroplast with outer and inner membranes, stroma, thylakoids and grana; light reactions in thylakoids, dark reactions in stroma.', e)

save('icse-10-photosynthesis-1.svg', p1())
save('icse-10-photosynthesis-2.svg', p2())
print('done photosynthesis')
