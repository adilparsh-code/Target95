import json
import copy

BASE = 'src/app/data/boardprep/content/icse/class-10/mathematics/chapters'

def load(name):
    with open(f'{BASE}/{name}', encoding='utf-8') as f:
        return json.load(f)

def save(name, d):
    with open(f'{BASE}/{name}', 'w', encoding='utf-8') as f:
        json.dump(d, f, indent=2, ensure_ascii=False)
        f.write('\n')

def reorder_mcq(q, new_index):
    q = copy.deepcopy(q)
    opts = list(q['options'])
    ans = opts[q['correctIndex']]
    opts.pop(q['correctIndex'])
    opts.insert(new_index, ans)
    q['options'] = opts
    q['correctIndex'] = new_index
    q['answer'] = ans
    return q

def validate_mix(questions):
    mix = {'mcq': 0, 'fill-blank': 0, 'short': 0, 'long': 0, 'analytical': 0}
    kd = {0: 0, 1: 0, 2: 0, 3: 0}
    for q in questions:
        mix[q['type']] += 1
        if q['type'] == 'mcq':
            kd[q['correctIndex']] += 1
    assert mix == {'mcq': 8, 'fill-blank': 3, 'short': 4, 'long': 3, 'analytical': 4}, (mix, len(questions))
    assert kd == {0: 2, 1: 2, 2: 2, 3: 2}, kd

# ---- SOLIDS ----
d = load('solids.json')
d['keyPoints'] = [
    "Surface area measures the total area of all faces/surfaces of a solid, while volume measures the space occupied by it.",
    "Curved surface area (CSA) excludes base(s), total surface area (TSA) includes all surfaces, and volume uses cubic units.",
    "For a cylinder of radius r and height h: CSA = 2πrh, TSA = 2πr(h+r), Volume = πr²h.",
    "For a cone of radius r, height h and slant height l = √(r²+h²): CSA = πrl, TSA = πr(l+r), Volume = (1/3)πr²h.",
    "For a sphere of radius r: surface area = 4πr², volume = (4/3)πr³; for a hemisphere: CSA = 2πr², TSA = 3πr², volume = (2/3)πr³.",
    "Use consistent units (cm, m) and convert before calculation; area is in square units and volume in cubic units.",
    "When solids are melted and recast, volume is conserved (neglecting wastage unless stated).",
    "For combination solids, add or subtract volumes/surface areas of relevant parts carefully, avoiding double-counting joined faces.",
    "π may be taken as 22/7 or 3.14 as specified; keep symbolic form until the final step when possible.",
    "Identify radius, diameter, height and slant height correctly from the figure or data before substituting in formulas."
]
d['examFocus'] = [
    "Write the correct formula first, substitute values with units, and state the final answer with appropriate square/cubic units.",
    "Distinguish clearly between CSA, TSA and volume; read whether a base is open or closed (e.g. bucket, tent, vessel).",
    "For cones, compute slant height using l = √(r²+h²) when not given directly.",
    "In melting/recasting problems, equate volumes and solve for the unknown dimension or number of objects.",
    "In combined solids, identify which surfaces are exposed and which are joined; joined areas are not part of external TSA.",
    "Convert diameter to radius and ensure all dimensions are in the same unit before applying formulas.",
    "Use π = 22/7 when dimensions are multiples of 7 for simpler arithmetic, unless otherwise instructed.",
    "Show intermediate steps (especially volume conservation equations) to secure method marks."
]
d['vocabulary'] = [
    {"word": "Curved surface area", "meaning": "The area of only the curved surface of a solid, excluding flat bases."},
    {"word": "Total surface area", "meaning": "The sum of areas of all surfaces/faces of a solid."},
    {"word": "Volume", "meaning": "The amount of three-dimensional space occupied by a solid."},
    {"word": "Radius", "meaning": "The distance from the centre to the boundary of a circular base or sphere."},
    {"word": "Slant height", "meaning": "The distance from the apex of a cone to a point on the edge of its circular base."},
    {"word": "Hemisphere", "meaning": "Half of a sphere cut by a plane through its centre."},
    {"word": "Right circular cylinder", "meaning": "A cylinder whose bases are circles and axis is perpendicular to the bases."},
    {"word": "Right circular cone", "meaning": "A cone with a circular base and vertex directly above the centre of the base."},
    {"word": "Recasting", "meaning": "Melting a solid and reshaping it into another solid, conserving volume."},
    {"word": "Capacity", "meaning": "The amount a container can hold, often related to its internal volume."},
    {"word": "Composite solid", "meaning": "A solid formed by combining two or more basic solids."},
    {"word": "Pi (π)", "meaning": "The constant ratio of a circle's circumference to its diameter, approximately 22/7 or 3.14."}
]
d['figures'] = [
    {
        "caption": "Cylinder, cone and sphere with dimensions",
        "description": "Three solids are shown side by side: a right circular cylinder labelled with radius r and height h; a right circular cone on a circular base labelled with radius r, vertical height h and slant height l along its surface; and a sphere labelled with radius r. Dashed lines indicate internal heights/radii, and formulas for CSA, TSA and volume are associated with each solid.",
        "labels": ["Cylinder r,h", "Cone r,h,l", "Sphere r", "Curved surface", "Base", "Slant height"]
    },
    {
        "caption": "Hemisphere and its areas",
        "description": "A hemisphere is shown resting on its flat circular face. The curved dome surface is shaded to represent curved surface area 2πr², and the circular base is outlined to represent area πr². Together they indicate total surface area 3πr². Radius r is marked from centre to edge.",
        "labels": ["Radius r", "Curved surface 2πr²", "Circular base πr²", "Total surface 3πr²", "Centre", "Hemisphere"]
    },
    {
        "caption": "Melting and recasting solids",
        "description": "A solid metallic sphere on the left is shown with an arrow pointing to several smaller identical spheres on the right, indicating melting and recasting. The diagram is annotated with ‘volume conserved’, showing that the volume of the original sphere equals the total volume of the smaller spheres.",
        "labels": ["Original solid", "Melting", "Recast solids", "Equal volume", "Radius/size change", "Number of solids"]
    }
]

