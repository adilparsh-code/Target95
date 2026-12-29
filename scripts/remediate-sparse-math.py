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

# ---- CIRCLES ----
d = load('circles.json')
d['keyPoints'] = [
    "Equal chords of a circle subtend equal angles at the centre and are equidistant from the centre.",
    "The perpendicular from the centre of a circle to a chord bisects the chord, and conversely the line joining the centre to the midpoint of a chord is perpendicular to it.",
    "There is one and only one circle passing through three non-collinear points.",
    "The angle subtended by an arc at the centre is double the angle subtended by it at any point on the remaining part of the circle.",
    "Angles in the same segment of a circle are equal.",
    "The angle in a semicircle is a right angle.",
    "If a line segment joining two points subtends equal angles at two other points on the same side of the line, the four points are concyclic.",
    "The sum of either pair of opposite angles of a cyclic quadrilateral is 180°; conversely, if opposite angles are supplementary the quadrilateral is cyclic.",
    "A tangent at any point of a circle is perpendicular to the radius through the point of contact.",
    "Tangents drawn from an external point to a circle are equal in length and make equal angles with the line joining the point to the centre."
]
d['examFocus'] = [
    "State the theorem or property used in each step, especially angle-at-centre, angles in the same segment, cyclic quadrilateral and tangent-radius results.",
    "Mark given equal chords, radii, perpendiculars and right angles clearly on the figure before calculating.",
    "Use the fact that all radii of a circle are equal to form isosceles triangles and find base angles.",
    "For tangent problems, draw the radius to the point of contact and apply the right angle with Pythagoras where lengths are involved.",
    "Check whether a quadrilateral is cyclic before using opposite-angle properties; give a reason when concluding concyclicity.",
    "Distinguish between angle at the centre and angle at the circumference on the same arc to avoid doubling errors.",
    "In chord-distance problems, apply the perpendicular from centre bisects chord and then use Pythagoras in the right triangle formed.",
    "Present reasons briefly but precisely (e.g. 'angle in a semicircle', 'tangent ⟂ radius') as required in geometry answers."
]
d['vocabulary'] = [
    {"word": "Chord", "meaning": "A line segment joining any two points on a circle."},
    {"word": "Arc", "meaning": "A continuous part of the circumference of a circle."},
    {"word": "Segment of a circle", "meaning": "The region between a chord and the arc it cuts off."},
    {"word": "Sector", "meaning": "The region bounded by two radii and the arc between them."},
    {"word": "Cyclic quadrilateral", "meaning": "A quadrilateral whose all four vertices lie on a circle."},
    {"word": "Tangent", "meaning": "A line that touches a circle at exactly one point."},
    {"word": "Point of contact", "meaning": "The point where a tangent touches the circle."},
    {"word": "Secant", "meaning": "A line that intersects a circle at two distinct points."},
    {"word": "Concyclic points", "meaning": "Points that lie on the same circle."},
    {"word": "Subtended angle", "meaning": "An angle formed at a point by lines drawn from the ends of an arc or chord."},
    {"word": "Perpendicular distance", "meaning": "The shortest distance from the centre to a chord, measured along a perpendicular."},
    {"word": "Semicircle", "meaning": "Half of a circle formed by a diameter and its arc."}
]
d['figures'] = [
    {
        "caption": "Angle at the centre and angle at the circumference",
        "description": "A circle with centre O shows an arc AB. Point P lies on the remaining part of the circle. Radii OA and OB form angle AOB at the centre, and chords PA and PB form angle APB at the circumference. Angle AOB is marked as twice angle APB, illustrating the theorem relating the two angles subtended by the same arc.",
        "labels": ["Centre O", "Arc AB", "Angle at centre AOB", "Point P on circumference", "Angle at circumference APB", "Radii OA, OB"]
    },
    {
        "caption": "Perpendicular from centre to a chord",
        "description": "A circle with centre O has chord AB. A perpendicular OM is drawn from O to AB meeting it at M. Right angle at M is marked and segments AM and MB are shown equal. Radius OA forms a right-angled triangle OMA, indicating use of Pythagoras to relate radius, chord distance and half-chord.",
        "labels": ["Centre O", "Chord AB", "Perpendicular OM", "Midpoint M", "Equal halves AM, MB", "Radius OA"]
    },
    {
        "caption": "Tangent-radius property and tangents from an external point",
        "description": "A circle with centre O has a tangent PT touching at T, with radius OT perpendicular to PT. From external point P another tangent PS touches at S. Segments PT and PS are marked equal, and angles OPT and OPS are shown equal, with OP joining the external point to the centre.",
        "labels": ["Centre O", "Tangent PT", "Point of contact T", "Radius OT ⟂ PT", "Tangent PS", "Equal tangents PT, PS"]
    }
]

