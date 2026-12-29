import json, copy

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

def make_mcq_from(q, options, correct_index):
    nq = copy.deepcopy(q)
    nq['type'] = 'mcq'
    nq['options'] = options
    nq['correctIndex'] = correct_index
    nq['answer'] = options[correct_index]
    # ensure marks reasonable
    if nq.get('marks', 1) > 2:
        nq['marks'] = 2
    return nq

def to_fill(q, answer=None):
    nq = copy.deepcopy(q)
    nq['type'] = 'fill-blank'
    nq.pop('options', None)
    nq.pop('correctIndex', None)
    if answer is not None:
        nq['answer'] = answer
    if nq.get('marks', 2) > 2:
        nq['marks'] = 2
    return nq

def to_short(q):
    nq = copy.deepcopy(q)
    nq['type'] = 'short'
    nq.pop('options', None)
    nq.pop('correctIndex', None)
    return nq

def to_long(q):
    nq = copy.deepcopy(q)
    nq['type'] = 'long'
    nq.pop('options', None)
    nq.pop('correctIndex', None)
    return nq

def to_analytical(q):
    nq = copy.deepcopy(q)
    nq['type'] = 'analytical'
    nq.pop('options', None)
    nq.pop('correctIndex', None)
    return nq

def validate(d, name):
    mix = {'mcq':0,'fill-blank':0,'short':0,'long':0,'analytical':0}
    kd = {0:0,1:0,2:0,3:0}
    for q in d['questions']:
        mix[q['type']] = mix.get(q['type'],0)+1
        if q['type']=='mcq':
            kd[q['correctIndex']] += 1
    assert len(d['questions'])==22, (name, len(d['questions']))
    assert mix == {'mcq':8,'fill-blank':3,'short':4,'long':3,'analytical':4}, (name, mix)
    assert kd == {0:2,1:2,2:2,3:2}, (name, kd)
    assert len(d['keyPoints'])>=10, (name,'kp',len(d['keyPoints']))
    assert len(d['examFocus'])>=8, (name,'ef',len(d['examFocus']))
    assert len(d['vocabulary'])>=12, (name,'voc',len(d['vocabulary']))
    assert len(d['figures'])>=3, (name,'fig',len(d['figures']))


# ---- arithmetic-progression.json ----
d = load('arithmetic-progression.json')
d['keyPoints'] = [
    "An arithmetic progression (A.P.) is a sequence in which the difference between consecutive terms is constant; this constant is the common difference d.",
    "If a is the first term and d the common difference, the nth term is T_n = a + (n − 1)d.",
    "The common difference d = T_n − T_{n−1}; it may be positive, negative or zero.",
    "The sum of the first n terms is S_n = n/2 [2a + (n − 1)d] or S_n = n/2 (a + l), where l is the last term.",
    "To find which term equals a given value, form and solve a + (n − 1)d = value for a positive integer n.",
    "Arithmetic mean of two numbers x and y is (x + y)/2; k arithmetic means between x and y form an A.P. of k + 2 terms.",
    "In word problems, identify a, d, n or S_n from the context before substituting into formulas.",
    "Sum of first n natural numbers is n(n + 1)/2; sum of first n odd numbers is n².",
    "Three terms in A.P. can be taken as (a − d), a, (a + d) to simplify symmetric conditions.",
    "Check answers for reasonableness: term number n must be a positive integer and sums should match the progression’s growth."
]
d['examFocus'] = [
    "Write the correct formula for T_n or S_n before substitution and show clear algebraic steps.",
    "When given two terms (e.g. T_p and T_q), form simultaneous equations to find a and d.",
    "For ‘which term’ questions, verify that n comes out as a positive integer; if not, recheck calculations.",
    "In application problems (savings, rows, deposits), clearly state what a, d and n represent.",
    "Use the appropriate sum formula: n/2(a + l) when last term is known, else n/2[2a + (n − 1)d].",
    "For inserting arithmetic means, compute d = (b − a)/(k + 1) carefully, including fractional means if required.",
    "When finding sums over a range (e.g. 21 to 40), use difference of sums: S_40 − S_20.",
    "State final answers with correct units/values and, where asked, give both the term and the sum."
]
d['vocabulary'] = [
    {"term":"Arithmetic progression (A.P.)","meaning":"A sequence with a constant difference between consecutive terms."},
    {"term":"First term (a)","meaning":"The initial term of an arithmetic progression."},
    {"term":"Common difference (d)","meaning":"The fixed amount added to each term to get the next term."},
    {"term":"nth term (T_n)","meaning":"The term at position n, given by T_n = a + (n − 1)d."},
    {"term":"Last term (l)","meaning":"The final term in a finite arithmetic progression."},
    {"term":"Sum of n terms (S_n)","meaning":"The total of the first n terms of an arithmetic progression."},
    {"term":"Arithmetic mean","meaning":"The average of two numbers, equal to half their sum, which fits between them in an A.P."},
    {"term":"Sequence","meaning":"An ordered list of numbers following a rule."},
    {"term":"Series","meaning":"The sum of the terms of a sequence."},
    {"term":"Consecutive terms","meaning":"Terms that follow one after another in a sequence."},
    {"term":"Finite A.P.","meaning":"An arithmetic progression with a limited number of terms."},
    {"term":"General term","meaning":"A formula expressing the nth term of a sequence."}
]
d['figures'] = d.get('figures') or []
if len(d['figures']) < 3:
    d['figures'] = [
        {"id":"ap-fig-1","title":"Terms of an arithmetic progression","description":"A number-line style diagram showing equally spaced terms a, a+d, a+2d, a+3d with arrows indicating the constant common difference d between consecutive terms.","alt":"Equally spaced A.P. terms showing constant difference"},
        {"id":"ap-fig-2","title":"Deriving the sum of n terms","description":"Pairs of terms written forward and backward (first with last, second with second-last) illustrating that each pair sums to (a + l), leading to S_n = n(a + l)/2.","alt":"Pairing of A.P. terms to derive sum formula"},
        {"id":"ap-fig-3","title":"Arithmetic means between two numbers","description":"A sequence from a to b with k inserted means marked between them, showing equal step size d = (b − a)/(k + 1).","alt":"Inserted arithmetic means forming equal steps"}
    ]

