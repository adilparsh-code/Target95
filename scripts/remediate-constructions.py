import json

path = 'src/app/data/boardprep/content/icse/class-10/mathematics/chapters/constructions.json'
with open(path, encoding='utf-8') as f:
    d = json.load(f)

d['keyPoints'] = [
    "Use only an unmarked straightedge for drawing straight lines and a compass for arcs and transferring distances; measurement with scale markings or a protractor is not part of a construction.",
    "Keep the compass radius fixed within a step where equality of lengths is required, because equal radii create the congruent segments used in justifications.",
    "The perpendicular bisector of a segment is the locus of points equidistant from its endpoints and can be constructed by arcs of equal radius from each endpoint.",
    "The bisector of an angle is constructed by equal arcs on the arms and intersecting arcs from those points, giving equal distances needed for congruent triangles.",
    "A perpendicular to a line at a point on it is constructed using equal intercepts on the line and intersecting arcs; from a point outside, use equal distances to cut the line and then bisect the chord.",
    "To copy an angle, transfer one arc to set corresponding points on the arms and transfer the chord length between those points to fix the opening.",
    "To construct a triangle given base, a base angle and the sum of the other two sides, mark the sum on the arm of the given angle and use the perpendicular bisector to locate the third vertex so that two sides differ by the required amount.",
    "To construct a triangle given base, a base angle and the difference of the other two sides, mark the difference on the appropriate side of the base angle ray and use the perpendicular bisector of the joining segment.",
    "Every construction must be accompanied by clear steps and a geometric justification, commonly using congruence (SSS, SAS) or properties of perpendicular bisectors and angle bisectors.",
    "Neat labelling, visible construction arcs and verification against given data (lengths, angle, sum or difference) are essential for a correct and complete construction."
]

d['examFocus'] = [
    "Write construction steps in order and include brief justifications; marks are often awarded for both procedure and reasoning.",
    "State the compass radius condition clearly where needed, such as taking radius greater than half the segment for intersecting arcs.",
    "Do not erase construction arcs; they show the method and support the justification.",
    "When constructing perpendicular bisectors or angle bisectors, name the congruent triangles or equal distances used to prove the result.",
    "For triangle constructions with sum or difference of sides, draw a clear rough sketch mentally, mark the given base angle correctly, and justify the location of the third vertex using the perpendicular bisector property.",
    "Label all points in the same order as stated in the question and verify the final figure satisfies the given measurements or conditions.",
    "Use sharp pencil and accurate arcs; small drafting errors can make verification fail even when steps are known.",
    "Distinguish between drawing (measurement-based) and construction (compass-and-straightedge with proof); exam questions expect construction."
]

d['vocabulary'] = [
    {"word": "Straightedge", "meaning": "An unmarked ruler used only to draw straight lines joining points."},
    {"word": "Compass", "meaning": "An instrument used to draw arcs/circles and transfer equal lengths."},
    {"word": "Arc", "meaning": "A part of the circumference of a circle drawn with a compass."},
    {"word": "Locus", "meaning": "The set of all points satisfying a given geometric condition."},
    {"word": "Perpendicular bisector", "meaning": "A line perpendicular to a segment at its midpoint; every point on it is equidistant from the segment's endpoints."},
    {"word": "Angle bisector", "meaning": "A ray dividing an angle into two equal angles; points on it are equidistant from the arms (within the angle)."},
    {"word": "Congruent triangles", "meaning": "Triangles equal in shape and size, used to justify equal angles or sides in constructions."},
    {"word": "SSS congruence", "meaning": "If three sides of one triangle equal three sides of another, the triangles are congruent."},
    {"word": "Point of intersection", "meaning": "The point where two lines or arcs meet, often determining a required vertex or line."},
    {"word": "Base angle", "meaning": "An angle at an endpoint of the base of a triangle."},
    {"word": "Verification", "meaning": "Checking the completed figure against given lengths, angles or conditions."},
    {"word": "Justification", "meaning": "The geometric reasoning explaining why construction steps produce the required figure."}
]