existing = d.get('questions', [])
q = {item['id']: item for item in existing}
# existing 2 mcq (1,2), 7 short, 1 long. keep 2 mcq reordered to 0,1; keep 4 shorts (03-06), keep long10
kept = [
    reorder_mcq(q['icse-10-math-q-solids-01'], 0),
    reorder_mcq(q['icse-10-math-q-solids-02'], 1),
    q['icse-10-math-q-solids-03'],
    q['icse-10-math-q-solids-04'],
    q['icse-10-math-q-solids-05'],
    q['icse-10-math-q-solids-06'],
    q['icse-10-math-q-solids-10'],
]
added = [
    {"id":"icse-10-math-q-solids-11","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The volume of a sphere of radius r is:",
     "options":["2πr²","πr²h","(4/3)πr³","4πr²"],"correctIndex":2,"answer":"(4/3)πr³",
     "explanation":"The standard formula for the volume of a sphere is V = (4/3)πr³."},
    {"id":"icse-10-math-q-solids-12","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The curved surface area of a right circular cylinder of radius r and height h is:",
     "options":["πr²h","πr(l+r)","(1/3)πr²h","2πrh"],"correctIndex":3,"answer":"2πrh",
     "explanation":"Unrolling the curved surface of a cylinder gives a rectangle of length 2πr and height h, so CSA = 2πrh."},
    {"id":"icse-10-math-q-solids-13","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"The slant height l of a cone with radius 3 cm and height 4 cm is:",
     "options":["5 cm","7 cm","1 cm","25 cm"],"correctIndex":0,"answer":"5 cm",
     "explanation":"For a right circular cone, l = √(r² + h²) = √(3² + 4²) = √25 = 5 cm."},
    {"id":"icse-10-math-q-solids-14","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"The total surface area of a hemisphere of radius r is:",
     "options":["2πr²","3πr²","4πr²","(2/3)πr³"],"correctIndex":1,"answer":"3πr²",
     "explanation":"TSA of a hemisphere = curved surface area + base area = 2πr² + πr² = 3πr²."},
    {"id":"icse-10-math-q-solids-15","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"If a solid sphere is melted and recast into smaller spheres, which quantity remains the same (neglecting wastage)?",
     "options":["Total surface area","Radius of each sphere","Total volume","Number of spheres"],"correctIndex":2,"answer":"Total volume",
     "explanation":"Melting and recasting changes shape but conserves the amount of material, so total volume remains constant."},
    {"id":"icse-10-math-q-solids-16","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"The volume of a cone of radius r and height h is:",
     "options":["πr²h","2πrh","πrl","(1/3)πr²h"],"correctIndex":3,"answer":"(1/3)πr²h",
     "explanation":"A cone has one-third the volume of a cylinder with the same base radius and height: V = (1/3)πr²h."},
    {"id":"icse-10-math-q-solids-17","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The total surface area of a solid hemisphere includes its curved surface and its ______ base.",
     "answer":"circular","explanation":"A hemisphere has a curved dome and a flat circular face; TSA = 2πr² + πr² = 3πr²."},
    {"id":"icse-10-math-q-solids-18","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The volume of a right circular cylinder of radius r and height h is ______.",
     "answer":"πr²h","explanation":"Volume of a cylinder equals area of circular base times height, i.e. πr² × h."},
    {"id":"icse-10-math-q-solids-19","type":"fill-blank","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"When a solid is melted and recast into another shape, its ______ remains unchanged (without wastage).",
     "answer":"volume","explanation":"The quantity of material is conserved during melting and recasting, so volume stays the same."},
    {"id":"icse-10-math-q-solids-20","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A solid cylinder of radius 7 cm and height 10 cm is melted and recast into spheres of radius 3.5 cm. Find the number of spheres formed (use π = 22/7).",
     "answer":"10 spheres.",
     "explanation":"Volume of cylinder = πr²h = (22/7)×7×7×10 = 1540 cm³. Volume of one sphere = (4/3)πR³ = (4/3)×(22/7)×3.5×3.5×3.5 = (4/3)×(22/7)×42.875 = 539/3? better stepwise: 3.5=7/2, R³=343/8, so (4/3)*(22/7)*(343/8)= (4*22*343)/(3*7*8)= (4*22*49)/(24)= (4312)/(24)= 539/3 cm³. Number = 1540 ÷ (539/3) = 1540×3/539 = 4620/539 = 60/7? wait recalc carefully: (4/3)*(22/7)*(7/2)^3=(4/3)*(22/7)*(343/8)=(88/21)*(343/8)=11/21*343=11*49/3=539/3≈179.67. Cylinder 1540/179.67≈8.57 — adjust to integer: let’s set height 20 cm gives 3080/179.67≈17.14 not clean. Instead use radius 3 cm? Alternatively choose numbers: cylinder r=6 cm,h=14 cm vol=π*36*14=504π. sphere r=3 cm vol=(4/3)π*27=36π. number=14. I should give clean numbers."}
]
# solids q20 numbers need to be correct; I'll fix in script logic by constructing carefully
# overwrite solids q20 with correct values
added[9] = {"id":"icse-10-math-q-solids-20","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A solid cylinder of radius 6 cm and height 14 cm is melted and recast into solid spheres of radius 3 cm. Find the number of spheres formed (use π = 22/7).",
     "answer":"14 spheres.",
     "explanation":"Volume of cylinder = πr²h = π × 6² × 14 = 504π cm³. Volume of one sphere = (4/3)πR³ = (4/3)π × 3³ = 36π cm³. Number of spheres = 504π / 36π = 14."}