existing = d.get('questions', [])
# keep mcq01,02,03 but rebalance keys to 0,1,2; keep 4 shorts (04-07), keep long10 as one long, drop 08,09
q = {}
for item in existing:
    q[item['id']] = item

kept = [
    reorder_mcq(q['icse-10-math-q-circles-01'], 0),  # was 2
    reorder_mcq(q['icse-10-math-q-circles-02'], 1),  # was 2
    reorder_mcq(q['icse-10-math-q-circles-03'], 2),  # was 1
    q['icse-10-math-q-circles-04'],  # short
    q['icse-10-math-q-circles-05'],  # short
    q['icse-10-math-q-circles-06'],  # short
    q['icse-10-math-q-circles-07'],  # short (kept 4)
    copy.deepcopy(q['icse-10-math-q-circles-10']),  # long
]

added = [
    {"id":"icse-10-math-q-circles-11","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The angle in a semicircle is:",
     "options":["30°","45°","60°","90°"],"correctIndex":3,"answer":"90°",
     "explanation":"An angle subtended by a diameter at any point on the circle is a right angle; this is the angle-in-a-semicircle theorem."},
    {"id":"icse-10-math-q-circles-12","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"A tangent to a circle at point T is perpendicular to the:",
     "options":["radius through T","diameter parallel to the tangent","chord joining T to any point","secant through T"],"correctIndex":0,"answer":"radius through T",
     "explanation":"The tangent-radius theorem states that the tangent at any point of a circle is perpendicular to the radius through the point of contact."},
    {"id":"icse-10-math-q-circles-13","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"If two chords of a circle are equal, then their distances from the centre are:",
     "options":["in the ratio 1:2","equal","unequal","zero"],"correctIndex":1,"answer":"equal",
     "explanation":"Equal chords of a circle are equidistant from the centre, and conversely chords equidistant from the centre are equal."},
    {"id":"icse-10-math-q-circles-14","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"Angles in the same segment of a circle are:",
     "options":["complementary","supplementary","equal","unequal"],"correctIndex":2,"answer":"equal",
     "explanation":"Angles subtended by the same chord (or arc) at points on the same segment of the circle are equal."},
    {"id":"icse-10-math-q-circles-15","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"The opposite angles of a cyclic quadrilateral are:",
     "options":["equal","complementary","each 90°","supplementary"],"correctIndex":3,"answer":"supplementary",
     "explanation":"In a cyclic quadrilateral, the sum of either pair of opposite angles is 180°."},
    {"id":"icse-10-math-q-circles-16","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The perpendicular from the centre of a circle to a chord ______ the chord.",
     "answer":"bisects","explanation":"A perpendicular drawn from the centre to a chord divides the chord into two equal parts."},
    {"id":"icse-10-math-q-circles-17","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"Tangents drawn from an external point to a circle are equal in ______.",
     "answer":"length","explanation":"The lengths of the two tangent segments from an external point to their points of contact with the circle are equal."},
    {"id":"icse-10-math-q-circles-18","type":"fill-blank","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"The angle subtended by an arc at the centre is ______ the angle subtended by it at any point on the remaining part of the circle.",
     "answer":"double","explanation":"By the angle-at-centre theorem, the central angle is twice the angle at the circumference standing on the same arc."},
    {"id":"icse-10-math-q-circles-19","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Two chords AB and CD of a circle intersect at P inside the circle. If ∠APC = 80° and arc AC subtends 50° at the centre, find the angle subtended by arc BD at the centre. Give reasons.",
     "answer":"110°.",
     "explanation":"Angle subtended by arc AC at the circumference is 50°/2 = 25°. In intersecting-chords configuration, ∠APC equals half the sum of angles subtended by arcs AC and BD at the centre? Using the theorem: angle between two chords = 1/2(sum of angles subtended by opposite arcs at centre). So 80° = 1/2(50° + x), giving 160° = 50° + x and x = 110°. Hence arc BD subtends 110° at the centre."},
    {"id":"icse-10-math-q-circles-20","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"From an external point P, two tangents PA and PB are drawn to a circle with centre O. If ∠APB = 60°, find ∠AOB and justify your steps.",
     "answer":"120°.",
     "explanation":"OA ⟂ PA and OB ⟂ PB (radius perpendicular to tangent). In quadrilateral OAPB, sum of angles is 360°, so ∠AOB + 90° + 60° + 90° = 360°, giving ∠AOB = 120°. Alternatively, OP bisects ∠APB and ∠AOB in this configuration."},
    {"id":"icse-10-math-q-circles-21","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A student claims that any parallelogram inscribed in a circle must be a rectangle. Analyse this claim and justify whether it is true, stating the theorem used.",
     "answer":"The claim is true. In a cyclic quadrilateral, opposite angles are supplementary. In a parallelogram, opposite angles are equal. Therefore each pair of opposite angles is both equal and supplementary, so each angle is 90°. A parallelogram with all right angles is a rectangle.",
     "explanation":"Combining properties of cyclic quadrilaterals (∠A + ∠C = 180°) and parallelograms (∠A = ∠C) forces ∠A = ∠C = 90°, and similarly for the other pair."},
    {"id":"icse-10-math-q-circles-22","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"In a circle, chord AB is longer than chord CD. A student concludes that AB is closer to the centre than CD. Analyse the reasoning and state the correct relationship with justification.",
     "answer":"The conclusion is correct. The perpendicular distance d of a chord of length l from the centre of a circle of radius r satisfies d² = r² − (l/2)². A longer chord has larger l/2, so smaller d² and hence smaller distance from the centre. Therefore the longer chord AB is nearer to the centre than CD.",
     "explanation":"Using Pythagoras in the right triangle formed by radius, half-chord and perpendicular distance shows distance decreases as chord length increases for the same circle."},
    {"id":"icse-10-math-q-circles-23","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Points A, B, C, D lie on a circle in order and ∠ABC + ∠ADC = 190°. Analyse whether ABCD can be a cyclic quadrilateral and explain the result.",
     "answer":"ABCD cannot satisfy the cyclic quadrilateral angle property as stated, because for a cyclic quadrilateral opposite angles must sum to exactly 180°. A sum of 190° contradicts this theorem, so either the given measures are inconsistent or the points as described cannot all lie on the same circle with that angle sum.",
     "explanation":"The converse and theorem for cyclic quadrilaterals require ∠ABC + ∠ADC = 180°; any other sum indicates the points are not concyclic (given the configuration)."},
    {"id":"icse-10-math-q-circles-24","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A tangent is drawn at point A of a circle and a chord AB is drawn. A student measures the angle between the tangent and chord AB and finds it equals the angle in the alternate segment. Analyse why this equality holds.",
     "answer":"This is the alternate segment theorem: the angle between a tangent and a chord through the point of contact equals the angle subtended by the chord in the alternate segment. It follows from the tangent-radius perpendicularity and the angle-at-centre/angle-at-circumference relationship, which together show both angles are equal (each related to half the measure of the intercepted arc).",
     "explanation":"Let the tangent at A make angle θ with chord AB; then the central/inscribed angle relations give the angle in the alternate segment as θ, establishing the theorem used in many circle problems."}
]