q = {x['id']: x for x in d['questions']}
# keep/convert as planned
q01 = reorder_mcq(q['icse-10-math-q-ap-01'], 0)  # keep mcq, ci 0
q02 = reorder_mcq(q['icse-10-math-q-ap-02'], 1)
q03 = to_fill(q['icse-10-math-q-ap-03'])  # keep fill
q04 = to_fill(q['icse-10-math-q-ap-04'])  # keep fill
q05 = to_short(q['icse-10-math-q-ap-05'])
q06 = to_short(q['icse-10-math-q-ap-06'])
q07 = to_long(q['icse-10-math-q-ap-07'])
q08 = make_mcq_from(q['icse-10-math-q-ap-08'], ["The 20th term", "The 21st term", "The 22nd term", "The 23rd term"], 2)
q08['answer'] = "The 22nd term"  # match option
q09 = reorder_mcq(q['icse-10-math-q-ap-09'], 3)
q10 = to_short(q['icse-10-math-q-ap-10'])
q11 = to_long(q['icse-10-math-q-ap-11'])
q12 = to_long(q['icse-10-math-q-ap-12'])
q13 = to_analytical(q['icse-10-math-q-ap-13'])
q14 = reorder_mcq(q['icse-10-math-q-ap-14'], 0)
q15 = to_short(q['icse-10-math-q-ap-15'])
q15['prompt'] = "Find the sum of the integers from 21 to 40 inclusive."
q15['answer'] = "610"
q15['explanation'] = "Sum 1 to 40 is 40×41/2 = 820 and sum 1 to 20 is 20×21/2 = 210, so the required sum is 820 − 210 = 610."
q16 = make_mcq_from(q['icse-10-math-q-ap-16'], ["8 terms", "9 terms", "10 terms", "12 terms"], 2)
q16['answer'] = "10 terms"
q17 = reorder_mcq(q['icse-10-math-q-ap-17'], 1)
q18 = to_analytical(q['icse-10-math-q-ap-18'])
q19 = make_mcq_from(q['icse-10-math-q-ap-19'], ["299", "300", "301", "302"], 3)
q19['prompt'] = "The first term of an arithmetic progression is 5 and the common difference is 3. The 100th term is:"
q19['answer'] = "302"
q19['explanation'] = "Using T_n = a + (n − 1)d, T_100 = 5 + 99×3 = 5 + 297 = 302."
q20 = to_analytical(q['icse-10-math-q-ap-20'])
q21 = to_fill(q['icse-10-math-q-ap-21'])
q22 = to_analytical(q['icse-10-math-q-ap-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'arithmetic-progression.json')
save('arithmetic-progression.json', d)
print('AP ok')


# ---- banking.json ----
d = load('banking.json')
d['keyPoints'] = [
    "A Recurring Deposit (RD) is a scheme where a fixed instalment is deposited every month for a chosen period and earns interest.",
    "Total deposit (principal sum of instalments) = monthly instalment P × number of months n.",
    "Instalment-months (equivalent principal for 1 month) = P × n(n + 1)/2.",
    "Interest on RD (simple interest) is I = P × n(n + 1) × r / (2 × 12 × 100) = P n(n+1)r / 2400, where r is rate % per annum.",
    "Maturity value MV = total deposit + interest = Pn + I.",
    "The divisor 2400 comes from 100 (percentage), 12 (months per year) and 2 (from sum 1+2+...+n).",
    "Each instalment earns interest only for the months it remains in the account; the first for n months, the last for 1 month.",
    "RD interest is less than interest on the same total deposited as a lump-sum fixed deposit for the full term, because money is deposited gradually.",
    "Given any three of P, n, r, I, MV, the unknown can be found by forming and solving the appropriate equation.",
    "Always check units (months, per annum rate) and verify by substitution when finding P, n or r."
]
d['examFocus'] = [
    "Write the RD interest formula with correct substitution of P, n and r before calculating.",
    "Compute n(n+1)/2 or n(n+1) carefully to avoid arithmetic errors in instalment-months.",
    "Distinguish total deposit (Pn) from maturity value (Pn + I) in the final answer.",
    "When asked to find P, n or r, rearrange the formula stepwise and state the answer with units.",
    "For ‘months to term’ problems, select the positive integer root and reject impossible values.",
    "In comparison questions (RD vs fixed/lump sum), calculate both interests/values and explain the difference clearly.",
    "Remember the last instalment earns interest for 1 month and the first for n months.",
    "Verify answers by substituting back into I or MV when time permits."
]
d['vocabulary'] = [
    {"term":"Recurring Deposit (RD)","meaning":"A savings scheme with regular monthly instalments for a fixed term earning interest."},
    {"term":"Instalment (P)","meaning":"The fixed amount deposited every month."},
    {"term":"Term (n)","meaning":"The duration of the deposit in months."},
    {"term":"Rate of interest (r)","meaning":"The annual percentage rate at which interest is calculated."},
    {"term":"Instalment-months","meaning":"The sum of months each instalment is held, equal to n(n+1)/2 in total units."},
    {"term":"Interest (I)","meaning":"The amount earned on deposits over the term, calculated as simple interest on instalment-months."},
    {"term":"Maturity value (MV)","meaning":"The total amount received at the end, equal to total deposits plus interest."},
    {"term":"Principal (RD context)","meaning":"The effective amount on which interest is computed via instalment-months."},
    {"term":"Fixed deposit","meaning":"A lump-sum deposit held for a fixed term, used for comparison with RD."},
    {"term":"Per annum","meaning":"For each year; annual rate used in RD calculations."},
    {"term":"Quarter","meaning":"A three-month period; sometimes used in banking contexts (RD interest is usually credited as per scheme)."},
    {"term":"Nominal value (context)","meaning":"Face or stated value; distinguish from amounts actually deposited/received."}
]
d['figures'] = [
    {"id":"bank-fig-1","title":"Monthly instalments on a timeline","description":"A horizontal timeline showing equal monthly deposits P at month 1 to month n, with the first deposit held longest and the last for one month, illustrating instalment-months.","alt":"Timeline of recurring deposit instalments"},
    {"id":"bank-fig-2","title":"Maturity value components","description":"A stacked bar showing total deposits (Pn) and interest (I) combining to form maturity value MV = Pn + I.","alt":"Maturity value as deposits plus interest"},
    {"id":"bank-fig-3","title":"RD versus lump-sum deposit","description":"Comparison diagram showing gradual RD deposits accumulating to the same total as a lump-sum fixed deposit, explaining why RD earns less interest over the same term.","alt":"Comparison of recurring deposit and fixed deposit"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-bank-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-bank-02'], 1)
q03 = to_short(q['icse-10-math-q-bank-03'])
q03['prompt'] = "A depositor pays 2000 rupees every month for 12 months. Find the total amount deposited."
q03['explanation'] = "Total amount deposited = monthly instalment × number of months = 2000 × 12 = 24000 rupees."
q04 = to_fill(q['icse-10-math-q-bank-04'])
q05 = make_mcq_from(q['icse-10-math-q-bank-05'], ["Interest ₹960, MV ₹24960", "Interest ₹1040, MV ₹24040", "Interest ₹2080, MV ₹26080", "Interest ₹1040, MV ₹25040"], 3)
q05['prompt'] = "Ravi deposits ₹2000 every month for 12 months at 8% per annum in a recurring deposit. The interest and maturity value are:"
q05['explanation'] = "I = Pn(n+1)r/2400 = 2000×12×13×8/2400 = 1040. MV = Pn + I = 24000 + 1040 = 25040 rupees."
q06 = make_mcq_from(q['icse-10-math-q-bank-06'], ["₹14400", "₹15000", "₹15180", "₹15600"], 2)
q06['prompt'] = "The maturity value of a recurring deposit of ₹1200 per month for 12 months at 10% per annum is:"
q06['explanation'] = "I = 1200×12×13×10/2400 = 780. MV = 1200×12 + 780 = 14400 + 780 = 15180 rupees."
q07 = to_long(q['icse-10-math-q-bank-07'])
q08 = to_analytical(q['icse-10-math-q-bank-08'])
q09 = to_short(q['icse-10-math-q-bank-09'])
q10 = reorder_mcq(q['icse-10-math-q-bank-10'], 1)
q11 = to_fill(q['icse-10-math-q-bank-11'])
q12 = make_mcq_from(q['icse-10-math-q-bank-12'], ["MV = P + n + I", "MV = P × n × I", "MV = P × n + I", "MV = I − P × n"], 2)
q12['prompt'] = "The maturity value of a recurring deposit in terms of instalment P, term n months and interest I is:"
q12['explanation'] = "Maturity value equals the total of all instalments plus interest earned: MV = P × n + I."
q13 = to_long(q['icse-10-math-q-bank-13'])
q14 = to_analytical(q['icse-10-math-q-bank-14'])
q15 = reorder_mcq(q['icse-10-math-q-bank-15'], 3)
q16 = to_short(q['icse-10-math-q-bank-16'])
q17 = to_long(q['icse-10-math-q-bank-17'])
q18 = reorder_mcq(q['icse-10-math-q-bank-18'], 0)
q19 = to_short(q['icse-10-math-q-bank-19'])
q20 = to_analytical(q['icse-10-math-q-bank-20'])
q21 = to_fill(q['icse-10-math-q-bank-21'])
q22 = to_analytical(q['icse-10-math-q-bank-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'banking.json')
save('banking.json', d)
print('banking ok')


# ---- coordinate-geometry-reflection.json ----
d = load('coordinate-geometry-reflection.json')
d['keyPoints'] = [
    "Reflection in the x-axis maps (x, y) to (x, −y); reflection in the y-axis maps (x, y) to (−x, y).",
    "Reflection in the origin maps (x, y) to (−x, −y), equivalent to reflection in x-axis followed by y-axis (or vice versa).",
    "Invariant points under reflection in a line are exactly the points lying on that line (e.g. x-axis points under reflection in x-axis).",
    "The mid-point of the segment joining (x₁, y₁) and (x₂, y₂) is ((x₁ + x₂)/2, (y₁ + y₂)/2).",
    "The section formula for internal division in ratio m:n is ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)); mid-point is the special case m = n.",
    "Gradient (slope) of a line through (x₁, y₁) and (x₂, y₂) is (y₂ − y₁)/(x₂ − x₁), provided x₂ ≠ x₁.",
    "Equation of a line can be found using point-slope or two-point form; vertical lines have equation x = constant, horizontal y = constant.",
    "Collinearity can be verified by equal gradients between pairs or by showing one point satisfies the line through the other two (or using section/mid-point relations).",
    "Reflection preserves distances and shape but reverses orientation; combining reflections gives standard images.",
    "Always state coordinates clearly as ordered pairs and check which axis/line/origin a reflection refers to."
]
d['examFocus'] = [
    "Apply the correct reflection rule for x-axis, y-axis, origin, or line y = x as specified.",
    "Write mid-point and section formula with correct order of coordinates and ratio parts (m with x₂, n with x₁).",
    "For ‘find the other end’ problems, use the mid-point/section formula and solve for unknown coordinates.",
    "Show substitution steps when finding gradients and equations of lines; verify with given points if asked.",
    "Identify invariant points by relating the reflection rule to the line of reflection.",
    "In multi-step problems (reflect then find mid-point/line), track each image point accurately.",
    "State whether a point lies on an axis and use that fact when relevant (e.g. reflection leaves it unchanged in that case).",
    "Give final answers as coordinates, equations, or values exactly as requested."
]
d['vocabulary'] = d.get('vocabulary') or []
# extend vocabulary
base_voc = [
    {"term":"Reflection","meaning":"A transformation producing a mirror image of a point or figure in a given line or point."},
    {"term":"Image","meaning":"The point or figure obtained after a transformation."},
    {"term":"Invariant point","meaning":"A point that remains unchanged under a transformation."},
    {"term":"Origin","meaning":"The point (0, 0) where the x-axis and y-axis intersect."},
    {"term":"Mid-point","meaning":"The point exactly halfway between two endpoints of a line segment."},
    {"term":"Section formula","meaning":"A formula giving coordinates of a point dividing a segment internally in a given ratio."},
    {"term":"Gradient (slope)","meaning":"A measure of the steepness of a line, rise over run."},
    {"term":"Collinear points","meaning":"Points that lie on the same straight line."},
    {"term":"x-axis / y-axis","meaning":"The horizontal and vertical reference lines in the Cartesian plane."},
    {"term":"Cartesian coordinates","meaning":"An ordered pair (x, y) locating a point in the plane."},
    {"term":"Trisection points","meaning":"Points dividing a line segment into three equal parts."},
    {"term":"Ordered pair","meaning":"A pair of numbers (x, y) written in a specific order to represent a point."}
]
# merge keeping existing terms where possible
existing_terms = {v['term'].lower(): v for v in d['vocabulary'] if 'term' in v}
for v in base_voc:
    if v['term'].lower() not in existing_terms:
        d['vocabulary'].append(v)
    else:
        existing_terms[v['term'].lower()]['meaning'] = v['meaning']
d['vocabulary'] = d['vocabulary'][:12] if len(d['vocabulary'])>=12 else d['vocabulary']
# ensure 12
while len(d['vocabulary']) < 12:
    for v in base_voc:
        if v not in d['vocabulary']:
            d['vocabulary'].append(v)
        if len(d['vocabulary'])>=12: break

# figures
d['figures'] = [
    {"id":"cg-fig-1","title":"Reflection in axes and origin","description":"Coordinate plane showing a point and its images under reflection in the x-axis, y-axis and origin with dashed mirror lines/point and equal perpendicular distances indicated.","alt":"Reflections of a point in axes and origin"},
    {"id":"cg-fig-2","title":"Mid-point and section of a line segment","description":"A line segment AB with its mid-point marked and another point dividing AB in ratio m:n, labeled with coordinate expressions.","alt":"Mid-point and internal division of a segment"},
    {"id":"cg-fig-3","title":"Gradient and equation of a line","description":"A straight line through two plotted points showing rise and run for gradient and the intercepts used to form its equation.","alt":"Line through two points showing gradient"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-cg-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-cg-02'], 1)
q03 = to_fill(q['icse-10-math-q-cg-03'])
q04 = to_fill(q['icse-10-math-q-cg-04'])
q05 = make_mcq_from(q['icse-10-math-q-cg-05'], ["All points on the y-axis", "Only the origin", "All points in the plane", "All points on the x-axis"], 3)
q05['prompt'] = "Points invariant under reflection in the x-axis are:"
q05['explanation'] = "Reflection in the x-axis maps (x, y) to (x, −y). A point is invariant if y = −y, i.e. y = 0, so all points on the x-axis remain unchanged."
q06 = to_short(q['icse-10-math-q-cg-06'])
q07 = to_long(q['icse-10-math-q-cg-07'])
q08 = make_mcq_from(q['icse-10-math-q-cg-08'], ["(4, 3)", "(6, 4)", "(7, 4)", "(7, 5)"], 2)
q08['prompt'] = "The point that divides the segment joining (1, 2) and (10, 5) in the ratio 2:1 is:"
q08['explanation'] = "Using section formula: ((2×10 + 1×1)/(2+1), (2×5 + 1×2)/(2+1)) = (21/3, 12/3) = (7, 4)."
q09 = to_short(q['icse-10-math-q-cg-09'])
q10 = reorder_mcq(q['icse-10-math-q-cg-10'], 1)
q11 = to_long(q['icse-10-math-q-cg-11'])
q12 = make_mcq_from(q['icse-10-math-q-cg-12'], ["(4, 5)", "(5, 8)", "(5, 6)", "(7, 6)"], 2)
q12['prompt'] = "The mid-point of a segment is (3, 4) and one end is (1, 2). The other end is:"
q12['explanation'] = "Let other end be (x, y). Then (1+x)/2 = 3 and (2+y)/2 = 4, giving x = 5 and y = 6, so the point is (5, 6)."
q13 = to_short(q['icse-10-math-q-cg-13'])
q14 = reorder_mcq(q['icse-10-math-q-cg-14'], 3)
q15 = to_short(q['icse-10-math-q-cg-15'])
q15['prompt'] = "Find the equation of the line passing through (0, 5) and (3, 5)."
q15['answer'] = "y = 5"
q15['explanation'] = "Both points have y-coordinate 5, so the line is horizontal with equation y = 5."
q16 = to_long(q['icse-10-math-q-cg-16'])
q17 = to_analytical(q['icse-10-math-q-cg-17'])
q18 = reorder_mcq(q['icse-10-math-q-cg-18'], 0)
q19 = to_analytical(q['icse-10-math-q-cg-19'])
q20 = to_analytical(q['icse-10-math-q-cg-20'])
q21 = to_fill(q['icse-10-math-q-cg-21'])
q22 = to_analytical(q['icse-10-math-q-cg-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'coordinate-geometry-reflection.json')
save('coordinate-geometry-reflection.json', d)
print('coordinate ok')


# ---- factorisation-and-remainder-theorem.json ----
d = load('factorisation-and-remainder-theorem.json')
d['keyPoints'] = [
    "Remainder Theorem: if a polynomial f(x) is divided by (x − a), the remainder is f(a).",
    "Factor Theorem: (x − a) is a factor of f(x) if and only if f(a) = 0.",
    "For a divisor (ax − b), write as a(x − b/a) or evaluate remainder as f(b/a).",
    "To factorise a cubic, find one root by testing factors of the constant term, divide/factor out the corresponding linear factor, then factorise the quadratic.",
    "If (x − a) is a factor, polynomial division or synthetic/inspection gives the remaining factor.",
    "A polynomial of degree n has at most n real roots (counting multiplicity as per algebraic context).",
    "When a polynomial is divisible by (x − p) and (x − q), both f(p)=0 and f(q)=0 give simultaneous equations for unknown coefficients.",
    "The value f(k) is obtained by substituting x = k; it equals remainder on division by (x − k).",
    "Multiplicity: if (x − a)^2 is a factor, x = a is a repeated root.",
    "Always show substitution and arithmetic clearly when applying remainder/factor theorem."
]
d['examFocus'] = [
    "State and apply Remainder/Factor Theorem with correct substitution (note sign: divisor x + 2 means a = −2).",
    "Test possible rational roots systematically using factors of the constant term (for monic/appropriate polynomials).",
    "After finding one factor, perform accurate polynomial division or factorisation to get the quotient.",
    "For unknown coefficients with given factors, write f(a)=0 equations and solve simultaneously.",
    "When dividing by (2x − 1) or (3x + 2), use x = 1/2 or x = −2/3 respectively for the remainder.",
    "Factorise completely and state all linear/quadratic factors as required.",
    "Check factors by quick substitution or expansion where feasible.",
    "Present final factorised form clearly, e.g. (x − 1)(x − 2)(x − 3)."
]
d['vocabulary'] = [
    {"term":"Polynomial","meaning":"An expression consisting of variables and coefficients with non-negative integer powers."},
    {"term":"Degree","meaning":"The highest power of the variable in a polynomial."},
    {"term":"Factor","meaning":"A polynomial that divides another polynomial exactly with zero remainder."},
    {"term":"Remainder","meaning":"The value left over when one polynomial is divided by another."},
    {"term":"Remainder Theorem","meaning":"The remainder on dividing f(x) by (x − a) is f(a)."},
    {"term":"Factor Theorem","meaning":"(x − a) is a factor of f(x) iff f(a)=0."},
    {"term":"Root/zero","meaning":"A value of x for which f(x)=0."},
    {"term":"Quotient","meaning":"The result obtained when a polynomial is divided by a factor."},
    {"term":"Coefficient","meaning":"A numerical or constant factor multiplying a variable term."},
    {"term":"Cubic polynomial","meaning":"A polynomial of degree 3."},
    {"term":"Multiplicity","meaning":"The number of times a particular root/factor occurs."},
    {"term":"Dividend/divisor","meaning":"The polynomial being divided and the polynomial dividing it, respectively."}
]
d['figures'] = [
    {"id":"fac-fig-1","title":"Factor theorem and roots","description":"A schematic showing f(a)=0 implying (x−a) is a factor and x=a is an x-intercept/root on a polynomial graph.","alt":"Relationship between factor, root and graph"},
    {"id":"fac-fig-2","title":"Polynomial division layout","description":"A layout illustrating division of a cubic by a linear factor to obtain a quadratic quotient and zero remainder.","alt":"Polynomial division giving quotient"},
    {"id":"fac-fig-3","title":"Testing possible rational roots","description":"A table/list of factors of the constant term tested in f(x) to find a value giving zero.","alt":"Testing candidate roots using factor theorem"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-fac-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-fac-02'], 1)
q03 = make_mcq_from(q['icse-10-math-q-fac-03'], ["5", "6", "7", "9"], 2)
q03['prompt'] = "The remainder when 2x³ − 3x² + 4x − 5 is divided by (x − 2) is:"
q03['explanation'] = "By Remainder Theorem, remainder = f(2) = 2(8) − 3(4) + 4(2) − 5 = 16 − 12 + 8 − 5 = 7."
q04 = to_fill(q['icse-10-math-q-fac-04'])
q05 = make_mcq_from(q['icse-10-math-q-fac-05'], ["(x − 2)(x² − x + 2)", "(x − 2)(x² + x + 2)", "(x + 2)(x² − x + 2)", "(x − 2)(x² − x − 2)"], 0)
q05['prompt'] = "Since x − 2 is a factor of x³ − 3x² + 4x − 4, the complete factorisation is:"
q05['explanation'] = "f(2)=8−12+8−4=0, so (x−2) is a factor. Dividing gives x³−3x²+4x−4 = (x−2)(x² − x + 2)."
q06 = to_short(q['icse-10-math-q-fac-06'])
q07 = to_long(q['icse-10-math-q-fac-07'])
q08 = to_short(q['icse-10-math-q-fac-08'])
q09 = to_analytical(q['icse-10-math-q-fac-09'])
q10 = to_long(q['icse-10-math-q-fac-10'])
q11 = reorder_mcq(q['icse-10-math-q-fac-11'], 3)
q12 = make_mcq_from(q['icse-10-math-q-fac-12'], ["−7/2", "−3", "−5/2", "−2"], 1)
q12['prompt'] = "The remainder when 2x³ − 3x² + 4x − 5 is divided by (2x − 1) is:"
q12['explanation'] = "Remainder = f(1/2) = 2(1/8) − 3(1/4) + 4(1/2) − 5 = 1/4 − 3/4 + 2 − 5 = −3.5? wait: 1/4−3/4 = −1/2, −1/2+2 = 3/2, 3/2−5 = −7/2."
q12['options'] = ["−4", "−7/2", "−3", "−5/2"]
q12['correctIndex'] = 1
q12['answer'] = "−7/2"
q12['explanation'] = "By Remainder Theorem for (2x−1), remainder = f(1/2)=2(1/8)−3(1/4)+4(1/2)−5=1/4−3/4+2−5=−7/2."
q13 = to_analytical(q['icse-10-math-q-fac-13'])
q14 = to_analytical(q['icse-10-math-q-fac-14'])
q15 = to_fill(q['icse-10-math-q-fac-15'])
q16 = reorder_mcq(q['icse-10-math-q-fac-16'], 2)
q17 = to_long(q['icse-10-math-q-fac-17'])
q18 = to_short(q['icse-10-math-q-fac-18'])
q19 = to_analytical(q['icse-10-math-q-fac-19'])
q20 = reorder_mcq(q['icse-10-math-q-fac-20'], 3)
q21 = to_fill(q['icse-10-math-q-fac-21'])
q22 = to_short(q['icse-10-math-q-fac-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'factorisation-and-remainder-theorem.json')
save('factorisation-and-remainder-theorem.json', d)
print('factorisation ok')


# ---- gst.json ----
d = load('gst.json')
d['keyPoints'] = [
    "GST (Goods and Services Tax) is an indirect tax on supply of goods and services; price to consumer is taxable value plus GST.",
    "Intra-state supply: GST is split equally into CGST (Central) and SGST (State) at half the GST rate each.",
    "Inter-state supply: IGST (Integrated GST) is charged at the full GST rate by the central government.",
    "Input Tax Credit (ITC): tax paid on purchases/inputs can be set off against tax collected on sales (output tax).",
    "Net GST payable = Output tax − Input tax credit (subject to rules; in problems usually simple difference).",
    "Taxable value is the price on which GST is calculated; GST = taxable value × rate/100.",
    "Inclusive price = taxable value + GST; taxable value can be found from inclusive price using taxable value = inclusive price × 100/(100 + rate).",
    "Trade discount is deducted from list/marked price before calculating GST; cash discount (if allowed for prompt payment) is generally computed on the amount payable as per terms stated in problem.",
    "In a supply chain, each stage pays net tax on value added; total GST ultimately borne relates to final taxable value to consumer.",
    "Always identify whether supply is intra-state or inter-state to determine CGST/SGST vs IGST."
]
d['examFocus'] = [
    "Read carefully: intra-state (CGST+SGST) or inter-state (IGST) and apply correct split/rate.",
    "Compute GST on taxable value (after trade discount), not on list price unless stated.",
    "Find net GST payable as output tax minus input tax credit with clear steps.",
    "For inclusive-price questions, extract taxable value accurately using reverse percentage.",
    "In chain problems (manufacturer-wholesaler-retailer-consumer), track taxable values and ITC/output at each stage as required.",
    "State amounts in rupees with proper labels (taxable value, CGST, SGST, IGST, total).",
    "Distinguish trade discount (before GST) from cash discount conditions given in the question.",
    "Show calculations neatly; small percentage/arithmetic errors are common—double-check."
]
d['vocabulary'] = [
    {"term":"GST","meaning":"Goods and Services Tax, a value-added indirect tax on supply of goods and services."},
    {"term":"CGST","meaning":"Central Goods and Services Tax, central component on intra-state supplies."},
    {"term":"SGST","meaning":"State Goods and Services Tax, state component on intra-state supplies."},
    {"term":"IGST","meaning":"Integrated Goods and Services Tax, levied on inter-state supplies."},
    {"term":"Taxable value","meaning":"The value of supply on which GST rate is applied."},
    {"term":"Input Tax Credit (ITC)","meaning":"Credit for GST paid on purchases that can be used to reduce GST payable on sales."},
    {"term":"Output tax","meaning":"GST collected on sales/supplies made."},
    {"term":"Net GST payable","meaning":"Output tax minus eligible input tax credit."},
    {"term":"Invoice value","meaning":"Total amount payable, often taxable value plus GST."},
    {"term":"Trade discount","meaning":"A discount on list price allowed before calculating GST."},
    {"term":"Intra-state supply","meaning":"Supply where supplier and place of supply are in the same state."},
    {"term":"Inter-state supply","meaning":"Supply where supplier and place of supply are in different states."}
]
d['figures'] = [
    {"id":"gst-fig-1","title":"Intra-state vs inter-state GST","description":"Diagram showing same-state transaction split into CGST and SGST, and different-state transaction charged as IGST.","alt":"CGST-SGST and IGST comparison"},
    {"id":"gst-fig-2","title":"Input tax credit flow","description":"Flowchart showing GST paid on purchases as ITC set off against GST on sales to compute net GST payable.","alt":"Input tax credit set-off against output tax"},
    {"id":"gst-fig-3","title":"Price breakup with discount and GST","description":"Breakup from list price to trade discount, taxable value, GST added, and final invoice/cash payment as applicable.","alt":"List price to invoice value with GST"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-gst-01'], 0)
q02 = make_mcq_from(q['icse-10-math-q-gst-02'], ["output tax", "input tax credit", "trade discount", "taxable value"], 1)
q02['prompt'] = "Net GST payable to the government is output tax on sales minus the ______ on purchases."
q02['explanation'] = "Input Tax Credit (ITC) is the GST paid on purchases that can be deducted from output tax to arrive at net GST payable."
q03 = reorder_mcq(q['icse-10-math-q-gst-03'], 3)
q04 = to_fill(q['icse-10-math-q-gst-04'])
q05 = reorder_mcq(q['icse-10-math-q-gst-05'], 2)
q06 = to_short(q['icse-10-math-q-gst-06'])
q06['prompt'] = "A consumer pays ₹10,620 inclusive of GST at 18%. Find the taxable value."
q06['explanation'] = "Taxable value = 10620 × 100/(100+18) = 10620 × 100/118 = 9000 rupees."
q07 = to_long(q['icse-10-math-q-gst-07'])
q08 = to_short(q['icse-10-math-q-gst-08'])
q09 = to_short(q['icse-10-math-q-gst-09'])
q10 = to_long(q['icse-10-math-q-gst-10'])
q11 = reorder_mcq(q['icse-10-math-q-gst-11'], 3)
q12 = to_fill(q['icse-10-math-q-gst-12'])
q13 = reorder_mcq(q['icse-10-math-q-gst-13'], 0)
q14 = to_analytical(q['icse-10-math-q-gst-14'])
q15 = to_long(q['icse-10-math-q-gst-15'])
q16 = to_analytical(q['icse-10-math-q-gst-16'])
q17 = reorder_mcq(q['icse-10-math-q-gst-17'], 1)
q18 = to_fill(q['icse-10-math-q-gst-18'])
q19 = to_short(q['icse-10-math-q-gst-19'])
q20 = to_analytical(q['icse-10-math-q-gst-20'])
q21 = reorder_mcq(q['icse-10-math-q-gst-21'], 2)
q22 = to_analytical(q['icse-10-math-q-gst-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'gst.json')
save('gst.json', d)
print('gst ok')


# ---- linear-inequations.json ----
d = load('linear-inequations.json')
d['keyPoints'] = [
    "A linear inequation in one variable is an inequality of the form ax + b < c, ≤ c, > c or ≥ c.",
    "Solving rules are like equations, except: multiplying or dividing both sides by a negative number reverses the inequality sign.",
    "Adding or subtracting the same number on both sides does not change the sense of the inequality.",
    "The solution of an inequation is usually a range (interval) of values, written in set notation or shown on a number line.",
    "On a number line, use an open circle for strict inequalities (<, >) and a filled/closed circle for inclusive inequalities (≤, ≥).",
    "Compound inequations like a < bx + c ≤ d are solved by operating on all three parts together (where valid).",
    "Integer or natural number solutions are obtained by listing values from the solution range that satisfy the stated domain.",
    "Word problems require forming an inequation from conditions (at most, at least, more than, less than) and interpreting the solution.",
    "When coefficients are fractions, clear denominators carefully while preserving inequality sense.",
    "Always verify by testing a value inside and outside the solution set."
]
d['examFocus'] = [
    "Reverse the inequality sign whenever you multiply or divide by a negative number; state or show this step.",
    "Express answers in the form requested: set notation, interval description, number line, or integer list.",
    "For compound inequations, perform the same operation on all parts and simplify carefully.",
    "Mark endpoints correctly on number lines (open vs closed) and shade the correct direction.",
    "When asked for integer solutions, read the domain (integers, positive integers, natural numbers) carefully.",
    "Translate words accurately: ‘at most’ means ≤, ‘at least’ means ≥, ‘less than’ means <, ‘more than’ means >.",
    "Check boundary values to confirm inclusion/exclusion.",
    "Show algebraic steps clearly, especially sign changes and fraction handling."
]
d['vocabulary'] = [
    {"term":"Inequation (inequality)","meaning":"A mathematical statement comparing two expressions using <, >, ≤ or ≥."},
    {"term":"Solution set","meaning":"The set of all values that satisfy an inequation."},
    {"term":"Linear inequation","meaning":"An inequation in which the variable has degree 1."},
    {"term":"Compound inequation","meaning":"Two inequalities combined into one statement, e.g. a < x ≤ b."},
    {"term":"Strict inequality","meaning":"An inequality using < or > that excludes the endpoint."},
    {"term":"Inclusive inequality","meaning":"An inequality using ≤ or ≥ that includes the endpoint."},
    {"term":"Number line","meaning":"A line representing numbers in order, used to show solution ranges."},
    {"term":"Open circle","meaning":"A marker on a number line indicating an endpoint not included."},
    {"term":"Closed (filled) circle","meaning":"A marker indicating an endpoint included in the solution."},
    {"term":"Domain","meaning":"The set of permissible values (e.g. integers, real numbers) for the variable."},
    {"term":"Transposition","meaning":"Moving a term to the other side of an inequality by adding/subtracting."},
    {"term":"Reversal of sign","meaning":"Changing < to > (etc.) when multiplying/dividing by a negative number."}
]
d['figures'] = [
    {"id":"ineq-fig-1","title":"Number line representation","description":"Number lines showing open and closed circles with shaded regions for inequalities such as x > 2 and x ≤ 5.","alt":"Open and closed circles on number lines"},
    {"id":"ineq-fig-2","title":"Compound inequality on a number line","description":"A segment between two endpoints illustrating a solution like −3 < x ≤ 4 with correct open/closed markers.","alt":"Compound inequality interval on number line"},
    {"id":"ineq-fig-3","title":"Reversing inequality sign","description":"A worked example showing both sides multiplied by a negative number and the inequality symbol flipped.","alt":"Effect of multiplying an inequality by a negative"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-ineq-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-ineq-02'], 1)
q03 = make_mcq_from(q['icse-10-math-q-ineq-03'], ["x ≤ −3", "x ≤ 3", "x ≥ −3", "x ≥ 3"], 2)
q03['prompt'] = "Solving −2x ≤ 6 gives:"
q03['explanation'] = "Dividing both sides by −2 reverses the inequality sign: x ≥ −3."
q04 = to_fill(q['icse-10-math-q-ineq-04'])
q05 = make_mcq_from(q['icse-10-math-q-ineq-05'], ["{x : x < 4}", "{x : x > 4}", "{x : x ≤ 4}", "{x : x ≥ 4}"], 1)
q05['prompt'] = "The solution of 2x + 3 > 11 in set notation is:"
q05['explanation'] = "2x + 3 > 11 ⇒ 2x > 8 ⇒ x > 4, so the solution set is {x : x > 4}."
q06 = make_mcq_from(q['icse-10-math-q-ineq-06'], ["x ≥ 3", "x ≤ 3", "x ≥ −3", "x ≤ −3"], 3)
q06['prompt'] = "The solution of 7 − 4x ≥ 19 is:"
q06['explanation'] = "7 − 4x ≥ 19 ⇒ −4x ≥ 12 ⇒ dividing by −4 reverses sign: x ≤ −3."
q07 = to_long(q['icse-10-math-q-ineq-07'])
q08 = to_analytical(q['icse-10-math-q-ineq-08'])
q09 = reorder_mcq(q['icse-10-math-q-ineq-09'], 2)
q10 = to_short(q['icse-10-math-q-ineq-10'])
q11 = to_short(q['icse-10-math-q-ineq-11'])
q12 = to_analytical(q['icse-10-math-q-ineq-12'])
q13 = to_long(q['icse-10-math-q-ineq-13'])
q14 = reorder_mcq(q['icse-10-math-q-ineq-14'], 3)
q15 = to_fill(q['icse-10-math-q-ineq-15'])
q16 = to_short(q['icse-10-math-q-ineq-16'])
q17 = to_analytical(q['icse-10-math-q-ineq-17'])
q18 = reorder_mcq(q['icse-10-math-q-ineq-18'], 0)
q19 = to_short(q['icse-10-math-q-ineq-19'])
q20 = to_analytical(q['icse-10-math-q-ineq-20'])
q21 = to_fill(q['icse-10-math-q-ineq-21'])
q22 = to_long(q['icse-10-math-q-ineq-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'linear-inequations.json')
save('linear-inequations.json', d)
print('linear-inequations ok')

# ---- matrices.json ----
d = load('matrices.json')
d['keyPoints'] = [
    "A matrix is a rectangular array of numbers arranged in rows and columns; its order is rows × columns (m × n).",
    "Two matrices are equal if they have the same order and all corresponding elements are equal.",
    "Matrices of the same order can be added or subtracted by adding/subtracting corresponding elements.",
    "Scalar multiplication multiplies every element of a matrix by the scalar.",
    "Matrix product AB is defined when columns of A equal rows of B; if A is m×n and B is n×p, AB is m×p.",
    "Element (i,j) of AB is the dot product of row i of A and column j of B.",
    "Matrix multiplication is not commutative in general (AB ≠ BA), even when both products are defined.",
    "Identity matrix I acts as multiplicative identity: AI = IA = A (for compatible orders).",
    "Zero matrix has all elements 0; A + O = A and AO = O (compatible). AB = O does not imply A = O or B = O.",
    "Transpose, determinants etc. are beyond basics here; focus on order, operations, and properties in syllabus."
]
d['examFocus'] = [
    "State the order of matrices clearly and check compatibility before addition or multiplication.",
    "Perform row-by-column multiplication systematically: write each element’s computation to avoid errors.",
    "Show that AB and BA can differ by computing both when asked (non-commutativity).",
    "Use equality of matrices to form equations from corresponding elements and solve for unknowns.",
    "Apply identity and zero matrix properties correctly (I leaves matrix unchanged; zero gives zero).",
    "For scalar multiplication, multiply every entry, not just selected ones.",
    "In equations like 2A + X = B, rearrange to X = B − 2A and compute stepwise.",
    "Keep rows/columns aligned neatly in working to prevent element misplacement."
]
d['vocabulary'] = [
    {"term":"Matrix","meaning":"A rectangular array of numbers arranged in rows and columns."},
    {"term":"Order (dimension)","meaning":"The size of a matrix given as number of rows × number of columns."},
    {"term":"Element (entry)","meaning":"An individual number in a matrix, identified by its row and column."},
    {"term":"Row matrix","meaning":"A matrix with only one row."},
    {"term":"Column matrix","meaning":"A matrix with only one column."},
    {"term":"Square matrix","meaning":"A matrix with equal numbers of rows and columns."},
    {"term":"Zero (null) matrix","meaning":"A matrix in which all elements are zero."},
    {"term":"Identity matrix","meaning":"A square matrix with 1s on the main diagonal and 0s elsewhere."},
    {"term":"Scalar multiplication","meaning":"Multiplication of every element of a matrix by a number (scalar)."},
    {"term":"Matrix multiplication","meaning":"An operation producing AB using row-by-column dot products when orders are compatible."},
    {"term":"Compatible matrices","meaning":"Matrices whose orders allow a given operation (same order for addition; inner dimensions equal for multiplication)."},
    {"term":"Equality of matrices","meaning":"Condition that matrices have same order and all corresponding elements equal."}
]
d['figures'] = [
    {"id":"mat-fig-1","title":"Order of a matrix","description":"A matrix labeled with m rows and n columns illustrating order m × n and element positions a_ij.","alt":"Matrix showing rows, columns and order"},
    {"id":"mat-fig-2","title":"Row-by-column multiplication","description":"Diagram showing row i of A and column j of B multiplied elementwise and summed to give entry (i,j) of AB.","alt":"Row by column product for matrix multiplication"},
    {"id":"mat-fig-3","title":"Identity and zero matrices","description":"Examples of 2×2 identity and zero matrices with their effect on another matrix under multiplication/addition.","alt":"Identity and zero matrix examples"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-mat-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-mat-02'], 1)
q03 = make_mcq_from(q['icse-10-math-q-mat-03'], ["2", "3", "4", "7"], 1)
q03['prompt'] = "If A = [[2,1],[3,4]] and B = [[1,5],[6,2]], the top-left entry of A + B is:"
q03['explanation'] = "Add corresponding elements: top-left is 2 + 1 = 3."
q04 = to_fill(q['icse-10-math-q-mat-04'])
q05 = make_mcq_from(q['icse-10-math-q-mat-05'], ["No, not defined", "Yes, order 2×2", "Yes, order 2×3", "Yes, order 3×2"], 2)
q05['prompt'] = "If A is 2×2 and C is 2×3, the product AC:"
q05['explanation'] = "Columns of A (2) equal rows of C (2), so AC exists and has order 2×3."
q06 = to_short(q['icse-10-math-q-mat-06'])
q07 = to_long(q['icse-10-math-q-mat-07'])
q08 = to_analytical(q['icse-10-math-q-mat-08'])
q09 = reorder_mcq(q['icse-10-math-q-mat-09'], 2)
q10 = to_fill(q['icse-10-math-q-mat-10'])
q11 = to_short(q['icse-10-math-q-mat-11'])
q12 = make_mcq_from(q['icse-10-math-q-mat-12'], ["2", "4", "10", "5"], 3)
q12['prompt'] = "If kA = [[10,5],[15,20]] where A = [[2,1],[3,4]], then k equals:"
q12['explanation'] = "Scalar k multiplies every element: k×2 = 10 gives k = 5 (and other entries confirm)."
q13 = reorder_mcq(q['icse-10-math-q-mat-13'], 3)
q14 = to_fill(q['icse-10-math-q-mat-14'])
q15 = to_short(q['icse-10-math-q-mat-15'])
q16 = to_analytical(q['icse-10-math-q-mat-16'])
q17 = reorder_mcq(q['icse-10-math-q-mat-17'], 0)
q18 = to_short(q['icse-10-math-q-mat-18'])
q19 = to_long(q['icse-10-math-q-mat-19'])
q20 = to_analytical(q['icse-10-math-q-mat-20'])
q21 = to_long(q['icse-10-math-q-mat-21'])
q21['prompt'] = "Show that adding a 2×2 zero matrix to A = [[2,1],[3,4]] leaves A unchanged, and explain why the zero matrix is the additive identity."
q21['explanation'] = "A + O = [[2+0,1+0],[3+0,4+0]] = [[2,1],[3,4]] = A. The zero matrix acts as additive identity because adding 0 to each corresponding element does not change any entry."
q22 = to_analytical(q['icse-10-math-q-mat-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'matrices.json')
save('matrices.json', d)
print('matrices ok')


# ---- linear-inequations.json ----
d = load('linear-inequations.json')
d['keyPoints'] = [
    "A linear inequation in one variable is an inequality of the form ax + b < c, ≤ c, > c or ≥ c.",
    "Solving rules are like equations, except: multiplying or dividing both sides by a negative number reverses the inequality sign.",
    "Adding or subtracting the same number on both sides does not change the sense of the inequality.",
    "The solution of an inequation is usually a range (interval) of values, written in set notation or shown on a number line.",
    "On a number line, use an open circle for strict inequalities (<, >) and a filled/closed circle for inclusive inequalities (≤, ≥).",
    "Compound inequations like a < bx + c ≤ d are solved by operating on all three parts together (where valid).",
    "Integer or natural number solutions are obtained by listing values from the solution range that satisfy the stated domain.",
    "Word problems require forming an inequation from conditions (at most, at least, more than, less than) and interpreting the solution.",
    "When coefficients are fractions, clear denominators carefully while preserving inequality sense.",
    "Always verify by testing a value inside and outside the solution set."
]
d['examFocus'] = [
    "Reverse the inequality sign whenever you multiply or divide by a negative number; state or show this step.",
    "Express answers in the form requested: set notation, interval description, number line, or integer list.",
    "For compound inequations, perform the same operation on all parts and simplify carefully.",
    "Mark endpoints correctly on number lines (open vs closed) and shade the correct direction.",
    "When asked for integer solutions, read the domain (integers, positive integers, natural numbers) carefully.",
    "Translate words accurately: ‘at most’ means ≤, ‘at least’ means ≥, ‘less than’ means <, ‘more than’ means >.",
    "Check boundary values to confirm inclusion/exclusion.",
    "Show algebraic steps clearly, especially sign changes and fraction handling."
]
d['vocabulary'] = [
    {"term":"Inequation (inequality)","meaning":"A mathematical statement comparing two expressions using <, >, ≤ or ≥."},
    {"term":"Solution set","meaning":"The set of all values that satisfy an inequation."},
    {"term":"Linear inequation","meaning":"An inequation in which the variable has degree 1."},
    {"term":"Compound inequation","meaning":"Two inequalities combined into one statement, e.g. a < x ≤ b."},
    {"term":"Strict inequality","meaning":"An inequality using < or > that excludes the endpoint."},
    {"term":"Inclusive inequality","meaning":"An inequality using ≤ or ≥ that includes the endpoint."},
    {"term":"Number line","meaning":"A line representing numbers in order, used to show solution ranges."},
    {"term":"Open circle","meaning":"A marker on a number line indicating an endpoint not included."},
    {"term":"Closed (filled) circle","meaning":"A marker indicating an endpoint included in the solution."},
    {"term":"Domain","meaning":"The set of permissible values (e.g. integers, real numbers) for the variable."},
    {"term":"Transposition","meaning":"Moving a term to the other side of an inequality by adding/subtracting."},
    {"term":"Reversal of sign","meaning":"Changing < to > (etc.) when multiplying/dividing by a negative number."}
]
d['figures'] = [
    {"id":"ineq-fig-1","title":"Number line representation","description":"Number lines showing open and closed circles with shaded regions for inequalities such as x > 2 and x ≤ 5.","alt":"Open and closed circles on number lines"},
    {"id":"ineq-fig-2","title":"Compound inequality on a number line","description":"A segment between two endpoints illustrating a solution like −3 < x ≤ 4 with correct open/closed markers.","alt":"Compound inequality interval on number line"},
    {"id":"ineq-fig-3","title":"Reversing inequality sign","description":"A worked example showing both sides multiplied by a negative number and the inequality symbol flipped.","alt":"Effect of multiplying an inequality by a negative"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-ineq-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-ineq-02'], 1)
q03 = make_mcq_from(q['icse-10-math-q-ineq-03'], ["x ≤ −3", "x ≤ 3", "x ≥ −3", "x ≥ 3"], 2)
q03['prompt'] = "Solving −2x ≤ 6 gives:"
q03['explanation'] = "Dividing both sides by −2 reverses the inequality sign: x ≥ −3."
q04 = to_fill(q['icse-10-math-q-ineq-04'])
q05 = make_mcq_from(q['icse-10-math-q-ineq-05'], ["{x : x < 4}", "{x : x > 4}", "{x : x ≤ 4}", "{x : x ≥ 4}"], 1)
q05['prompt'] = "The solution of 2x + 3 > 11 in set notation is:"
q05['explanation'] = "2x + 3 > 11 ⇒ 2x > 8 ⇒ x > 4, so the solution set is {x : x > 4}."
q06 = make_mcq_from(q['icse-10-math-q-ineq-06'], ["x ≥ 3", "x ≤ 3", "x ≥ −3", "x ≤ −3"], 3)
q06['prompt'] = "The solution of 7 − 4x ≥ 19 is:"
q06['explanation'] = "7 − 4x ≥ 19 ⇒ −4x ≥ 12 ⇒ dividing by −4 reverses sign: x ≤ −3."
q07 = to_long(q['icse-10-math-q-ineq-07'])
q08 = to_analytical(q['icse-10-math-q-ineq-08'])
q09 = reorder_mcq(q['icse-10-math-q-ineq-09'], 2)
q10 = to_short(q['icse-10-math-q-ineq-10'])
q11 = to_short(q['icse-10-math-q-ineq-11'])
q12 = to_analytical(q['icse-10-math-q-ineq-12'])
q13 = to_long(q['icse-10-math-q-ineq-13'])
q14 = reorder_mcq(q['icse-10-math-q-ineq-14'], 3)
q15 = to_fill(q['icse-10-math-q-ineq-15'])
q16 = to_short(q['icse-10-math-q-ineq-16'])
q17 = to_analytical(q['icse-10-math-q-ineq-17'])
q18 = reorder_mcq(q['icse-10-math-q-ineq-18'], 0)
q19 = to_short(q['icse-10-math-q-ineq-19'])
q20 = to_analytical(q['icse-10-math-q-ineq-20'])
q21 = to_fill(q['icse-10-math-q-ineq-21'])
q22 = to_long(q['icse-10-math-q-ineq-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'linear-inequations.json')
save('linear-inequations.json', d)
print('linear-inequations ok')

# ---- matrices.json ----
d = load('matrices.json')
d['keyPoints'] = [
    "A matrix is a rectangular array of numbers arranged in rows and columns; its order is rows × columns (m × n).",
    "Two matrices are equal if they have the same order and all corresponding elements are equal.",
    "Matrices of the same order can be added or subtracted by adding/subtracting corresponding elements.",
    "Scalar multiplication multiplies every element of a matrix by the scalar.",
    "Matrix product AB is defined when columns of A equal rows of B; if A is m×n and B is n×p, AB is m×p.",
    "Element (i,j) of AB is the dot product of row i of A and column j of B.",
    "Matrix multiplication is not commutative in general (AB ≠ BA), even when both products are defined.",
    "Identity matrix I acts as multiplicative identity: AI = IA = A (for compatible orders).",
    "Zero matrix has all elements 0; A + O = A and AO = O (compatible). AB = O does not imply A = O or B = O.",
    "Use correct order checks and element-wise operations to avoid common errors."
]
d['examFocus'] = [
    "State the order of matrices clearly and check compatibility before addition or multiplication.",
    "Perform row-by-column multiplication systematically: write each element’s computation to avoid errors.",
    "Show that AB and BA can differ by computing both when asked (non-commutativity).",
    "Use equality of matrices to form equations from corresponding elements and solve for unknowns.",
    "Apply identity and zero matrix properties correctly (I leaves matrix unchanged; zero gives zero).",
    "For scalar multiplication, multiply every entry, not just selected ones.",
    "In equations like 2A + X = B, rearrange to X = B − 2A and compute stepwise.",
    "Keep rows/columns aligned neatly in working to prevent element misplacement."
]
d['vocabulary'] = [
    {"term":"Matrix","meaning":"A rectangular array of numbers arranged in rows and columns."},
    {"term":"Order (dimension)","meaning":"The size of a matrix given as number of rows × number of columns."},
    {"term":"Element (entry)","meaning":"An individual number in a matrix, identified by its row and column."},
    {"term":"Row matrix","meaning":"A matrix with only one row."},
    {"term":"Column matrix","meaning":"A matrix with only one column."},
    {"term":"Square matrix","meaning":"A matrix with equal numbers of rows and columns."},
    {"term":"Zero (null) matrix","meaning":"A matrix in which all elements are zero."},
    {"term":"Identity matrix","meaning":"A square matrix with 1s on the main diagonal and 0s elsewhere."},
    {"term":"Scalar multiplication","meaning":"Multiplication of every element of a matrix by a number (scalar)."},
    {"term":"Matrix multiplication","meaning":"An operation producing AB using row-by-column dot products when orders are compatible."},
    {"term":"Compatible matrices","meaning":"Matrices whose orders allow a given operation (same order for addition; inner dimensions equal for multiplication)."},
    {"term":"Equality of matrices","meaning":"Condition that matrices have same order and all corresponding elements equal."}
]
d['figures'] = [
    {"id":"mat-fig-1","title":"Order of a matrix","description":"A matrix labeled with m rows and n columns illustrating order m × n and element positions a_ij.","alt":"Matrix showing rows, columns and order"},
    {"id":"mat-fig-2","title":"Row-by-column multiplication","description":"Diagram showing row i of A and column j of B multiplied elementwise and summed to give entry (i,j) of AB.","alt":"Row by column product for matrix multiplication"},
    {"id":"mat-fig-3","title":"Identity and zero matrices","description":"Examples of 2×2 identity and zero matrices with their effect on another matrix under multiplication/addition.","alt":"Identity and zero matrix examples"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-mat-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-mat-02'], 1)
q03 = make_mcq_from(q['icse-10-math-q-mat-03'], ["2", "3", "4", "7"], 1)
q03['prompt'] = "If A = [[2,1],[3,4]] and B = [[1,5],[6,2]], the top-left entry of A + B is:"
q03['explanation'] = "Add corresponding elements: top-left is 2 + 1 = 3."
q04 = to_fill(q['icse-10-math-q-mat-04'])
q05 = make_mcq_from(q['icse-10-math-q-mat-05'], ["No, not defined", "Yes, order 2×2", "Yes, order 2×3", "Yes, order 3×2"], 2)
q05['prompt'] = "If A is 2×2 and C is 2×3, the product AC:"
q05['explanation'] = "Columns of A (2) equal rows of C (2), so AC exists and has order 2×3."
q06 = to_short(q['icse-10-math-q-mat-06'])
q07 = to_long(q['icse-10-math-q-mat-07'])
q08 = to_analytical(q['icse-10-math-q-mat-08'])
q09 = reorder_mcq(q['icse-10-math-q-mat-09'], 2)
q10 = to_fill(q['icse-10-math-q-mat-10'])
q11 = to_short(q['icse-10-math-q-mat-11'])
q12 = make_mcq_from(q['icse-10-math-q-mat-12'], ["2", "4", "10", "5"], 3)
q12['prompt'] = "If kA = [[10,5],[15,20]] where A = [[2,1],[3,4]], then k equals:"
q12['explanation'] = "Scalar k multiplies every element: k×2 = 10 gives k = 5 (and other entries confirm)."
q13 = reorder_mcq(q['icse-10-math-q-mat-13'], 3)
q14 = to_fill(q['icse-10-math-q-mat-14'])
q15 = to_short(q['icse-10-math-q-mat-15'])
q16 = to_analytical(q['icse-10-math-q-mat-16'])
q17 = reorder_mcq(q['icse-10-math-q-mat-17'], 0)
q18 = to_short(q['icse-10-math-q-mat-18'])
q19 = to_long(q['icse-10-math-q-mat-19'])
q20 = to_analytical(q['icse-10-math-q-mat-20'])
q21 = to_long(q['icse-10-math-q-mat-21'])
q21['prompt'] = "Show that adding a 2×2 zero matrix to A = [[2,1],[3,4]] leaves A unchanged, and explain why the zero matrix is the additive identity."
q21['explanation'] = "A + O = [[2+0,1+0],[3+0,4+0]] = [[2,1],[3,4]] = A. The zero matrix acts as additive identity because adding 0 to each corresponding element does not change any entry."
q22 = to_analytical(q['icse-10-math-q-mat-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'matrices.json')
save('matrices.json', d)
print('matrices ok')


# ---- quadratic-equations.json ----
d = load('quadratic-equations.json')
d['keyPoints'] = [
    "A quadratic equation in one variable has the form ax² + bx + c = 0, where a ≠ 0.",
    "Roots/solutions are values of x satisfying the equation; methods include factorisation, completing the square, and quadratic formula.",
    "Quadratic formula: x = [−b ± √(b² − 4ac)] / (2a).",
    "Discriminant D = b² − 4ac determines nature of roots: D > 0 two distinct real roots, D = 0 two equal real roots, D < 0 no real roots.",
    "If roots are α and β, then α + β = −b/a and αβ = c/a (for ax² + bx + c = 0).",
    "A quadratic with given roots α, β can be written as x² − (α + β)x + αβ = 0 (up to a constant multiple).",
    "Factorisation works when the quadratic can be expressed as a product of linear factors with rational/real factors as appropriate.",
    "Word problems: form the equation from conditions, solve, and reject roots that do not fit the context (e.g. negative length).",
    "For equal roots, set D = 0 to find unknown parameters.",
    "Always simplify the equation and verify roots by substitution."
]
d['examFocus'] = [
    "Identify a, b, c correctly (including signs) before using the discriminant or quadratic formula.",
    "Compute D = b² − 4ac accurately; state nature of roots based on its sign/value.",
    "Show full substitution into the quadratic formula and simplify where required.",
    "When factorising, verify by expansion or by checking sum/product of numbers.",
    "Use sum and product of roots for quick checks or to form equations without solving explicitly.",
    "In application problems, define the variable, form a correct quadratic, solve, and select valid root(s).",
    "For parameter questions (find m, k, c), use conditions like equal roots (D=0) or given root substitution.",
    "Present final roots clearly and in required form."
]
d['vocabulary'] = [
    {"term":"Quadratic equation","meaning":"An equation of degree 2, typically ax² + bx + c = 0 with a ≠ 0."},
    {"term":"Root/solution","meaning":"A value of the variable that satisfies the equation."},
    {"term":"Discriminant","meaning":"The expression b² − 4ac that determines the nature of the roots."},
    {"term":"Real roots","meaning":"Solutions that are real numbers."},
    {"term":"Equal roots","meaning":"Two identical roots occurring when the discriminant is zero."},
    {"term":"Quadratic formula","meaning":"Formula giving roots as [−b ± √(b² − 4ac)]/(2a)."},
    {"term":"Factorisation","meaning":"Writing a quadratic as a product of linear factors."},
    {"term":"Coefficient","meaning":"Numerical factors a, b, c in ax² + bx + c."},
    {"term":"Sum of roots","meaning":"α + β = −b/a for ax² + bx + c = 0."},
    {"term":"Product of roots","meaning":"αβ = c/a for ax² + bx + c = 0."},
    {"term":"Standard form","meaning":"Writing the quadratic as ax² + bx + c = 0."},
    {"term":"Invalid root (context)","meaning":"A mathematically obtained root rejected because it does not fit problem conditions."}
]
d['figures'] = [
    {"id":"qe-fig-1","title":"Parabola and roots","description":"Graphs of parabolas showing two x-intercepts (D>0), one tangent point (D=0), and no x-intercept (D<0).","alt":"Quadratic graphs illustrating discriminant cases"},
    {"id":"qe-fig-2","title":"Quadratic formula components","description":"Annotated quadratic formula highlighting −b, discriminant √(b²−4ac), and denominator 2a.","alt":"Parts of the quadratic formula"},
    {"id":"qe-fig-3","title":"Factorisation to roots","description":"Diagram linking factors (x−p)(x−q)=0 to roots x=p and x=q.","alt":"Factors corresponding to quadratic roots"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-qe-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-qe-02'], 1)
q03 = make_mcq_from(q['icse-10-math-q-qe-03'], ["−5/2", "5/2", "−2/5", "3/2"], 0)
q03['prompt'] = "For the equation 2x² − 5x + 3 = 0, the value of b/a is:"
q03['explanation'] = "Here a = 2 and b = −5, so b/a = −5/2."
q04 = to_fill(q['icse-10-math-q-qe-04'])
q05 = make_mcq_from(q['icse-10-math-q-qe-05'], ["x = 2, 2", "x = −2, −2", "x = 2, −2", "x = 4, 1"], 1)
q05['prompt'] = "Solving x² + 4x + 4 = 0 gives:"
q05['explanation'] = "x² + 4x + 4 = (x + 2)² = 0, so the roots are equal: x = −2, −2."
q06 = make_mcq_from(q['icse-10-math-q-qe-06'], ["x = −1, −3/2", "x = 1, 2/3", "x = 3, 1/2", "x = 1, 3/2"], 3)
q06['prompt'] = "The roots of 2x² − 5x + 3 = 0 are:"
q06['explanation'] = "2x² − 5x + 3 = (2x − 3)(x − 1) = 0, so x = 1 or x = 3/2."
q07 = to_long(q['icse-10-math-q-qe-07'])
q08 = to_analytical(q['icse-10-math-q-qe-08'])
q09 = reorder_mcq(q['icse-10-math-q-qe-09'], 2)
q10 = to_short(q['icse-10-math-q-qe-10'])
q11 = make_mcq_from(q['icse-10-math-q-qe-11'], ["k = 6 only", "k = 12 only", "k = 12 or k = −12", "k = 6 or k = −6"], 2)
q11['prompt'] = "The values of k for which 4x² + kx + 9 = 0 has equal roots are:"
q11['explanation'] = "Equal roots ⇒ D = k² − 4(4)(9) = k² − 144 = 0, so k = 12 or k = −12."
q12 = to_analytical(q['icse-10-math-q-qe-12'])
q13 = to_long(q['icse-10-math-q-qe-13'])
q14 = to_analytical(q['icse-10-math-q-qe-14'])
q15 = to_short(q['icse-10-math-q-qe-15'])
q16 = reorder_mcq(q['icse-10-math-q-qe-16'], 3)
q17 = to_fill(q['icse-10-math-q-qe-17'])
q18 = to_short(q['icse-10-math-q-qe-18'])
q19 = to_long(q['icse-10-math-q-qe-19'])
q20 = to_analytical(q['icse-10-math-q-qe-20'])
q21 = to_fill(q['icse-10-math-q-qe-21'])
q22 = to_short(q['icse-10-math-q-qe-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'quadratic-equations.json')
save('quadratic-equations.json', d)
print('quadratic-equations ok')

# ---- ratio-and-proportion.json ----
d = load('ratio-and-proportion.json')
d['keyPoints'] = [
    "A ratio a:b compares two quantities of the same kind; it can be written as a fraction a/b (b ≠ 0).",
    "A proportion states equality of two ratios: a:b = c:d or a/b = c/d.",
    "In a proportion, product of extremes = product of means (ad = bc).",
    "Properties of proportion include invertendo, alternendo, componendo, dividendo, and componendo-dividendo.",
    "Componendo-dividendo: if a/b = c/d then (a+b)/(a−b) = (c+d)/(c−d) (where defined).",
    "Mean proportional between a and b is x such that a:x = x:b, so x² = ab.",
    "Direct variation: y ∝ x or y = kx (k constant); ratio y/x is constant.",
    "Inverse variation: y ∝ 1/x or y = k/x (k constant); product xy is constant.",
    "In combined variation, a quantity may vary directly as one variable and inversely as another.",
    "Unitary method and proportional reasoning solve many practical problems."
]
d['examFocus'] = [
    "Identify extremes and means correctly and apply ad = bc when needed.",
    "Use componendo-dividendo or other properties to simplify ratio expressions efficiently.",
    "For mean/third/fourth proportional, set up the correct proportion before solving.",
    "In variation problems, find the constant of proportionality first, then compute required values.",
    "State whether variation is direct or inverse from the relationship described.",
    "Keep quantities in consistent units and simplify ratios to lowest terms where appropriate.",
    "Show algebraic steps clearly when transforming proportions into equations.",
    "Check solutions by substituting back into the original ratio/proportion."
]
d['vocabulary'] = [
    {"term":"Ratio","meaning":"A comparison of two quantities by division, written a:b or a/b."},
    {"term":"Proportion","meaning":"An equality of two ratios."},
    {"term":"Extremes","meaning":"The first and fourth terms (a, d) in a:b = c:d."},
    {"term":"Means","meaning":"The second and third terms (b, c) in a:b = c:d."},
    {"term":"Mean proportional","meaning":"A number x such that a:x = x:b."},
    {"term":"Componendo","meaning":"If a/b=c/d then (a+b)/b=(c+d)/d."},
    {"term":"Dividendo","meaning":"If a/b=c/d then (a−b)/b=(c−d)/d."},
    {"term":"Componendo-dividendo","meaning":"If a/b=c/d then (a+b)/(a−b)=(c+d)/(c−d)."},
    {"term":"Direct variation","meaning":"A relationship where y = kx for constant k."},
    {"term":"Inverse variation","meaning":"A relationship where y = k/x for constant k."},
    {"term":"Constant of proportionality","meaning":"The constant k relating variables in a variation equation."},
    {"term":"Continued proportion","meaning":"A proportion where a:b = b:c."}
]
d['figures'] = [
    {"id":"ratio-fig-1","title":"Extremes and means in a proportion","description":"A proportion a:b = c:d annotated to highlight extremes (a,d) and means (b,c) with cross products ad and bc.","alt":"Proportion showing extremes and means"},
    {"id":"ratio-fig-2","title":"Direct variation graph","description":"A straight line through origin showing y = kx, indicating constant ratio y/x.","alt":"Graph of direct variation"},
    {"id":"ratio-fig-3","title":"Inverse variation graph","description":"A curve in first quadrant showing y = k/x, indicating constant product xy.","alt":"Graph of inverse variation"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-rat-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-rat-02'], 1)
q03 = make_mcq_from(q['icse-10-math-q-rat-03'], ["12", "18", "24", "32"], 2)
q03['prompt'] = "If 3:4 = 6:8, the product of the extremes is:"
q03['explanation'] = "Extremes are 3 and 8, so their product is 3 × 8 = 24 (equal to means 4 × 6 = 24)."
q04 = to_fill(q['icse-10-math-q-rat-04'])
q05 = to_short(q['icse-10-math-q-rat-05'])
q06 = make_mcq_from(q['icse-10-math-q-rat-06'], ["−7", "−1/7", "7", "1/7"], 0)
q06['prompt'] = "If a/b = 3/4, then (a + b)/(a − b) equals:"
q06['explanation'] = "By componendo-dividendo, (a+b)/(a−b) = (3+4)/(3−4) = 7/(−1) = −7."
q07 = to_long(q['icse-10-math-q-rat-07'])
q08 = to_analytical(q['icse-10-math-q-rat-08'])
q09 = reorder_mcq(q['icse-10-math-q-rat-09'], 2)
q10 = to_fill(q['icse-10-math-q-rat-10'])
q11 = make_mcq_from(q['icse-10-math-q-rat-11'], ["12 days", "13.5 days", "15 days", "24 days"], 1)
q11['prompt'] = "12 men can dig a trench in 18 days. At the same rate, 16 men will take:"
q11['explanation'] = "Men and days vary inversely: 12×18 = 16×d, so d = 216/16 = 13.5 days."
q12 = to_short(q['icse-10-math-q-rat-12'])
q13 = to_long(q['icse-10-math-q-rat-13'])
q14 = reorder_mcq(q['icse-10-math-q-rat-14'], 3)
q15 = to_analytical(q['icse-10-math-q-rat-15'])
q16 = to_fill(q['icse-10-math-q-rat-16'])
q17 = to_short(q['icse-10-math-q-rat-17'])
q18 = reorder_mcq(q['icse-10-math-q-rat-18'], 3)
q19 = to_short(q['icse-10-math-q-rat-19'])
q20 = to_analytical(q['icse-10-math-q-rat-20'])
q21 = to_analytical(q['icse-10-math-q-rat-21'])
q21['prompt'] = "Explain why the product xy is constant when y varies inversely as x. For y = 8 when x = 6, state the constant and find y when x = 12."
q21['answer'] = "If y varies inversely as x, y = k/x so xy = k (constant). Here k = 6×8 = 48, and when x = 12, y = 48/12 = 4."
q21['explanation'] = "Inverse variation means y = k/x for constant k; multiplying by x gives xy = k. Substituting values gives k=48 and y=4 when x=12."
q22 = to_long(q['icse-10-math-q-rat-22'])
q22['prompt'] = "If y varies directly as x and y = 20 when x = 5, find the constant of proportionality, the value of y when x = 10, and the value of x when y = 32."
q22['explanation'] = "y = kx. From y=20, x=5: k=4. When x=10, y=4×10=40. When y=32, x=32/4=8."

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'ratio-and-proportion.json')
save('ratio-and-proportion.json', d)
print('ratio-and-proportion ok')


# ---- shares-and-dividends.json ----
d = load('shares-and-dividends.json')
d['keyPoints'] = [
    "A share represents a unit of ownership in a company; nominal (face) value is printed on the share certificate.",
    "Market value (MV) is the price at which a share is bought/sold in the market; it may be at par, at premium, or at discount.",
    "Dividend is the profit distributed by the company, usually expressed as a percentage of nominal (face) value.",
    "Dividend per share = (rate of dividend/100) × face value.",
    "Number of shares bought = investment / market value per share.",
    "Annual income (dividend) = number of shares × dividend per share.",
    "Yield (return %) = (annual income / investment) × 100 = (dividend % × FV / MV).",
    "If bought at premium, yield < dividend rate; if at discount, yield > dividend rate; if at par, yield = dividend rate.",
    "Investment refers to money spent to buy shares (number of shares × MV).",
    "Dividend is always calculated on face value unless explicitly stated otherwise."
]
d['examFocus'] = [
    "Distinguish clearly between nominal/face value (for dividend) and market value (for investment/cost).",
    "Calculate number of shares as investment ÷ MV and annual income as shares × dividend per share.",
    "Use yield = (income/investment)×100 or (rate×FV/MV) as convenient and show working.",
    "For ‘find investment to get given income’, work backwards: income → shares → investment.",
    "Compare shares by yield (effective return) rather than dividend rate alone when MVs differ.",
    "State answers with correct units (₹, %, number of shares).",
    "Handle premium/discount language correctly (MV = FV ± premium/discount).",
    "Check reasonableness: higher MV for same dividend should give lower yield."
]
d['vocabulary'] = [
    {"term":"Share","meaning":"A unit of ownership in a company."},
    {"term":"Nominal/Face value (FV)","meaning":"The value printed on the share certificate, on which dividend is calculated."},
    {"term":"Market value (MV)","meaning":"The current price of a share in the market."},
    {"term":"At par","meaning":"When market value equals face value."},
    {"term":"At premium","meaning":"When market value is greater than face value."},
    {"term":"At discount","meaning":"When market value is less than face value."},
    {"term":"Dividend","meaning":"Profit distributed to shareholders, usually a percentage of face value."},
    {"term":"Rate of dividend","meaning":"The percentage of face value paid as dividend."},
    {"term":"Investment","meaning":"The total money used to purchase shares (shares × market value)."},
    {"term":"Annual income","meaning":"Total dividend received in a year."},
    {"term":"Yield","meaning":"The effective percentage return on investment (income/investment × 100)."},
    {"term":"Return","meaning":"The income or gain from an investment, often expressed as yield."}
]
d['figures'] = [
    {"id":"shr-fig-1","title":"Face value vs market value","description":"A share certificate showing face value and market tags indicating at par, premium and discount prices.","alt":"Comparison of face value and market value"},
    {"id":"shr-fig-2","title":"Dividend and yield relationship","description":"Diagram showing dividend calculated on face value and yield calculated on investment/market value.","alt":"Dividend on FV versus yield on MV"},
    {"id":"shr-fig-3","title":"Investment, shares and income","description":"Flow showing investment buying a number of shares at MV, each share earning dividend on FV to give annual income.","alt":"Flow from investment to annual income"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-shr-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-shr-02'], 1)
q03 = make_mcq_from(q['icse-10-math-q-shr-03'], ["₹6", "₹12", "₹15", "₹9"], 3)
q03['prompt'] = "A ₹60 share paying 15% dividend yields annual income per share of:"
q03['explanation'] = "Dividend is on face value: 15% of ₹60 = (15/100)×60 = ₹9 per share."
q04 = to_fill(q['icse-10-math-q-shr-04'])
q05 = to_short(q['icse-10-math-q-shr-05'])
q06 = make_mcq_from(q['icse-10-math-q-shr-06'], ["10%", "12%", "12.5%", "15%"], 2)
q06['prompt'] = "The yield on ₹100 shares bought at ₹120 paying 15% dividend is:"
q06['explanation'] = "Income per share = 15% of 100 = ₹15. Yield = (15/120)×100 = 12.5%."
q07 = to_long(q['icse-10-math-q-shr-07'])
q08 = to_analytical(q['icse-10-math-q-shr-08'])
q09 = reorder_mcq(q['icse-10-math-q-shr-09'], 2)
q10 = to_fill(q['icse-10-math-q-shr-10'])
q11 = to_short(q['icse-10-math-q-shr-11'])
q12 = make_mcq_from(q['icse-10-math-q-shr-12'], ["₹12000", "₹15000", "₹18000", "₹20000"], 1)
q12['prompt'] = "Investment needed in ₹50 shares quoted at ₹60 paying 12% dividend to obtain annual income ₹1500 is:"
q12['explanation'] = "Income per share = 12% of 50 = ₹6. Shares needed = 1500/6 = 250. Investment = 250 × 60 = ₹15000."
q13 = to_long(q['icse-10-math-q-shr-13'])
q14 = reorder_mcq(q['icse-10-math-q-shr-14'], 3)
q15 = to_analytical(q['icse-10-math-q-shr-15'])
q16 = to_short(q['icse-10-math-q-shr-16'])
q17 = to_long(q['icse-10-math-q-shr-17'])
q18 = reorder_mcq(q['icse-10-math-q-shr-18'], 0)
q19 = to_short(q['icse-10-math-q-shr-19'])
q20 = to_analytical(q['icse-10-math-q-shr-20'])
q21 = to_fill(q['icse-10-math-q-shr-21'])
q22 = to_analytical(q['icse-10-math-q-shr-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'shares-and-dividends.json')
save('shares-and-dividends.json', d)
print('shares-and-dividends ok')

# ---- similarity.json ----
d = load('similarity.json')
d['keyPoints'] = [
    "Two triangles are similar if corresponding angles are equal and corresponding sides are proportional.",
    "Similarity criteria: AA (or AAA), SAS (proportional sides including equal angle), SSS (all corresponding sides proportional).",
    "Basic Proportionality Theorem (Thales): a line parallel to one side of a triangle divides the other two sides proportionally.",
    "Converse of BPT: if a line divides two sides of a triangle proportionally, it is parallel to the third side.",
    "Corresponding sides of similar triangles are in the same ratio (scale factor); corresponding perimeters are in the same ratio.",
    "Ratio of areas of similar triangles equals the square of the ratio of corresponding sides.",
    "In maps and models, scale factor relates drawing/model length to actual length; areas scale by the square of linear scale.",
    "If parallel lines cut intercepts on one transversal, they cut proportional intercepts on any other transversal.",
    "Congruent triangles are similar with scale factor 1.",
    "Identify corresponding vertices/order correctly when writing similarity statements and ratios."
]
d['examFocus'] = [
    "State the similarity criterion used (AA, SAS, SSS) and match corresponding vertices in order.",
    "Apply BPT/converse with correct segment ratios and clearly identify parallel lines.",
    "Use area ratio = (side ratio)² and take square roots carefully when moving from area to side ratio.",
    "In scale/map problems, convert units consistently and apply linear vs area scale factors appropriately.",
    "Write proportionality relations with corresponding sides in the same order.",
    "For proofs, give logical steps: equal angles/parallel lines → proportional sides or similarity → required result.",
    "Check whether lengths/areas found are reasonable for the given scale factor.",
    "Distinguish between equal ratios (similarity) and equal lengths (congruence)."
]
d['vocabulary'] = [
    {"term":"Similar figures","meaning":"Figures with the same shape but possibly different sizes; corresponding angles equal and sides proportional."},
    {"term":"Corresponding sides/angles","meaning":"Matching sides or angles in similar figures in the same relative position."},
    {"term":"Scale factor","meaning":"The ratio of corresponding lengths in similar figures."},
    {"term":"Basic Proportionality Theorem (BPT)","meaning":"A line parallel to one side of a triangle divides the other two sides proportionally."},
    {"term":"Converse of BPT","meaning":"If a line divides two sides proportionally, it is parallel to the third side."},
    {"term":"AA similarity","meaning":"If two angles of one triangle equal two angles of another, the triangles are similar."},
    {"term":"SAS similarity","meaning":"Similarity when two sides are proportional and included angles are equal."},
    {"term":"SSS similarity","meaning":"Similarity when all three pairs of corresponding sides are proportional."},
    {"term":"Proportional","meaning":"Having equal ratios."},
    {"term":"Congruent","meaning":"Identical in shape and size (scale factor 1)."},
    {"term":"Intercept","meaning":"A segment cut off on a transversal by parallel lines."},
    {"term":"Map scale","meaning":"Ratio of a distance on a map/model to the corresponding actual distance."}
]
d['figures'] = [
    {"id":"sim-fig-1","title":"Similar triangles and correspondence","description":"Two triangles of different sizes with equal corresponding angles marked and corresponding sides labeled to show proportionality.","alt":"Two similar triangles with corresponding parts"},
    {"id":"sim-fig-2","title":"Basic Proportionality Theorem","description":"Triangle ABC with line DE parallel to BC cutting AB and AC, showing proportional segments AD/DB = AE/EC.","alt":"Triangle with a line parallel to base illustrating BPT"},
    {"id":"sim-fig-3","title":"Area ratio and scale factor","description":"Two similar figures with side ratio k:1 and area ratio k²:1 illustrated by subdivided areas.","alt":"Side ratio squared giving area ratio"}
]

q = {x['id']: x for x in d['questions']}
q01 = reorder_mcq(q['icse-10-math-q-sim-01'], 0)
q02 = reorder_mcq(q['icse-10-math-q-sim-02'], 1)
q03 = make_mcq_from(q['icse-10-math-q-sim-03'], ["4", "5", "6", "8"], 2)
q03['prompt'] = "In △ABC, DE ∥ BC with D on AB and E on AC. If AD=2, DB=3 and AE=4, then EC is:"
q03['explanation'] = "By BPT, AD/DB = AE/EC ⇒ 2/3 = 4/EC ⇒ EC = 6."
q04 = to_long(q['icse-10-math-q-sim-04'])
q05 = reorder_mcq(q['icse-10-math-q-sim-05'], 2)
q06 = to_fill(q['icse-10-math-q-sim-06'])
q07 = to_short(q['icse-10-math-q-sim-07'])
q08 = to_long(q['icse-10-math-q-sim-08'])
q09 = to_short(q['icse-10-math-q-sim-09'])
q10 = make_mcq_from(q['icse-10-math-q-sim-10'], ["3 km", "30 km", "300 km", "3000 km"], 0)
q10['prompt'] = "On a map of scale 1:50000, two towns are 6 cm apart. The actual distance is:"
q10['explanation'] = "Actual distance = 6 × 50000 cm = 300000 cm = 3000 m = 3 km."
q11 = to_fill(q['icse-10-math-q-sim-11'])
q12 = to_long(q['icse-10-math-q-sim-12'])
q13 = to_analytical(q['icse-10-math-q-sim-13'])
q14 = reorder_mcq(q['icse-10-math-q-sim-14'], 3)
q15 = to_short(q['icse-10-math-q-sim-15'])
q16 = reorder_mcq(q['icse-10-math-q-sim-16'], 1)
q17 = make_mcq_from(q['icse-10-math-q-sim-17'], ["3 m", "300 m", "3000 m", "30 m"], 3)
q17['prompt'] = "A model built to scale 1:50 measures 60 cm in length. The actual length is:"
q17['explanation'] = "Actual length = 60 × 50 = 3000 cm = 30 m."
q18 = to_analytical(q['icse-10-math-q-sim-18'])
q19 = to_analytical(q['icse-10-math-q-sim-19'])
q20 = to_fill(q['icse-10-math-q-sim-20'])
q21 = to_short(q['icse-10-math-q-sim-21'])
q22 = to_analytical(q['icse-10-math-q-sim-22'])

d['questions'] = [q01,q02,q03,q04,q05,q06,q07,q08,q09,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20,q21,q22]
validate(d,'similarity.json')
save('similarity.json', d)
print('similarity ok')

print('ALL 11 REMEDIATED')