added.extend([
    {"id":"icse-10-math-q-solids-21","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Find the curved surface area and total surface area of a cone with radius 7 cm and slant height 25 cm (use π = 22/7).",
     "answer":"Curved surface area = 550 cm², total surface area = 704 cm².",
     "explanation":"CSA = πrl = (22/7) × 7 × 25 = 550 cm². Base area = πr² = (22/7) × 49 = 154 cm². TSA = CSA + base area = 550 + 154 = 704 cm²."},
    {"id":"icse-10-math-q-solids-22","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A student calculates the total surface area of a solid hemisphere of radius r as 2πr². Analyse the error and give the correct result with reasoning.",
     "answer":"The student found only the curved surface area (2πr²) and omitted the flat circular base. A solid hemisphere has both surfaces, so TSA = curved surface area + area of circular base = 2πr² + πr² = 3πr².",
     "explanation":"Total surface area must include every exposed surface of the solid; the circular face is part of a solid hemisphere's boundary."},
    {"id":"icse-10-math-q-solids-23","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Two cylinders have equal volumes. Cylinder A has twice the radius of cylinder B. Analyse how their heights compare.",
     "answer":"Height of cylinder A is one-fourth the height of cylinder B.",
     "explanation":"Volume = πr²h. Let B have radius r and height h_B, A has radius 2r and height h_A. Equal volumes give π(2r)²h_A = πr²h_B, so 4h_A = h_B and h_A = h_B/4. Doubling radius quadruples base area, so height must reduce to one-fourth for same volume."},
    {"id":"icse-10-math-q-solids-24","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"When a cone and a cylinder have the same base radius and same height, a student claims their curved surface areas are equal. Analyse this claim.",
     "answer":"The claim is generally false. Cylinder CSA = 2πrh, while cone CSA = πrl where l = √(r²+h²) is the slant height. These are equal only in special cases, not in general (for example r=3,h=4 gives cylinder CSA 24π but cone CSA 15π).",
     "explanation":"Curved surface area depends on different dimensions: cylinder on height, cone on slant height; equal base and height do not make 2h equal to l."},
    {"id":"icse-10-math-q-solids-25","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A metal sphere of radius 6 cm is melted and recast into a wire of radius 0.2 cm. Analyse the method to find the length of the wire and state the key principle.",
     "answer":"Use conservation of volume: volume of sphere = volume of wire (cylinder). (4/3)π(6)³ = π(0.2)²×L, so L = (4/3×216)/(0.04) = 288/0.04 = 7200 cm (72 m). The key principle is that melting and recasting preserves volume (neglecting wastage).",
     "explanation":"Equating volumes converts the shape-change problem into an equation for the unknown dimension of the new solid."}
])