# Need 22: 8 mcq,3 fill,4 short,3 long,4 analytical. Kept: 3 mcq,4 short,1 long = 8. Add 5 mcq,3 fill,0 short,2 long,4 analytical.
# But I added 5 mcq,3 fill,2 long,4 analytical = 14, total 22. Good. Keys of kept mcqs after reorder: 0,1,2. Added mcqs keys: 3,0,1,2,3 -> total 0:2,1:2,2:2,3:2.
d['questions'] = kept + added[:14]
validate_mix(d['questions'])
save('circles.json', d)
print('circles ok', len(d['keyPoints']), len(d['examFocus']), len(d['vocabulary']), len(d['figures']), len(d['questions']))

# ---- LOCI ----
d = load('loci.json')
d['keyPoints'] = [
    "A locus is the set of all points satisfying a given geometric condition and no other points.",
    "The locus of a point at a fixed distance from a fixed point is a circle with that point as centre and the distance as radius.",
    "The locus of a point at a fixed distance from a fixed straight line is a pair of lines parallel to the given line on either side at that distance.",
    "The locus of a point equidistant from two fixed points is the perpendicular bisector of the line segment joining them.",
    "The locus of a point equidistant from two intersecting straight lines is the pair of bisectors of the angles between the lines.",
    "To prove a locus, show that every point satisfying the condition lies on the figure and every point on the figure satisfies the condition.",
    "Intersection of loci gives points satisfying two or more conditions simultaneously.",
    "In coordinate geometry, a locus can be represented by an equation obtained from the given distance or ratio condition.",
    "Standard constructions (perpendicular bisector, angle bisector, parallel lines) are used to draw loci accurately with ruler and compass.",
    "Verification of a locus point is done by checking the defining condition, such as equal distances or perpendicularity."
]
d['examFocus'] = [
    "Identify which standard locus applies before writing steps or equations; name it clearly in the answer.",
    "For ‘equidistant from two points’, use the perpendicular bisector; for ‘equidistant from two lines’, use angle bisectors (pair).",
    "When a problem states two conditions, construct or describe each locus and mark their intersection(s) as the required point(s).",
    "Show construction arcs and label key points; in descriptive answers, give both the geometric description and the reason.",
    "In coordinate locus problems, let the moving point be (x, y), apply the distance formula or given condition, and simplify to the required equation.",
    "State whether the locus is a line, pair of lines, circle or another figure as appropriate to the condition.",
    "Check boundary or side conditions if the locus is restricted to a region (e.g. inside an angle or on one side of a line).",
    "Give clear justifications using congruence or equal distances when proving a constructed line is the required locus."
]
d['vocabulary'] = [
    {"word": "Locus", "meaning": "The path or set of all points satisfying one or more given conditions."},
    {"word": "Equidistant", "meaning": "At equal distances from two or more objects."},
    {"word": "Perpendicular bisector", "meaning": "A line perpendicular to a segment at its midpoint, representing points equidistant from the endpoints."},
    {"word": "Angle bisector", "meaning": "A line dividing an angle into two equal parts, representing points equidistant from the arms."},
    {"word": "Parallel lines", "meaning": "Lines in a plane that never meet and remain at a constant distance apart."},
    {"word": "Fixed point", "meaning": "A point whose position does not change in the given condition."},
    {"word": "Fixed line", "meaning": "A straight line whose position remains constant in the given condition."},
    {"word": "Intersection", "meaning": "A point common to two or more loci or lines."},
    {"word": "Condition", "meaning": "The geometric requirement that defines which points belong to the locus."},
    {"word": "Concyclic points", "meaning": "Points that lie on the same circle (a special locus)."},
    {"word": "Coordinate locus", "meaning": "A locus described by an algebraic equation in x and y."},
    {"word": "Region", "meaning": "A part of the plane that may restrict where the locus lies."}
]
d['figures'] = [
    {
        "caption": "Locus equidistant from two fixed points",
        "description": "Two fixed points A and B are joined by segment AB. The perpendicular bisector of AB is drawn as a straight line crossing AB at its midpoint M at right angles. Several points on this bisector are marked, each connected by dashed segments to A and B showing equal distances, illustrating that every point on the bisector is equidistant from A and B.",
        "labels": ["Fixed points A, B", "Segment AB", "Midpoint M", "Perpendicular bisector", "Equal distances PA = PB", "Right angle at M"]
    },
    {
        "caption": "Locus equidistant from two intersecting lines",
        "description": "Two straight lines intersect at point O forming four angles. Both angle bisectors are drawn through O, perpendicular to each other. A point on one bisector has perpendiculars dropped to the two given lines, marked equal, showing that points on the bisectors are equidistant from the intersecting lines.",
        "labels": ["Intersecting lines", "Point of intersection O", "Angle bisectors", "Equal perpendicular distances", "Pair of loci", "Right angles to arms"]
    },
    {
        "caption": "Intersection of two loci",
        "description": "A fixed point A and a fixed line l are shown. A circle centred at A represents points at a constant distance from A, and two parallel lines on either side of l represent points at a constant distance from l. The intersection points of the circle with one parallel line are highlighted as points satisfying both conditions simultaneously.",
        "labels": ["Fixed point A", "Circle locus", "Fixed line l", "Parallel-line locus", "Intersection points", "Two conditions satisfied"]
    }
]

