import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import *

def w1():
    e = []
    e.append(t(480, 100, 'Types of pollution and their sources', 20, 'middle', 700))
    types = [('Air pollution', '#fecaca', 'vehicle exhaust, factories, burning waste'),
             ('Water pollution', '#bfdbfe', 'sewage, industrial waste, fertilisers'),
             ('Land pollution', '#fef3c7', 'plastic, garbage, chemicals in soil'),
             ('Noise pollution', '#e9d5ff', 'traffic, machines, loudspeakers')]
    y0 = 170
    for i,(name, fill, src) in enumerate(types):
        y = y0 + i*100
        e.append(rect(120, y, 300, 70, fill, '#334155', 2.5, 14))
        e.append(t(270, y+28, name, 16, 'middle', 700))
        e.append(t(270, y+50, src, 12, 'middle', 400, '#475569'))
        e.append(arr(420, y+35, 500, y+35, '#64748b', 3))
    # effects
    e.append(t(620, 170, 'Effects on health', 16, 'middle', 700))
    effects = ['respiratory diseases', 'water-borne diseases', 'soil degradation', 'stress, hearing loss']
    for i,ef in enumerate(effects):
        y = 200 + i*100
        e.append(rect(500, y, 260, 40, '#f1f5f9', '#64748b', 2, 10))
        e.append(t(630, y+26, ef, 13, 'middle', 400))
    e.append(t(480, 590, 'Pollution is any undesirable change in the environment that harms life.', 13, 'middle', 400, '#475569'))
    return wrap('Types of pollution', 'Four main types of pollution with sources and health effects.', e)

def w2():
    e = []
    e.append(t(480, 100, 'Waste management: the 3 Rs', 20, 'middle', 700))
    # three R circles
    for i,(name, fill, desc) in enumerate([('Reduce', '#dcfce7', 'use less; avoid waste at source'),
                                           ('Reuse', '#fef3c7', 'use again; extend life'),
                                           ('Recycle', '#bfdbfe', 'process into new product')]):
        cx = 200 + i*240
        e.append(circle(cx, 260, 80, fill, '#334155', 3))
        e.append(t(cx, 250, name, 20, 'middle', 700))
        e.append(t(cx, 280, desc, 11, 'middle', 400, '#475569'))
    e.append(t(480, 400, 'Waste hierarchy (most to least preferred)', 16, 'middle', 700))
    steps = [('Prevention', '#15803d'), ('Reduction', '#16a34a'), ('Reuse', '#22c55e'),
             ('Recycling', '#84cc16'), ('Recovery', '#eab308'), ('Disposal', '#ef4444')]
    for i,(name, col) in enumerate(steps):
        y = 420 + i*28
        w = 600 - i*60
        x = 480 - w//2
        e.append(rect(x, y, w, 24, col, col, 1.5, 6, ' fill-opacity="0.85"'))
        e.append(t(480, y+17, name, 13, 'middle', 600, '#ffffff'))
    e.append(t(480, 600, 'Landfill is the last resort; reduce, reuse and recycle come first.', 13, 'middle', 400, '#475569'))
    return wrap('Waste management and the 3 Rs', 'Reduce, reuse, recycle plus the waste hierarchy from prevention to disposal.', e, height=620)

def q1():
    e = []
    e.append(t(480, 100, 'Population growth and carrying capacity', 20, 'middle', 700))
    e.append(t(480, 132, 'Population size changes with births, deaths, immigration and emigration.', 14, 'middle', 400, '#475569'))
    # growth curve
    pts = [(120,480),(200,470),(280,450),(360,410),(440,340),(520,260),(600,210),(680,190),(760,185),(840,185)]
    for i in range(len(pts)-1):
        e.append(line(pts[i][0], pts[i][1], pts[i+1][0], pts[i+1][1], '#1d4ed8', 4))
    e.append(t(840, 185, 'carrying capacity', 12, 'start', 600, '#dc2626'))
    e.append(line(120, 185, 840, 185, '#dc2626', 2, ' stroke-dasharray="6 4"'))
    e.append(t(480, 510, 'Carrying capacity: the maximum population an environment can support.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 534, 'Limiting factors: food, space, water, disease, predators.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 558, 'Exponential growth happens when resources are unlimited; logistic growth slows near carrying capacity.', 13, 'middle', 400, '#475569'))
    # legend
    e.append(rect(140, 160, 16, 16, '#1d4ed8', '#1d4ed8', 1))
    e.append(t(162, 174, 'population size', 12, 'start', 400))
    e.append(rect(620, 160, 16, 16, '#dc2626', '#dc2626', 1, 0, ' stroke-dasharray="6 4"'))
    e.append(t(642, 174, 'carrying capacity (K)', 12, 'start', 400))
    return wrap('Population growth', 'Population growth curve showing exponential rise slowing to carrying capacity.', e)

def q2():
    e = []
    e.append(t(480, 100, 'Population pyramid', 20, 'middle', 700))
    e.append(t(480, 132, 'Age and sex structure of a population.', 14, 'middle', 400, '#475569'))
    groups = [('0-14', 30, 28), ('15-29', 24, 22), ('30-44', 18, 17), ('45-59', 14, 13), ('60+', 8, 9)]
    y0 = 180
    for i,(g,m,f) in enumerate(groups):
        y = y0 + i*70
        e.append(rect(480 - m*6, y, m*6, 50, '#bfdbfe', '#1d4ed8', 2, 6))
        e.append(rect(480, y, f*6, 50, '#fce7f3', '#be185d', 2, 6))
        e.append(t(480, y+30, g, 13, 'middle', 600))
        e.append(t(470 - m*6, y+30, str(m), 11, 'end', 400, '#1d4ed8'))
        e.append(t(480 + f*6 + 8, y+30, str(f), 11, 'start', 400, '#be185d'))
    # axes
    e.append(line(480, 170, 480, 530, '#334155', 2.5))
    e.append(t(300, 160, 'Males', 13, 'middle', 600, '#1d4ed8'))
    e.append(t(660, 160, 'Females', 13, 'middle', 600, '#be185d'))
    e.append(t(480, 560, 'A wide base means a growing population; a narrow base means a declining one.', 13, 'middle', 400, '#475569'))
    e.append(t(480, 584, 'Population pyramids help plan schools, hospitals and pensions.', 13, 'middle', 400, '#475569'))
    return wrap('Population pyramid', 'Population pyramid showing age and sex structure with males on the left and females on the right.', e)

save('icse-10-pollution-and-waste-1.svg', w1())
save('icse-10-pollution-and-waste-2.svg', w2())
save('icse-10-population-1.svg', q1())
save('icse-10-population-2.svg', q2())
print('done pollution+population')