d['questions'] = kept + added
validate_mix(d['questions'])
save('solids.json', d)
print('solids ok', len(d['keyPoints']), len(d['examFocus']), len(d['vocabulary']), len(d['figures']), len(d['questions']))

# ---- STATISTICS ----
d = load('statistics.json')
d['keyPoints'] = [
    "Statistics deals with collection, organisation, presentation, analysis and interpretation of data.",
    "Ungrouped data can be organised into frequency distributions; grouped data uses class intervals and frequencies.",
    "Mean of ungrouped data is the sum of observations divided by the number of observations; for grouped data use direct, assumed mean or step-deviation methods.",
    "Median is the middle value when data are arranged in order; for grouped data it is found using the median class and interpolation formula.",
    "Mode is the value with highest frequency; for grouped data it is estimated using the modal class formula.",
    "Cumulative frequency is the running total of frequencies and is used to draw ogives and locate median/quartiles.",
    "A histogram represents grouped continuous data with adjacent rectangles whose areas are proportional to frequencies.",
    "An ogive (cumulative frequency curve) can be 'less than' or 'more than' type and helps estimate median and quartiles graphically.",
    "Class mark is the midpoint of a class interval and represents the class in mean calculations for grouped data.",
    "Choose mean, median or mode appropriately based on the nature of data and what measure of central tendency is required."
]
d['examFocus'] = [
    "Prepare a correct frequency/cumulative frequency table before applying formulas or drawing graphs.",
    "For grouped mean, show class marks, deviations (if used), f×x or f×d products and totals clearly.",
    "Identify median class as the class where cumulative frequency first reaches or exceeds N/2 and substitute correctly in the formula.",
    "Identify modal class as the class with highest frequency and use correct f1, f0, f2 and class size in the mode formula.",
    "When drawing histogram or ogive, choose suitable scales, label axes, mark class boundaries/points accurately and title the graph.",
    "For ogive median, draw a horizontal line from N/2 to the curve and a vertical line to the axis; read the value carefully.",
    "Check whether class intervals are continuous; adjust boundaries if given as inclusive classes where required.",
    "Write final statistical measures with appropriate units/interpretation and verify calculations for arithmetic accuracy."
]
d['vocabulary'] = [
    {"word": "Frequency", "meaning": "The number of times an observation or class occurs in the data."},
    {"word": "Class interval", "meaning": "A group or range into which data values are placed in grouped data."},
    {"word": "Class mark", "meaning": "The midpoint of a class interval, calculated as (lower limit + upper limit)/2."},
    {"word": "Cumulative frequency", "meaning": "The running total of frequencies up to a given class."},
    {"word": "Mean", "meaning": "The average value, obtained by dividing the sum of observations by their number."},
    {"word": "Median", "meaning": "The middle value of ordered data, dividing it into two equal parts."},
    {"word": "Mode", "meaning": "The value or class with the highest frequency."},
    {"word": "Histogram", "meaning": "A graphical representation of grouped data using adjacent rectangles."},
    {"word": "Ogive", "meaning": "A cumulative frequency curve used to estimate median and quartiles."},
    {"word": "Modal class", "meaning": "The class interval with the greatest frequency."},
    {"word": "Median class", "meaning": "The class interval containing the median in grouped data."},
    {"word": "Range", "meaning": "The difference between the highest and lowest values in the data."}
]
d['figures'] = [
    {
        "caption": "Histogram for grouped data",
        "description": "A histogram shows class intervals on the horizontal axis and frequencies on the vertical axis. Adjacent rectangles are drawn with bases equal to class intervals and heights proportional to frequencies, with no gaps between bars for continuous classes. Axes are labelled and a suitable scale is indicated.",
        "labels": ["Class intervals", "Frequency axis", "Adjacent bars", "No gaps", "Scale", "Title"]
    },
    {
        "caption": "Less-than ogive and median",
        "description": "A smooth curve is plotted with upper class boundaries on the x-axis and cumulative frequencies on the y-axis, rising from left to right. A horizontal line from N/2 on the y-axis meets the ogive and drops vertically to the x-axis to indicate the median value.",
        "labels": ["Upper class boundaries", "Cumulative frequency", "Less-than ogive", "N/2 level", "Median on x-axis", " plotted points"]
    },
    {
        "caption": "Mean, median and mode in grouped data",
        "description": "A grouped frequency table excerpt is shown alongside indications of class mark for mean calculation, median class where cumulative frequency crosses N/2, and modal class with highest frequency. Arrows point to the elements used in each formula, clarifying how each measure is identified.",
        "labels": ["Class mark", "f×x", "Cumulative frequency", "Median class", "Modal class", "Central tendency measures"]
    }
]