existing = d.get('questions', [])
q = {item['id']: item for item in existing}
kept = [
    reorder_mcq(q['icse-10-math-q-loci-01'], 0),  # was 1
    reorder_mcq(q['icse-10-math-q-loci-02'], 1),  # was 2
    q['icse-10-math-q-loci-03'],  # short
    q['icse-10-math-q-loci-04'],  # short
    q['icse-10-math-q-loci-05'],  # short
    q['icse-10-math-q-loci-06'],  # short (4)
    copy.deepcopy(q['icse-10-math-q-loci-07']),  # long
]
# need 8 mcq total (have 2), 3 fill, 4 short (have 4), 3 long (have 1), 4 analytical (have 0) -> add 6 mcq,3 fill,2 long,4 analytical
added = [
    {"id":"icse-10-math-q-loci-09","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The locus of a point at a fixed distance from a fixed straight line is:",
     "options":["a single line parallel to it","a circle around the line","two lines parallel to the given line, one on each side","the perpendicular bisector of the line"],
     "correctIndex":2,"answer":"two lines parallel to the given line, one on each side",
     "explanation":"Points at a constant perpendicular distance from a given line lie on two parallel lines, one on each side of the given line."},
    {"id":"icse-10-math-q-loci-10","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The locus of a point equidistant from two intersecting lines is:",
     "options":["one perpendicular line","a circle","a single parallel line","the pair of angle bisectors"],
     "correctIndex":3,"answer":"the pair of angle bisectors",
     "explanation":"Points equidistant from two intersecting lines lie on the bisectors of the angles formed by those lines (two bisectors)."},
    {"id":"icse-10-math-q-loci-11","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"A point moves so that it is always 3 cm from a fixed point O. Its locus is:",
     "options":["a circle with centre O and radius 3 cm","a line 3 cm from O","two points 3 cm from O","a square of side 3 cm"],
     "correctIndex":0,"answer":"a circle with centre O and radius 3 cm",
     "explanation":"All points at a fixed distance (radius) from a fixed point (centre) form a circle."},
    {"id":"icse-10-math-q-loci-12","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"Points equidistant from A and B lie on:",
     "options":["line AB","the perpendicular bisector of AB","a circle with diameter AB","any line through midpoint of AB"],
     "correctIndex":1,"answer":"the perpendicular bisector of AB",
     "explanation":"The perpendicular bisector of segment AB is the locus of all points equidistant from A and B."},
    {"id":"icse-10-math-q-loci-13","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"The locus of points inside an angle equidistant from its arms is:",
     "options":["a median","a perpendicular from vertex","the bisector of the angle","a circle"],
     "correctIndex":2,"answer":"the bisector of the angle",
     "explanation":"Any point on the angle bisector is equidistant (by perpendicular distance) from the two arms of the angle."},
    {"id":"icse-10-math-q-loci-14","type":"mcq","difficulty":"hard","marks":1,"origin":"practice",
     "prompt":"How many points in a plane can be equidistant from two given points A and B and also at a given distance from A (greater than half AB and less than AB)?",
     "options":["None","Exactly one","Infinitely many","Exactly two"],
     "correctIndex":3,"answer":"Exactly two",
     "explanation":"The perpendicular bisector of AB (equidistant from A,B) intersects the circle with centre A and the given radius at two points when the radius is suitably chosen."},
    {"id":"icse-10-math-q-loci-15","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The locus of a point equidistant from two fixed points is the ______ of the line segment joining them.",
     "answer":"perpendicular bisector","explanation":"All points on the perpendicular bisector are equidistant from the two endpoints of the segment."},
    {"id":"icse-10-math-q-loci-16","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The locus of points at a constant distance r from a fixed point is a ______ of radius r.",
     "answer":"circle","explanation":"A circle is defined as the set of all points in a plane at a fixed distance from a fixed centre."},
    {"id":"icse-10-math-q-loci-17","type":"fill-blank","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"A point that satisfies two different locus conditions lies at their point of ______.",
     "answer":"intersection","explanation":"A common solution to two locus conditions is a point where the corresponding loci meet."},
    {"id":"icse-10-math-q-loci-18","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Describe and justify the locus of a point P which moves so that it is equidistant from two intersecting lines l and m.",
     "answer":"The locus is the pair of bisectors of the angles formed by lines l and m.",
     "explanation":"Let P be a point equidistant from l and m; perpendiculars from P to l and m are equal. By RHS congruence of the right triangles formed with the vertex, the line joining the vertex to P bisects the angle between l and m. Conversely, any point on an angle bisector is equidistant from the arms. Hence both angle bisectors form the required locus."},
    {"id":"icse-10-math-q-loci-19","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Points A and B are 6 cm apart. Construct and describe the locus of points P such that PA = PB and also the locus of points Q such that QA = 4 cm. State how many points satisfy both conditions and why.",
     "answer":"Locus of P is the perpendicular bisector of AB. Locus of Q is a circle with centre A and radius 4 cm. They intersect at two points.",
     "explanation":"The perpendicular bisector is 3 cm from A at midpoint, while the circle has radius 4 cm (>3 cm), so it cuts the bisector at two points on opposite sides of AB. Each intersection is 4 cm from A and equidistant from A and B."},
    {"id":"icse-10-math-q-loci-20","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A student says the locus of points equidistant from two parallel lines is one line midway between them. Analyse and refine this statement, and compare with the case of two intersecting lines.",
     "answer":"The statement is correct for two parallel lines: the locus is a single line parallel to both and midway between them, since every point on it has equal perpendicular distance to each line. For two intersecting lines, however, the locus is a pair of angle bisectors (two lines) because equal perpendicular distances occur along both bisectors of the vertical angle pairs.",
     "explanation":"Parallel lines create one constant mid-distance path, while intersecting lines create two symmetry axes (angle bisectors) with equal distances to both arms."},
    {"id":"icse-10-math-q-loci-21","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A moving point P in a plane satisfies PA = PB where A and B are fixed. Another student claims P must be the midpoint of AB. Analyse this claim.",
     "answer":"The claim is incorrect. PA = PB means P is equidistant from A and B, so P lies on the perpendicular bisector of AB. The midpoint is only one point on this locus; infinitely many other points (on the perpendicular bisector) also satisfy PA = PB.",
     "explanation":"A single condition defines a locus (here a line), not necessarily a single point, unless additional conditions are given."},
    {"id":"icse-10-math-q-loci-22","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"In coordinate geometry, a point P(x, y) moves so that its distance from (0, 0) equals its distance from (4, 0). Derive the locus and analyse its geometric meaning.",
     "answer":"Distance condition: x² + y² = (x − 4)² + y², giving x² = x² − 8x + 16, so 8x = 16 and x = 2. The locus is the straight line x = 2.",
     "explanation":"Geometrically, x = 2 is the perpendicular bisector of the segment joining (0,0) and (4,0), which lies along the x-axis with midpoint (2,0); thus algebra confirms the standard locus theorem."},
    {"id":"icse-10-math-q-loci-23","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A gardener wants to place a tap equidistant from two corners A and B of a rectangular lawn and also equidistant from two adjacent sides meeting at corner A. Analyse which loci must be constructed and whether the position is unique.",
     "answer":"Equidistant from A and B gives the perpendicular bisector of AB. Equidistant from two adjacent sides meeting at A gives the angle bisector of that right angle. The required tap position is the intersection of these two loci (within the lawn). It is unique if the two loci intersect at exactly one point inside the lawn.",
     "explanation":"Each condition corresponds to a standard locus; satisfying both requires a common point. Depending on dimensions, the intersection may be one point, giving a unique feasible position."}
]