d['figures'] = [
    {
        "caption": "Perpendicular bisector by intersecting arcs",
        "description": "A line segment AB is drawn horizontally. With centre A and radius greater than half AB, an arc is drawn above and below the segment. With the same radius and centre B, two arcs intersect the first pair at points P above and Q below. The straight line PQ crosses AB at M, forming right angles at M. Marks indicate AM = MB and PA = PB = QA = QB, showing equal radii and the midpoint.",
        "labels": ["Segment AB", "Equal-radius arcs", "Intersections P and Q", "Perpendicular bisector PQ", "Midpoint M", "Right angle at M"]
    },
    {
        "caption": "Bisecting an angle with ruler and compass",
        "description": "An angle ABC is shown with vertex at B. An arc centred at B cuts BA at D and BC at E. With centres D and E and equal radius, two arcs intersect inside the angle at F. Ray BF is drawn from B through F, dividing angle ABC into two equal angles. Tick marks on BD and BE, and on DF and EF, indicate equal compass lengths.",
        "labels": ["Vertex B", "Arms BA and BC", "Points D and E", "Intersection F", "Angle bisector BF", "Equal angles"]
    },
    {
        "caption": "Triangle from base, base angle and sum of other two sides",
        "description": "Base BC is drawn as a segment. At B a ray BX makes the given base angle with BC. Point D is marked on BX so that BD equals AB + AC. Segment DC is joined and its perpendicular bisector is constructed, meeting BX at A. Triangle ABC is completed by joining A to C. A dashed indication shows AD = AC by the perpendicular bisector property, hence AB + AC = BD.",
        "labels": ["Base BC", "Given angle at B", "Point D with BD = AB + AC", "Perpendicular bisector of DC", "Vertex A", "Required triangle ABC"]
    }
]