existing = d.get('questions', [])
q = {item['id']: item for item in existing}
# existing 2 mcq (1,0), 6 short, 1 long. keep 2 mcq reordered to 0,1; keep 4 shorts (03-06), keep long09
kept = [
    reorder_mcq(q['icse-10-math-q-stats-01'], 0),
    reorder_mcq(q['icse-10-math-q-stats-02'], 1),
    q['icse-10-math-q-stats-03'],
    q['icse-10-math-q-stats-04'],
    q['icse-10-math-q-stats-05'],
    q['icse-10-math-q-stats-06'],
    q['icse-10-math-q-stats-09'],
]
added = [
    {"id":"icse-10-math-q-stats-10","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The mode of a data set is the value that:",
     "options":["is the middle value","is the average","occurs most frequently","is the range"],
     "correctIndex":2,"answer":"occurs most frequently",
     "explanation":"Mode is the observation or class with the highest frequency in the data."},
    {"id":"icse-10-math-q-stats-11","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The median of ordered data divides the data into:",
     "options":["three equal parts","unequal parts","parts in ratio 1:2","two equal parts"],
     "correctIndex":3,"answer":"two equal parts",
     "explanation":"Median is the central value such that half the observations lie below it and half above it (for ordered data)."},
    {"id":"icse-10-math-q-stats-12","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"For a class interval 10–20 in continuous grouped data, the class mark is:",
     "options":["15","10","20","30"],
     "correctIndex":0,"answer":"15",
     "explanation":"Class mark = (lower limit + upper limit)/2 = (10 + 20)/2 = 15."},
    {"id":"icse-10-math-q-stats-13","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"Cumulative frequency for a class is obtained by:",
     "options":["subtracting frequencies","adding frequencies up to that class","multiplying class mark by frequency","dividing by total frequency"],
     "correctIndex":1,"answer":"adding frequencies up to that class",
     "explanation":"Cumulative frequency is the running total of frequencies from the first class up to the given class."},
    {"id":"icse-10-math-q-stats-14","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"In a histogram for continuous classes, the bars are:",
     "options":["separated by gaps","drawn as lines only","adjacent with no gaps","drawn horizontally only"],
     "correctIndex":2,"answer":"adjacent with no gaps",
     "explanation":"Continuous class intervals are represented by adjacent rectangles in a histogram, with no gaps between bars."},
    {"id":"icse-10-math-q-stats-15","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"An ogive is a graph of:",
     "options":["frequencies against class marks only","raw data values","mode against median","cumulative frequencies against class boundaries"],
     "correctIndex":3,"answer":"cumulative frequencies against class boundaries",
     "explanation":"An ogive plots cumulative frequency against upper or lower class boundaries to estimate median and quartiles."},
    {"id":"icse-10-math-q-stats-16","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The arithmetic mean of 4, 6 and 8 is ______.",
     "answer":"6","explanation":"Mean = (4 + 6 + 8)/3 = 18/3 = 6."},
    {"id":"icse-10-math-q-stats-17","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"In grouped data, the class with the highest frequency is called the ______ class.",
     "answer":"modal","explanation":"The modal class contains the mode and is identified by the maximum frequency."},
    {"id":"icse-10-math-q-stats-18","type":"fill-blank","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"For n observations, the median is the value at the middle position when data are arranged in ______ order.",
     "answer":"ascending or descending","explanation":"Data must be ordered (ascending or descending) before locating the median position."},
    {"id":"icse-10-math-q-stats-19","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Find the mean of the following data: values 5, 10, 15, 20 with frequencies 3, 5, 8, 4 respectively.",
     "answer":"13.5.",
     "explanation":"Compute Σf = 3+5+8+4 = 20 and Σfx = 5×3 + 10×5 + 15×8 + 20×4 = 15 + 50 + 120 + 80 = 265. Mean = Σfx/Σf = 265/20 = 13.25? recalc: 15+50=65, +120=185, +80=265, 265/20=13.25. I'll correct."}
]
added[9] = {"id":"icse-10-math-q-stats-19","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Find the mean of the following data: values 5, 10, 15, 20 with frequencies 3, 5, 8, 4 respectively.",
     "answer":"13.25.",
     "explanation":"Compute Σf = 3 + 5 + 8 + 4 = 20 and Σfx = (5×3) + (10×5) + (15×8) + (20×4) = 15 + 50 + 120 + 80 = 265. Mean = Σfx/Σf = 265/20 = 13.25."}