d['questions'] = kept + added
validate_mix(d['questions'])
save('loci.json', d)
print('loci ok', len(d['keyPoints']), len(d['examFocus']), len(d['vocabulary']), len(d['figures']), len(d['questions']))

# ---- PROBABILITY ----
d = load('probability.json')
d['keyPoints'] = [
    "A random experiment is one whose outcome cannot be predicted with certainty, though all possible outcomes are known.",
    "The sample space is the complete set of all possible outcomes of a random experiment.",
    "An event is a subset of the sample space; a simple event has one outcome and a compound event has more than one.",
    "For equally likely outcomes, probability of an event E is P(E) = number of favourable outcomes / total number of outcomes.",
    "The probability of any event satisfies 0 ≤ P(E) ≤ 1; P(E)=0 for an impossible event and P(E)=1 for a sure event.",
    "The complement of event E (not E) has probability P(not E) = 1 − P(E).",
    "Mutually exclusive events cannot occur together; for such events in simple cases, probabilities of alternatives are added when appropriate.",
    "In coin, die and card experiments, listing or counting the sample space carefully avoids missing or double-counting outcomes.",
    "Experimental probability is based on observed frequency, while theoretical probability is based on equally likely outcomes.",
    "Probability answers should be given as simplified fractions, decimals or percentages as required, with clear reasoning."
]
d['examFocus'] = [
    "Write the sample space or state the total number of equally likely outcomes before finding probability.",
    "Identify favourable outcomes clearly and check they belong to the stated experiment and event.",
    "Use P(E)=n(E)/n(S) only when outcomes are equally likely; justify equally likely cases like fair coins or dice.",
    "Simplify fractions in final answers and ensure probability values lie between 0 and 1.",
    "For ‘at least’, ‘at most’ or ‘not’, consider complements or list all favourable cases systematically.",
    "In playing-card problems, recall standard deck facts (52 cards, 4 suits, 13 ranks, 12 face cards) only when implied or stated; otherwise use given data.",
    "Distinguish between ‘or’ (union, with care for overlap if any) and ‘and’ in event descriptions.",
    "Show working steps: total outcomes, favourable outcomes, probability expression and final value."
]
d['vocabulary'] = [
    {"word": "Random experiment", "meaning": "An action with uncertain outcome but known possible outcomes."},
    {"word": "Outcome", "meaning": "A possible result of a random experiment."},
    {"word": "Sample space", "meaning": "The set of all possible outcomes of an experiment."},
    {"word": "Event", "meaning": "A collection of outcomes from the sample space."},
    {"word": "Favourable outcome", "meaning": "An outcome that satisfies the given event."},
    {"word": "Equally likely outcomes", "meaning": "Outcomes that have the same chance of occurring."},
    {"word": "Theoretical probability", "meaning": "Probability calculated from known equally likely outcomes."},
    {"word": "Experimental probability", "meaning": "Probability estimated from observed frequencies in trials."},
    {"word": "Impossible event", "meaning": "An event that cannot occur; probability 0."},
    {"word": "Sure event", "meaning": "An event that must occur; probability 1."},
    {"word": "Complementary event", "meaning": "The event that E does not occur, with probability 1 − P(E)."},
    {"word": "Mutually exclusive events", "meaning": "Events that cannot happen at the same time."}
]
d['figures'] = [
    {
        "caption": "Sample space for tossing two coins",
        "description": "A tree diagram starts at a point and branches to Head and Tail for the first coin. Each branch splits again into Head and Tail for the second coin, producing four outcomes: HH, HT, TH, TT. The four end points are listed as the sample space, showing equally likely outcomes for a fair experiment.",
        "labels": ["First toss", "Second toss", "HH", "HT", "TH", "TT", "Sample space"]
    },
    {
        "caption": "Probability scale from 0 to 1",
        "description": "A horizontal number line from 0 to 1 is marked at 0, 1/2 and 1. ‘Impossible’ is labelled at 0, ‘Even chance’ near 1/2 and ‘Sure’ at 1. Example events such as probability 1/6 and 5/6 are placed appropriately to show that all probabilities lie between 0 and 1 inclusive.",
        "labels": ["0 impossible", "1/2 even chance", "1 sure", "Event probability", "Increasing likelihood"]
    },
    {
        "caption": "Favourable outcomes in a sample space",
        "description": "A rectangular region represents the sample space S with equally spaced points for outcomes of a die: 1 to 6. The outcomes 2, 4 and 6 are circled to represent the event ‘even number’. The diagram indicates P(even)=3/6=1/2 by comparing circled outcomes to total outcomes.",
        "labels": ["Sample space S", "Outcomes 1-6", "Favourable outcomes", "Event E", "Total outcomes", "P(E)=n(E)/n(S)"]
    }
]