questions = [
    {
        "id": "icse-10-math-q-constructions-01",
        "type": "mcq",
        "difficulty": "easy",
        "marks": 1,
        "origin": "practice",
        "prompt": "Which instruments are permitted for a standard geometric construction in this chapter?",
        "options": [
            "An unmarked straightedge and a compass",
            "A protractor and a marked ruler",
            "A set square and a divider only",
            "A marked ruler and a protractor only"
        ],
        "correctIndex": 0,
        "answer": "An unmarked straightedge and a compass",
        "explanation": "Standard ruler-and-compass constructions use an unmarked straightedge to draw lines and a compass to draw arcs and transfer lengths; measuring instruments like protractors or marked scales are not used for the construction steps."
    },
    {
        "id": "icse-10-math-q-constructions-02",
        "type": "mcq",
        "difficulty": "easy",
        "marks": 1,
        "origin": "practice",
        "prompt": "To construct the perpendicular bisector of segment AB, arcs are drawn from A and B with radius:",
        "options": [
            "less than half of AB",
            "greater than half of AB",
            "exactly equal to AB only",
            "equal to one quarter of AB"
        ],
        "correctIndex": 1,
        "answer": "greater than half of AB",
        "explanation": "The radius must be greater than half of AB so that the arcs from centres A and B intersect at two points on opposite sides of AB; a smaller radius would not produce intersections."
    },
    {
        "id": "icse-10-math-q-constructions-03",
        "type": "mcq",
        "difficulty": "medium",
        "marks": 1,
        "origin": "practice",
        "prompt": "In bisecting angle ABC, arcs of equal radius from points on BA and BC intersect at G. Ray BG bisects the angle because:",
        "options": [
            "BG is the longest segment in the figure",
            "triangles formed are similar but not congruent",
            "triangles BEG and BFG are congruent by SSS",
            "point G is always the midpoint of AC"
        ],
        "correctIndex": 2,
        "answer": "triangles BEG and BFG are congruent by SSS",
        "explanation": "BE = BF (radii from B), EG = FG (equal radii from E and F), and BG is common, so triangles BEG and BFG are congruent by SSS, giving ∠EBG = ∠FBG."
    },
    {
        "id": "icse-10-math-q-constructions-04",
        "type": "mcq",
        "difficulty": "medium",
        "marks": 1,
        "origin": "practice",
        "prompt": "When copying angle ABC at point P on a line, after drawing equal arcs from B and P, the next compass setting should be:",
        "options": [
            "the radius of the first arc again",
            "half the distance between B and C",
            "any convenient length greater than BC",
            "the distance between the arc intersections on BA and BC"
        ],
        "correctIndex": 3,
        "answer": "the distance between the arc intersections on BA and BC",
        "explanation": "Transferring the chord length between the points where the first arc cuts the arms of angle ABC ensures the copied angle has the same opening, justified by SSS congruence."
    },
    {
        "id": "icse-10-math-q-constructions-05",
        "type": "mcq",
        "difficulty": "medium",
        "marks": 1,
        "origin": "practice",
        "prompt": "The perpendicular bisector of a line segment is the locus of points that are:",
        "options": [
            "equidistant from the two endpoints of the segment",
            "equidistant from the two arms of an angle",
            "at a fixed distance from one endpoint only",
            "closest to the midpoint but not equidistant"
        ],
        "correctIndex": 0,
        "answer": "equidistant from the two endpoints of the segment",
        "explanation": "Every point on the perpendicular bisector of AB is equidistant from A and B, and conversely any point equidistant from A and B lies on this bisector."
    },
    {
        "id": "icse-10-math-q-constructions-06",
        "type": "mcq",
        "difficulty": "medium",
        "marks": 1,
        "origin": "practice",
        "prompt": "In constructing a triangle given base BC, angle at B, and AB + AC, point D is marked on the ray at B so that BD equals AB + AC. Vertex A is located by constructing:",
        "options": [
            "the angle bisector of angle BDC",
            "the perpendicular bisector of DC",
            "a perpendicular from C to BD",
            "the midpoint of BC only"
        ],
        "correctIndex": 1,
        "answer": "the perpendicular bisector of DC",
        "explanation": "Any point A on the perpendicular bisector of DC satisfies AD = AC. Since BD = AB + AD = AB + AC, choosing A as the intersection of this bisector with the ray gives the required triangle."
    },
    {
        "id": "icse-10-math-q-constructions-07",
        "type": "mcq",
        "difficulty": "hard",
        "marks": 1,
        "origin": "practice",
        "prompt": "A triangle with base BC = 6 cm, angle B = 60°, and AB − AC = 2 cm (with AB > AC) can be constructed because:",
        "options": [
            "the difference of two sides may be greater than the third side",
            "the sum of all three sides is given directly",
            "AB − AC < BC and the given data satisfy triangle conditions",
            "AB + AC must equal BC in this case"
        ],
        "correctIndex": 2,
        "answer": "AB − AC < BC and the given data satisfy triangle conditions",
        "explanation": "For a triangle, |AB − AC| must be less than BC. Here 2 cm < 6 cm, so the data are consistent and the standard construction (marking the difference on the ray of the base angle and using a perpendicular bisector) is possible."
    },
    {
        "id": "icse-10-math-q-constructions-08",
        "type": "mcq",
        "difficulty": "medium",
        "marks": 1,
        "origin": "practice",
        "prompt": "To construct a perpendicular to line l from a point P not on l, the first step is to:",
        "options": [
            "draw any line through P parallel to l",
            "measure the distance from P to l with a ruler",
            "draw the perpendicular bisector of l without using P",
            "draw an arc with centre P cutting l at two points"
        ],
        "correctIndex": 3,
        "answer": "draw an arc with centre P cutting l at two points",
        "explanation": "An arc centred at P that cuts line l at two points A and B gives PA = PB. The perpendicular bisector (or equivalent arc construction) of AB then passes through P and is perpendicular to l."
    },
    {
        "id": "icse-10-math-q-constructions-09",
        "type": "fill-blank",
        "difficulty": "easy",
        "marks": 1,
        "origin": "practice",
        "prompt": "A line that divides a given angle into two equal angles is called the ______ of the angle.",
        "answer": "bisector",
        "explanation": "The angle bisector is the ray from the vertex that splits the angle into two congruent angles."
    },
    {
        "id": "icse-10-math-q-constructions-10",
        "type": "fill-blank",
        "difficulty": "easy",
        "marks": 1,
        "origin": "practice",
        "prompt": "The perpendicular bisector of a segment passes through its ______.",
        "answer": "midpoint",
        "explanation": "By definition, a perpendicular bisector is perpendicular to the segment and divides it into two equal parts at its midpoint."
    },
    {
        "id": "icse-10-math-q-constructions-11",
        "type": "fill-blank",
        "difficulty": "medium",
        "marks": 1,
        "origin": "practice",
        "prompt": "In ruler-and-compass constructions, arcs of equal radius are used to create equal ______ needed for justification.",
        "answer": "lengths",
        "explanation": "Equal compass openings produce equal radii, giving equal line segments that are used to prove congruence or locus properties in the justification."
    },
    {
        "id": "icse-10-math-q-constructions-12",
        "type": "short",
        "difficulty": "medium",
        "marks": 2,
        "origin": "practice",
        "prompt": "State the two tools allowed in geometric constructions and the purpose of each.",
        "answer": "An unmarked straightedge is used to draw straight lines through given points. A compass is used to draw arcs/circles and to transfer equal lengths.",
        "explanation": "Constructions rely on creating equal distances and straight joins without measurement markings, so only these two tools are permitted."
    },
    {
        "id": "icse-10-math-q-constructions-13",
        "type": "short",
        "difficulty": "medium",
        "marks": 2,
        "origin": "practice",
        "prompt": "Why must the radius be greater than half of AB when constructing the perpendicular bisector of AB?",
        "answer": "If the radius is greater than half of AB, the arcs from A and B intersect at two points; if it is equal to or less than half, the arcs will not intersect in two points and the bisector cannot be drawn.",
        "explanation": "Two circles (or arcs) intersect in two points only when the distance between centres is less than the sum of radii and greater than the difference, which here requires radius > AB/2 for equal radii."
    },
    {
        "id": "icse-10-math-q-constructions-14",
        "type": "short",
        "difficulty": "medium",
        "marks": 2,
        "origin": "practice",
        "prompt": "In the construction to copy an angle, which lengths are made equal to justify that the constructed angle equals the given angle?",
        "answer": "The radii from the vertices are equal (giving corresponding sides on the arms equal) and the chord distance between the arc-arm intersection points is transferred as equal, so the two triangles formed are congruent by SSS and the included angles are equal.",
        "explanation": "Copying the opening requires three pairs of equal sides in the triangles determined by the vertex, one arc point on each arm, and the chord joining those arc points."
    },
    {
        "id": "icse-10-math-q-constructions-15",
        "type": "short",
        "difficulty": "medium",
        "marks": 2,
        "origin": "practice",
        "prompt": "Give the key property used to locate the third vertex when constructing a triangle given base BC, angle B and sum AB + AC.",
        "answer": "Point A is taken on the perpendicular bisector of DC (where BD = AB + AC on the ray of angle B), so AD = AC. Therefore AB = BD − AD = BD − AC, giving AB + AC = BD as required.",
        "explanation": "The perpendicular bisector locus provides equidistance AD = AC, converting the sum condition into a measurable length BD on a known ray."
    },
    {
        "id": "icse-10-math-q-constructions-16",
        "type": "long",
        "difficulty": "hard",
        "marks": 4,
        "origin": "practice",
        "prompt": "Describe the steps to construct the perpendicular bisector of a given line segment AB and justify why the line obtained is perpendicular to AB and bisects it.",
        "answer": "Steps: (1) With centre A and radius greater than half AB, draw arcs above and below AB. (2) With centre B and the same radius, draw arcs intersecting the previous arcs at P and Q. (3) Join PQ to meet AB at M. Justification: PA = PB and QA = QB (equal radii). In triangles PAQ and PBQ, PA = PB, QA = QB and PQ is common, so ΔPAQ ≅ ΔPBQ (SSS) and ∠APQ = ∠BPQ. In triangles APM and BPM, PA = PB, PM common and included angles equal, so ΔAPM ≅ ΔBPM (SAS). Hence AM = MB and ∠AMP = ∠BMP = 90°, so PQ is the perpendicular bisector of AB.",
        "explanation": "The construction uses equal radii to create congruent triangles; SAS congruence gives both equality of halves (midpoint) and right angles (perpendicularity)."
    },
    {
        "id": "icse-10-math-q-constructions-17",
        "type": "long",
        "difficulty": "hard",
        "marks": 4,
        "origin": "practice",
        "prompt": "Explain how to construct a triangle ABC given BC = 7 cm, ∠B = 60° and AB + AC = 10 cm. Include the main justification.",
        "answer": "Steps: (1) Draw BC = 7 cm. (2) At B construct ∠CBX = 60°. (3) On BX mark D such that BD = 10 cm. (4) Join DC. (5) Construct the perpendicular bisector of DC to meet BX at A. (6) Join AC. Triangle ABC is required. Justification: A lies on the perpendicular bisector of DC, so AD = AC. Thus AB + AC = AB + AD = BD = 10 cm, and ∠B and base BC are as given.",
        "explanation": "The condition on the sum of two sides is converted into a fixed length BD on the ray of the given angle; equidistance from the perpendicular bisector ensures AD = AC."
    },
    {
        "id": "icse-10-math-q-constructions-18",
        "type": "long",
        "difficulty": "hard",
        "marks": 4,
        "origin": "practice",
        "prompt": "Explain how to construct a triangle ABC given BC = 6 cm, ∠B = 45° and AB − AC = 2 cm (AB > AC). State the essential justification.",
        "answer": "Steps: (1) Draw BC = 6 cm. (2) At B construct ∠CBX = 45°. (3) On ray BX mark D such that BD = 2 cm. (4) Join DC. (5) Construct the perpendicular bisector of DC to meet BX produced beyond D at A. (6) Join AC. Triangle ABC is required. Justification: A lies on the perpendicular bisector of DC, so AD = AC. Since A is beyond D on BX, AB = AD + DB = AC + 2 cm, hence AB − AC = 2 cm with base BC and ∠B as given.",
        "explanation": "For AB > AC the difference is marked along the base-angle ray from B toward X; the perpendicular bisector of DC locates A so that AD = AC and the difference condition holds."
    },
    {
        "id": "icse-10-math-q-constructions-19",
        "type": "analytical",
        "difficulty": "hard",
        "marks": 4,
        "origin": "practice",
        "prompt": "A student draws arcs of radius 2 cm from ends of a segment AB of length 6 cm to construct its perpendicular bisector, but the arcs do not intersect. Analyse the error and state the correct condition with reasoning.",
        "answer": "The error is choosing radius 2 cm, which is not greater than half of AB (half of 6 cm is 3 cm). With centres 6 cm apart and equal radii 2 cm, the circles do not meet because 2 + 2 < 6. The correct condition is radius r > AB/2 (for equal radii), for example r = 4 cm, so that arcs intersect at two points and the line joining them is the perpendicular bisector.",
        "explanation": "Intersection of two circles requires the sum of radii to exceed the distance between centres (and difference conditions satisfied); using a radius ≤ half the segment violates this and prevents the construction."
    },
    {
        "id": "icse-10-math-q-constructions-20",
        "type": "analytical",
        "difficulty": "hard",
        "marks": 4,
        "origin": "practice",
        "prompt": "While constructing an angle equal to a given angle, a student transfers the first arc radius correctly but takes a different compass opening (not equal to the chord EF) in the next step. Analyse what goes wrong and identify the correct equalities needed.",
        "answer": "If the second opening is not equal to chord EF, the point R obtained will not make QR = EF, so triangles BEF and PQR will not satisfy SSS congruence and ∠RPQ will not equal ∠EBF. The correct construction requires BE = PQ, BF = PR (same arc radius) and EF = QR (transferred chord length), ensuring ΔBEF ≅ ΔPQR and equality of the angles at B and P.",
        "explanation": "Copying an angle depends on reproducing the triangle formed by two radii and the included chord; changing the chord length alters the included angle."
    },
    {
        "id": "icse-10-math-q-constructions-21",
        "type": "analytical",
        "difficulty": "hard",
        "marks": 4,
        "origin": "practice",
        "prompt": "For constructing triangle ABC with base BC, angle B, and difference of the other two sides given as AC − AB (with AC > AB), a student marks the difference on ray BX as in the AB > AC case and cannot locate A correctly. Analyse the mistake and describe the correct placement.",
        "answer": "When AC > AB, point D must be marked on the extension of XB backwards through B (on the side opposite to ray BX) such that BD = AC − AB. Marking D on BX gives the AB > AC configuration. With D correctly placed opposite, joining DC and constructing its perpendicular bisector to meet ray BX at A gives AD = AC and AD = AB + BD, hence AC − AB = BD as required.",
        "explanation": "The direction of BD relative to B determines whether AD adds to or subtracts from AB along the ray; reversing the case requires reversing the side on which the difference is marked."
    },
    {
        "id": "icse-10-math-q-constructions-22",
        "type": "analytical",
        "difficulty": "hard",
        "marks": 4,
        "origin": "practice",
        "prompt": "After constructing the perpendicular bisector of AB, a student claims it is correct because it 'looks perpendicular'. Evaluate this claim and state a geometric justification that should accompany the construction.",
        "answer": "Visual appearance is not a proof. The construction is justified because arcs of equal radius give PA = PB and QA = QB; with PQ common, triangles PAQ and PBQ are congruent (SSS), leading to congruent adjacent triangles at M and hence AM = MB and ∠AMP = ∠BMP = 90°. The line is the perpendicular bisector because it satisfies both midpoint and perpendicularity by congruence, not by appearance.",
        "explanation": "Constructions require logical justification from equal lengths and congruence; measurement or visual judgement cannot replace geometric reasoning."
    }
]

d['questions'] = questions

mix = {'mcq': 0, 'fill-blank': 0, 'short': 0, 'long': 0, 'analytical': 0}
kd = {0: 0, 1: 0, 2: 0, 3: 0}
for q in questions:
    mix[q['type']] += 1
    if q['type'] == 'mcq':
        kd[q['correctIndex']] += 1
assert mix == {'mcq': 8, 'fill-blank': 3, 'short': 4, 'long': 3, 'analytical': 4}, mix
assert kd == {0: 2, 1: 2, 2: 2, 3: 2}, kd
assert len(questions) == 22

with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, indent=2, ensure_ascii=False)
    f.write('\n')

print('ok', len(d['keyPoints']), len(d['examFocus']), len(d['vocabulary']), len(d['figures']), len(d['questions']))