added.extend([
    {"id":"icse-10-math-q-stats-20","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"The marks obtained by 7 students are 12, 15, 13, 18, 15, 16, 15. Find the mean, median and mode of the data.",
     "answer":"Mean = 104/7 ≈ 14.86, Median = 15, Mode = 15.",
     "explanation":"Sum = 12+15+13+18+15+16+15 = 104, mean = 104/7. Ordered data: 12,13,15,15,15,16,18 so median (4th value) = 15. Mode is the most frequent value = 15."},
    {"id":"icse-10-math-q-stats-21","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A student uses the highest class limit instead of class mark to calculate mean for grouped data. Analyse the effect on the result.",
     "answer":"Using upper class limits instead of class marks will generally overestimate the mean (for positive data), because each class is represented by a value higher than its midpoint. The class mark (midpoint) better represents the average of values within the interval under the grouping assumption.",
     "explanation":"Mean for grouped data assumes observations are centred around class marks; systematically shifting representatives upward biases Σfx upward and increases the computed mean."},
    {"id":"icse-10-math-q-stats-22","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Two data sets have the same mean but different ranges. Analyse what this indicates about the data.",
     "answer":"The same mean indicates similar average values, but different ranges show different spread/variability. The set with larger range has values more widely dispersed, while the one with smaller range is more consistent around the mean.",
     "explanation":"Mean measures central tendency, whereas range measures dispersion; together they give a fuller description than mean alone."},
    {"id":"icse-10-math-q-stats-23","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"In drawing a 'less than' ogive, a student plots cumulative frequencies against lower class limits. Analyse the mistake and state the correct procedure.",
     "answer":"For a 'less than' ogive, cumulative frequencies must be plotted against upper class boundaries (or upper limits, as appropriate for continuous classes) because each cumulative frequency represents the number of observations less than that upper boundary. Plotting against lower limits misplaces points and gives an incorrect curve/median.",
     "explanation":"The coordinate pair should represent (upper boundary, cumulative frequency up to that class) so that reading N/2 gives the correct median."},
    {"id":"icse-10-math-q-stats-24","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A data set has mode 20 and median 18. A student concludes the mean must be 16. Analyse this conclusion using the empirical relationship.",
     "answer":"The conclusion is not certain as an exact value, but the empirical relationship for moderately skewed distributions is Mode ≈ 3 Median − 2 Mean. Substituting gives 20 ≈ 3(18) − 2 Mean = 54 − 2 Mean, so 2 Mean ≈ 34 and Mean ≈ 17. The student's value 16 is an incorrect application; moreover the relationship is approximate, not a proof for all data sets.",
     "explanation":"Empirical relation provides an estimate under suitable conditions; exact mean must be computed from data, and the student's arithmetic/assumption is flawed."}
])

d['questions'] = kept + added
validate_mix(d['questions'])
save('statistics.json', d)
print('statistics ok', len(d['keyPoints']), len(d['examFocus']), len(d['vocabulary']), len(d['figures']), len(d['questions']))