existing = d.get('questions', [])
q = {item['id']: item for item in existing}
# existing: 3 mcq (keys 1,0,1), 6 short, 1 long. keep 3 mcq reordered to 0,1,2, keep 4 shorts (04-07), keep long10.
kept = [
    reorder_mcq(q['icse-10-math-q-prob-01'], 0),
    reorder_mcq(q['icse-10-math-q-prob-02'], 1),
    reorder_mcq(q['icse-10-math-q-prob-03'], 2),
    q['icse-10-math-q-prob-04'],
    q['icse-10-math-q-prob-05'],
    q['icse-10-math-q-prob-06'],
    q['icse-10-math-q-prob-07'],
    q['icse-10-math-q-prob-10'],
]
added = [
    {"id":"icse-10-math-q-prob-11","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The probability of an impossible event is:",
     "options":["1","1/2","between 0 and 1","0"],"correctIndex":3,"answer":"0",
     "explanation":"An impossible event has no favourable outcomes, so its probability is 0."},
    {"id":"icse-10-math-q-prob-12","type":"mcq","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"If a fair coin is tossed once, the probability of getting a head is:",
     "options":["1/2","1","0","1/4"],"correctIndex":0,"answer":"1/2",
     "explanation":"A fair coin has two equally likely outcomes (H, T), so P(head)=1/2."},
    {"id":"icse-10-math-q-prob-13","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"A die is thrown once. The probability of getting a number greater than 4 is:",
     "options":["1/6","1/3","1/2","2/3"],"correctIndex":1,"answer":"1/3",
     "explanation":"Numbers greater than 4 are 5 and 6 (2 outcomes out of 6 equally likely), so probability = 2/6 = 1/3."},
    {"id":"icse-10-math-q-prob-14","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"If P(E)=0.35, then P(not E) is:",
     "options":["0.35","0.35","0.65","1.35"],"correctIndex":2,"answer":"0.65",
     "explanation":"Complementary events satisfy P(not E)=1−P(E)=1−0.35=0.65."},
    {"id":"icse-10-math-q-prob-15","type":"mcq","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"A card is drawn from a well-shuffled pack of 52 cards. The probability of getting a king is:",
     "options":["1/52","1/26","4/13","1/13"],"correctIndex":3,"answer":"1/13",
     "explanation":"There are 4 kings in 52 cards, so probability = 4/52 = 1/13."},
    {"id":"icse-10-math-q-prob-16","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The probability of a sure event is ______.",
     "answer":"1","explanation":"A sure event always occurs, so the ratio of favourable to total outcomes is 1."},
    {"id":"icse-10-math-q-prob-17","type":"fill-blank","difficulty":"easy","marks":1,"origin":"practice",
     "prompt":"The set of all possible outcomes of an experiment is called the ______ space.",
     "answer":"sample","explanation":"The sample space lists every possible outcome of the random experiment."},
    {"id":"icse-10-math-q-prob-18","type":"fill-blank","difficulty":"medium","marks":1,"origin":"practice",
     "prompt":"For an event E, P(E) + P(not E) = ______.",
     "answer":"1","explanation":"An event either occurs or does not occur, so their probabilities add to 1."},
    {"id":"icse-10-math-q-prob-19","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"Two fair coins are tossed together. List the sample space and find the probability of getting (i) exactly one head, (ii) at least one tail.",
     "answer":"(i) 1/2 (ii) 3/4.",
     "explanation":"Sample space S = {HH, HT, TH, TT}, so n(S)=4. (i) Exactly one head: {HT, TH}, 2 outcomes, probability 2/4=1/2. (ii) At least one tail: {HT, TH, TT}, 3 outcomes, probability 3/4 (or 1−P(HH)=1−1/4=3/4)."},
    {"id":"icse-10-math-q-prob-20","type":"long","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A bag contains 5 red, 3 blue and 2 green balls, identical except for colour. One ball is drawn at random. Find the probability that it is (i) red, (ii) not blue, (iii) red or green.",
     "answer":"(i) 1/2 (ii) 7/10 (iii) 7/10.",
     "explanation":"Total balls = 10. (i) P(red)=5/10=1/2. (ii) Not blue means red or green = 7 balls, P=7/10 (or 1−3/10). (iii) Red or green = 5+2 = 7 balls, P=7/10."},
    {"id":"icse-10-math-q-prob-21","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A student says that when a die is thrown, getting an even number and getting a number less than 4 are mutually exclusive. Analyse this claim with reasons.",
     "answer":"The claim is false. Even numbers are {2,4,6} and numbers less than 4 are {1,2,3}; the outcome 2 is common to both events, so they can occur together and are not mutually exclusive.",
     "explanation":"Mutually exclusive events have no common outcome. Since 2 satisfies both conditions, the intersection is non-empty."},
    {"id":"icse-10-math-q-prob-22","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"In 50 trials, a drawing pin lands point up 18 times. A student predicts it will land point up exactly 36 times in 100 trials. Analyse this prediction.",
     "answer":"The prediction is not guaranteed. Experimental probability is 18/50=0.36, suggesting about 36 times in 100 trials as an estimate, but actual outcomes may vary due to randomness. Probability gives expected tendency, not certainty for a fixed number of trials.",
     "explanation":"Experimental results approach theoretical/long-run behaviour over many trials, but individual sets of trials can differ from the estimated value."},
    {"id":"icse-10-math-q-prob-23","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A box has 4 defective and 16 good bulbs. One bulb is drawn, found defective, and not replaced. Analyse how the probability of drawing a defective bulb changes for the second draw.",
     "answer":"Initially P(defective)=4/20=1/5. After removing one defective bulb without replacement, 3 defective and 16 good remain (19 total), so P(defective on second draw, given first defective)=3/19, which is less than 1/5 (since 3/19≈0.158 < 0.2). The probability decreases because one defective item has been removed.",
     "explanation":"Without replacement, the composition of the sample space changes after the first draw, affecting subsequent probabilities."},
    {"id":"icse-10-math-q-prob-24","type":"analytical","difficulty":"hard","marks":4,"origin":"practice",
     "prompt":"A student calculates the probability of getting a prime number on a fair die as 4/6 because 1,2,3,5 are primes. Analyse the error and give the correct probability.",
     "answer":"The error is including 1 as a prime number; 1 is neither prime nor composite. The prime numbers on a die are 2, 3 and 5 (3 outcomes), so the correct probability is 3/6 = 1/2.",
     "explanation":"Correct identification of favourable outcomes is essential; misclassifying 1 changes the count and produces an incorrect probability."}
]

d['questions'] = kept + added
validate_mix(d['questions'])
save('probability.json', d)
print('probability ok', len(d['keyPoints']), len(d['examFocus']), len(d['vocabulary']), len(d['figures']), len(d['questions']))

print('done batch 1')