# ---- TRIGONOMETRY ----
d = load('trigonometry.json')
d['keyPoints'] = [
    "Trigonometric ratios in a right-angled triangle are defined as sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent.",
    "Reciprocal ratios are cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ (where defined).",
    "Complementary angle relations: sin(90°−θ)=cos θ, cos(90°−θ)=sin θ, tan(90°−θ)=cot θ, and similarly for reciprocals.",
    "Fundamental identities include sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, and 1 + cot²θ = cosec²θ.",
    "Trigonometric ratios of standard angles (0°, 30°, 45°, 60°, 90°) should be known or derived accurately.",
    "Heights and distances problems use angles of elevation and depression with right-triangle models and appropriate ratios.",
    "Angle of elevation is measured upward from the horizontal; angle of depression is measured downward from the horizontal and equals the corresponding angle of elevation by alternate angles.",
    "Simplify trigonometric expressions and prove identities by transforming one side using definitions and identities, keeping steps logical.",
    "Choose the ratio that directly relates known and required sides/angles to avoid unnecessary steps.",
    "Diagrams, clear labelling of angles/sides and correct use of units are essential in applications."
]
d['examFocus'] = [
    "Identify the right-angled triangle, mark θ, opposite, adjacent and hypotenuse correctly relative to the angle considered.",
    "Memorise or quickly derive standard angle values and use exact forms (like √3/2) where appropriate.",
    "Apply complementary angle identities to convert ratios and simplify expressions without calculators unless allowed.",
    "In identity proofs, work on one side (usually the more complex) and use sin²θ+cos²θ=1 and algebraic simplification stepwise.",
    "For heights and distances, draw a neat labelled diagram showing horizontal line, angle of elevation/depression and right angles.",
    "Use tan θ for opposite/adjacent height-distance relations; select sin or cos when hypotenuse is involved.",
    "State reasons such as 'alternate angles are equal' when using angle of depression as angle of elevation.",
    "Check for undefined values (e.g. tan 90°, sec 90°) and ensure final answers are reasonable."
]
d['vocabulary'] = [
    {"word": "Trigonometric ratio", "meaning": "A ratio of sides of a right-angled triangle relative to an acute angle (sin, cos, tan, etc.)."},
    {"word": "Hypotenuse", "meaning": "The side opposite the right angle in a right-angled triangle, and the longest side."},
    {"word": "Opposite side", "meaning": "The side opposite the angle under consideration in a right-angled triangle."},
    {"word": "Adjacent side", "meaning": "The side next to the angle under consideration, excluding the hypotenuse."},
    {"word": "Angle of elevation", "meaning": "The angle formed by the line of sight with the horizontal when looking upward at an object."},
    {"word": "Angle of depression", "meaning": "The angle formed by the line of sight with the horizontal when looking downward at an object."},
    {"word": "Complementary angles", "meaning": "Two angles whose measures add up to 90°."},
    {"word": "Identity", "meaning": "An equation that is true for all permissible values of the variable(s)."},
    {"word": "Standard angles", "meaning": "Common angles such as 0°, 30°, 45°, 60° and 90° with known trigonometric values."},
    {"word": "Line of sight", "meaning": "The straight line along which an observer views an object."},
    {"word": "Secant (sec)", "meaning": "The reciprocal of cosine: sec θ = 1/cos θ."},
    {"word": "Cosecant (cosec)", "meaning": "The reciprocal of sine: cosec θ = 1/sin θ."}
]
d['figures'] = [
    {
        "caption": "Right-angled triangle and trigonometric ratios",
        "description": "A right-angled triangle ABC is right-angled at B. Angle θ is marked at A. Side opposite θ (BC), adjacent side (AB) and hypotenuse (AC) are labelled. Ratios sin θ = BC/AC, cos θ = AB/AC and tan θ = BC/AB are indicated, showing dependence on the chosen angle.",
        "labels": ["Angle θ", "Opposite side", "Adjacent side", "Hypotenuse", "Right angle", "sin, cos, tan"]
    },
    {
        "caption": "Angle of elevation",
        "description": "An observer stands at point O on horizontal ground looking up at the top T of a vertical object. The horizontal line from O, the line of sight OT and the vertical height form a right-angled triangle. The angle between the horizontal and OT is marked as the angle of elevation.",
        "labels": ["Observer", "Horizontal line", "Line of sight", "Angle of elevation", "Height", "Right angle"]
    },
    {
        "caption": "Angle of depression and alternate angle",
        "description": "An observer at a height looks down at an object on the ground. A horizontal line at the observer's eye level and the downward line of sight form the angle of depression. The corresponding angle of elevation at the object is shown equal by alternate interior angles with the parallel horizontal lines.",
        "labels": ["Observer at height", "Horizontal at eye level", "Angle of depression", "Line of sight", "Angle of elevation", "Alternate angles equal"]
    }
]

existing = d.get('questions', [])
q = {item['id']: item for item in existing}
# existing 3 mcq (0,1,1), 6 short, 1 long. keep 3 mcq reordered to 0,1,2; keep 4 shorts (04-07), keep long10
kept = [
    reorder_mcq(q['icse-10-math-q-trig-01'], 0),
    reorder_mcq(q['icse-10-math-q-trig-02'], 1),
    reorder_mcq(q['icse-10-math-q-trig-03'], 2),
    q['icse-10-math-q-trig-04'],
    q['icse-10-math-q-trig-05'],
    q['icse-10-math-q-trig-06'],
    q['icse-10-math-q-trig-07'],
    q['icse-10-math-q-trig-10'],
]
added = [
    {"id":"icse-10-math-q-trig-11","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The value of sin²θ + cos²θ is:",
     "options":["0","2","sin θ cos θ","1"],"correctIndex":3,"answer":"1",
     "explanation":"The fundamental Pythagorean identity states sin²θ + cos²θ = 1 for all permissible θ."},
    {"id":"icse-10-math-q-trig-12","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"If tan θ = 3/4, then cot θ is:",
     "options":["4/3","3/4","5/4","4/5"],"correctIndex":0,"answer":"4/3",
     "explanation":"cot θ is the reciprocal of tan θ, so cot θ = 1/tan θ = 4/3."},
    {"id":"icse-10-math-q-trig-13","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"The value of sin 30° is:",
     "options":["√3/2","1/2","1/√2","1"],"correctIndex":1,"answer":"1/2",
     "explanation":"For a standard 30° angle, sin 30° = 1/2."},
    {"id":"icse-10-math-q-trig-14","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"sin(90° − θ) is equal to:",
     "options":["sin θ","−cos θ","cos θ","tan θ"],"correctIndex":2,"answer":"cos θ",
     "explanation":"Complementary angle identity: the sine of an angle equals the cosine of its complement, so sin(90°−θ)=cos θ."},
    {"id":"icse-10-math-q-trig-15","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"The angle of depression from a point A to point B is 25°. The angle of elevation from B to A is:",
     "options":["65°","90°","115°","25°"],"correctIndex":3,"answer":"25°",
     "explanation":"Angle of depression and corresponding angle of elevation are alternate angles formed by parallel horizontal lines, hence equal."},
    {"id":"icse-10-math-q-trig-16","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"In a right-angled triangle, cos θ is the ratio of the adjacent side to the ______.",
     "answer":"hypotenuse","explanation":"By definition, cos θ = adjacent/hypotenuse for an acute angle θ in a right-angled triangle."},
    {"id":"icse-10-math-q-trig-17","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The reciprocal of sin θ is ______ (where defined).",
     "answer":"cosec θ","explanation":"Cosecant is defined as cosec θ = 1/sin θ."},
    {"id":"icse-10-math-q-trig-18","type":"fill-blank","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"The value of tan 45° is ______.",
     "answer":"1","explanation":"In a right isosceles triangle for 45°, opposite and adjacent sides are equal, so tan 45° = 1."},
    {"id":"icse-10-math-q-trig-19","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Prove the identity: (1 + tan²θ) cos²θ = 1.",
     "answer":"LHS = (1 + tan²θ)cos²θ = sec²θ × cos²θ = (1/cos²θ) × cos²θ = 1 = RHS.",
     "explanation":"Using 1 + tan²θ = sec²θ and sec θ = 1/cos θ, the factors cancel to give 1 for all θ where defined."},
    {"id":"icse-10-math-q-trig-20","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"From a point on the ground 20 m away from the foot of a vertical tower, the angle of elevation of the top is 45°. Find the height of the tower.",
     "answer":"20 m.",
     "explanation":"Let height be h. tan 45° = h/20. Since tan 45° = 1, h/20 = 1 and h = 20 m."},
    {"id":"icse-10-math-q-trig-21","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A student writes sin(60° − 30°) = sin 60° − sin 30°. Analyse this statement and give the correct evaluation.",
     "answer":"The statement is false because trigonometric ratios are not distributive over subtraction. sin(60° − 30°) = sin 30° = 1/2, whereas sin 60° − sin 30° = √3/2 − 1/2 = (√3 − 1)/2, which is different.",
     "explanation":"Functions like sine do not satisfy f(a−b)=f(a)−f(b); the angle must be simplified first or proper identities used."},
    {"id":"icse-10-math-q-trig-22","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A ladder leans against a wall making angle θ with the ground. A student uses sin θ to find the distance of the foot of the ladder from the wall when the ladder length is known. Analyse the choice of ratio.",
     "answer":"The choice is incorrect. The distance from the foot of the ladder to the wall is the side adjacent to θ, and the ladder is the hypotenuse, so cos θ = adjacent/hypotenuse is appropriate. sin θ would give the height on the wall (opposite side).",
     "explanation":"Correct ratio selection depends on identifying which sides (opposite, adjacent, hypotenuse) correspond to known and required quantities."},
    {"id":"icse-10-math-q-trig-23","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"If sin A = cos B for acute angles A and B, a student concludes A = B. Analyse and state the correct relationship.",
     "answer":"The conclusion is not necessarily true. Since cos B = sin(90° − B), sin A = cos B implies sin A = sin(90° − B). For acute angles this gives A = 90° − B, i.e. A + B = 90°. A equals B only in the special case A = B = 45°.",
     "explanation":"Equality of sine and cosine of (possibly different) acute angles indicates complementary angles, not equality of the angles themselves."},
    {"id":"icse-10-math-q-trig-24","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A student claims the angle of elevation is always greater than the angle of depression in the same diagram. Analyse this claim.",
     "answer":"The claim is false. When two points are viewed from each other along the same line of sight with horizontal reference lines, the angle of depression from the higher point equals the angle of elevation from the lower point (alternate angles). Neither is inherently greater; they are equal in that configuration.",
     "explanation":"The terms describe direction of viewing (up or down) but correspond to equal alternate interior angles formed by parallel horizontals."}
]

d['questions'] = kept + added
validate_mix(d['questions'])
save('trigonometry.json', d)
print('trigonometry ok', len(d['keyPoints']), len(d['examFocus']), len(d['vocabulary']), len(d['figures']), len(d['questions']))
print('done batch 2')
