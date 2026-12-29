#!/usr/bin/env node
// Adds learning outcomes and described figures to the ICSE IX Mathematics chapters.
// Text insertion keeps the existing formatting, so the diff stays small.
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'src/app/data/boardprep/content/icse/class-9/mathematics/chapters');

const content = {
  'rational-and-irrational-numbers': {
    outcomes: [
      'Decide whether a number is rational or irrational from its decimal expansion, and from a fraction in lowest terms.',
      'State and use the theorem that a rational combined with an irrational by addition, subtraction, multiplication or non-zero division gives an irrational.',
      'Prove by contradiction that root 2, root 3 and root 5 are irrational.',
      'Simplify surds with the product and quotient rules, and write a surd in its simplest form.',
      'Rationalise a denominator of the form root a plus root b and leave the answer in exact form.',
    ],
    figures: [
      {
        caption: 'Figure: The real numbers split into rational and irrational',
        description: 'A large oval labelled "real numbers" is divided into two regions. The left region is labelled "rational: p/q", with three example tags, 0.25, 0.333... and 7, showing a terminating and a recurring decimal and an integer. The right region is labelled "irrational: non-terminating and non-recurring", with example tags root 2 and pi. A note marks every point of the real line as belonging to exactly one of the two regions.',
        labels: ['real numbers oval', 'rational region', 'irrational region', 'terminating decimal example', 'recurring decimal example', 'surd example', 'real number line'],
      },
      {
        caption: 'Figure: Locating root 2 on the number line',
        description: 'A number line is drawn from 0 to 2. Above the interval from 0 to 1 a square of side 1 is built, and its diagonal is drawn. An arc of radius equal to that diagonal, centred at 0, cuts the number line at a point between 1 and 2. The point is labelled root 2 and its approximate value 1.414 is written below the line.',
        labels: ['number line 0 to 2', 'unit square', 'diagonal of the square', 'arc of radius root 2', 'point root 2', 'approximate value 1.414'],
      },
    ],
  },
  'compound-interest': {
    outcomes: [
      'Explain the difference between simple interest and compound interest over more than one year.',
      'Use A = P(1 + r/100)^n to find the amount and the compound interest.',
      'Convert a nominal yearly rate for half-yearly, quarterly and monthly compounding by dividing the rate and multiplying the periods.',
      'Find the difference between compound interest and simple interest for the same principal, rate and time.',
      'Apply depreciation and growth formulae to the value of an asset and to a population.',
    ],
    figures: [
      {
        caption: 'Figure: Growth of the same principal under simple and compound interest',
        description: 'Two curves start at the same point on a graph whose horizontal axis is the number of years and whose vertical axis is the amount. The straight line is simple interest, rising by the same amount each year. The curve above it is compound interest, rising faster each year because interest is added to the principal. The gap between the line and the curve widens with time, and the gap after two years is labelled P(r/100) squared.',
        labels: ['horizontal axis: years', 'vertical axis: amount', 'straight line for simple interest', 'curve for compound interest', 'common starting principal', 'widening gap', 'gap after two years'],
      },
    ],
  },
  expansions: {
    outcomes: [
      'Expand (a plus or minus b) squared and cubed without making the sign errors that the identities prevent.',
      'Expand (x + a)(x + b) and its signed variants, and state the sum and product rule for the constants.',
      'Expand the square of a three-term expression and identify the three cross terms.',
      'Evaluate an expression such as x squared plus 1 over x squared from a given value of x plus 1 over x, without solving for x.',
      'Check an expansion by substituting one simple value for the variables.',
    ],
    figures: [
      {
        caption: 'Figure: Area model for (a + b) squared',
        description: 'A large square of side a + b is divided by one vertical and one horizontal line into four regions. The top-left square has area a squared, the two rectangles along the diagonal each have area ab, and the bottom-right square has area b squared. The areas are added to give a squared + 2ab + b squared, and the two equal rectangles are shaded to show where the coefficient 2 comes from.',
        labels: ['outer square of side a + b', 'square a squared', 'two rectangles each ab', 'square b squared', 'division lines at a and b', 'total a squared + 2ab + b squared'],
      },
    ],
  },
  factorisation: {
    outcomes: [
      'Take out the highest common factor of every term before trying any other method.',
      'Factorise a difference of two squares, including expressions that need the identity applied twice.',
      'Factorise a sum or difference of two cubes using the standard factors.',
      'Split the middle term of a quadratic trinomial and factorise it into two linear factors.',
      'Factorise by grouping, and simplify a quotient by cancelling a common factor rather than a common term.',
    ],
    figures: [
      {
        caption: 'Figure: Splitting the middle term of x squared + 7x + 12',
        description: 'The trinomial is written at the top. Below it, the middle term 7x is split into 3x + 4x, and the four terms are grouped into two pairs. Each pair is factorised, giving x(x + 3) + 4(x + 3), and the common bracket (x + 3) is then taken out to produce (x + 3)(x + 4). Arrows connect the two numbers 3 and 4 to their sum 7 and their product 12.',
        labels: ['original trinomial', 'split middle term', 'two groups of two terms', 'common bracket x + 3', 'final factors', 'arrows to sum 7 and product 12'],
      },
    ],
  },
  'simultaneous-linear-equations': {
    outcomes: [
      'Decide from the coefficients whether a pair of linear equations has one solution, no solution or infinitely many.',
      'Solve a pair of equations by elimination, choosing the unknown that is cheaper to remove.',
      'Solve a pair by substitution when one unknown is already isolated.',
      'Form two equations from a word problem, name the unknowns clearly and check the answer in both conditions.',
      'Use the cross-multiplication form for a pair of equations with general coefficients.',
    ],
    figures: [
      {
        caption: 'Figure: The three possible pictures for two linear equations',
        description: 'Three small graphs stand side by side. In the first, two lines cross at one point, which is marked and labelled as the unique solution. In the second, two parallel lines never meet, and the label says there is no solution. In the third, one line is drawn on top of the other, and the label says every point of the line is a solution.',
        labels: ['crossing lines', 'unique solution point', 'parallel lines', 'no solution', 'coincident lines', 'infinitely many solutions'],
      },
    ],
  },
  indices: {
    outcomes: [
      'Read an expression such as 4 to the power 3 and name the base and the index.',
      'Apply the five laws of indices to multiply, divide and raise powers to powers.',
      'Evaluate expressions with zero and negative indices, including fractional bases.',
      'Convert between radical and index notation, and evaluate fractional indices such as 16 to the power 3/4.',
      'Simplify a mixed expression that needs several laws in one line, stating each law used.',
    ],
    figures: [
      {
        caption: 'Figure: The laws of indices on one page',
        description: 'A table has three columns: the law written in symbols, a numerical example in base 2, and a one-line reason. The rows show a to the m times a to the n, a to the m divided by a to the n, a power raised to a power, a product raised to a power, and a negative index. Each numerical example works out to a power of 2 so the pattern is easy to compare across rows.',
        labels: ['law in symbols', 'numerical example in base 2', 'reason in words', 'negative index row', 'power of a power row'],
      },
    ],
  },
  logarithms: {
    outcomes: [
      'Convert between logarithmic and exponential form and read a logarithm from its definition.',
      'Apply the three laws of logarithms to expand and to combine logarithmic expressions.',
      'Write a number in standard form and split a common logarithm into characteristic and mantissa.',
      'Use a log table to find a logarithm and an antilogarithm to recover the number.',
      'Solve a simple exponential equation by taking logarithms of both sides.',
    ],
    figures: [
      {
        caption: 'Figure: Exponential and logarithmic form as one statement',
        description: 'A boxed equation shows log base a of b equals c on the left and a to the power c equals b on the right, joined by a double arrow. Three curved arrows point from the base a, the number b and the index c in the left box to the matching positions in the right box. A note says that the base never equals 1 and that b must be positive.',
        labels: ['logarithmic form box', 'exponential form box', 'arrow from base', 'arrow from number', 'arrow from index', 'condition on the base', 'condition on the number'],
      },
      {
        caption: 'Figure: Characteristic and mantissa on a log table page',
        description: 'A log table page is drawn with a column of numbers from 1.0 to 9.9 and columns for the next digit. One entry is circled and labelled mantissa, with the value 0.3979. Beside it, a worked example writes log 250 as 2 + 0.3979, labelling the 2 as the characteristic because 250 has three digits before the decimal point.',
        labels: ['log table page', 'row for 2.5', 'circled mantissa 0.3979', 'worked example for 250', 'characteristic 2', 'sum 2.3979'],
      },
    ],
  },
  triangles: {
    outcomes: [
      'State and apply the four congruence criteria SSS, SAS, ASA and RHS, and explain why SSA is not one.',
      'Prove two triangles congruent and use corresponding parts to prove further equalities.',
      'Use the triangle inequality and the side-angle ordering to compare sides and angles.',
      'Prove and apply the mid-point theorem and its converse.',
      'Use Pythagoras theorem and its converse to find a side or to prove that an angle is a right angle.',
      'Recognise the standard Pythagorean triples and generate further triples from them.',
    ],
    figures: [
      {
        caption: 'Figure: Congruent triangles with the matched parts marked',
        description: 'Two triangles are drawn one below the other with matching vertices named in the same order. One pair of sides carries a single tick, another pair a double tick, and the angle between the ticked sides is marked with the same arc in both triangles. A caption names the criterion as SAS and states that all other corresponding parts are then equal.',
        labels: ['first triangle', 'second triangle', 'single-tick side pair', 'double-tick side pair', 'equal included angle', 'criterion SAS'],
      },
      {
        caption: 'Figure: Mid-point theorem inside a triangle',
        description: 'Triangle ABC is drawn with the mid-point D of AB and the mid-point E of AC joined. The segment DE is parallel to BC and its length is marked as half of BC. A second copy of the small triangle ADE is shown rotated to fit alongside, which makes the halving of the length visible.',
        labels: ['triangle ABC', 'mid-point D of AB', 'mid-point E of AC', 'segment DE', 'parallel marks on DE and BC', 'length relation DE = BC/2'],
      },
    ],
  },
  'rectilinear-figures': {
    outcomes: [
      'State and use the properties of a parallelogram, including the diagonals bisecting each other.',
      'Distinguish a rhombus, a rectangle and a square by their diagonals and angles.',
      'Find the area of a rhombus from its diagonals and of a parallelogram from base and height.',
      'Use the theorem that triangles on the same base and between the same parallels have equal areas.',
      'Find the interior angle sum of a polygon and the interior angle of a regular polygon.',
    ],
    figures: [
      {
        caption: 'Figure: Parallelogram with both diagonals and the height',
        description: 'Parallelogram ABCD is drawn with the diagonal AC and the diagonal BD crossing at O. The equal halves AO = OC and BO = OD are marked with matching ticks. A perpendicular from D to the base AB is drawn as a dashed line and labelled h, while the sloping side AD is labelled separately, so the height is clearly not the side.',
        labels: ['parallelogram ABCD', 'diagonal AC', 'diagonal BD', 'intersection O', 'equal half-diagonals', 'perpendicular height h', 'base AB'],
      },
    ],
  },
  circle: {
    outcomes: [
      'Identify a chord, an arc, a diameter and a tangent, and use the perpendicular from the centre to bisect a chord.',
      'Apply the theorem that the angle at the centre is twice the angle at the circumference on the same arc.',
      'Use the facts that an angle in a semicircle is a right angle and that angles in the same segment are equal.',
      'Apply the cyclic quadrilateral theorems, including the exterior angle result.',
      'Use the tangent-radius perpendicularity and the equality of the two tangents from an external point.',
    ],
    figures: [
      {
        caption: 'Figure: Chord, perpendicular from the centre and the right triangle',
        description: 'A circle has centre O and chord AB. The perpendicular from O meets AB at M, and the equal halves AM and MB are marked with matching ticks. The radius OA is drawn, forming the right triangle OMA with the right angle at M, and the three lengths OM, AM and OA are labelled so that Pythagoras can be applied.',
        labels: ['circle with centre O', 'chord AB', 'perpendicular OM', 'equal halves AM and MB', 'radius OA', 'right triangle OMA'],
      },
      {
        caption: 'Figure: Cyclic quadrilateral and its exterior angle',
        description: 'Four points A, B, C and D lie in order on a circle and are joined to form a quadrilateral. The angle at A and the opposite angle at C are marked and labelled as adding to 180 degrees. The side AB is extended beyond B to a point E, and the exterior angle CBE is marked equal to the interior opposite angle at D.',
        labels: ['cyclic quadrilateral ABCD', 'opposite angles A and C', 'sum 180 degrees', 'side AB extended to E', 'exterior angle CBE', 'interior opposite angle D'],
      },
    ],
  },
  statistics: {
    outcomes: [
      'Find the mean, median and mode of raw data and of a frequency distribution.',
      'Decide which average best describes a data set that contains an extreme value.',
      'Form class marks and convert inclusive classes into exclusive classes.',
      'Read a histogram and a cumulative frequency ogive, and estimate the median from the ogive.',
      'Explain why the mean of grouped data is an estimate.',
    ],
    figures: [
      {
        caption: 'Figure: Histogram and less-than ogive for the same classes',
        description: 'Two graphs share the same class boundaries. On the left, rectangles stand on each class with heights equal to the frequencies, drawn with no gaps between them. On the right, cumulative frequencies are plotted against the upper boundary of each class and joined by a smooth rising curve. A horizontal line from the middle cumulative frequency meets the curve and drops to the median on the horizontal axis.',
        labels: ['class boundaries', 'histogram rectangles', 'frequency axis', 'ogive curve', 'upper class boundaries', 'median from the ogive'],
      },
    ],
  },
  mensuration: {
    outcomes: [
      'Find the perimeter and area of rectangles, squares, triangles and circles.',
      'Use Heron formula to find the area of a triangle from its three sides.',
      'Find the length of an arc and the area of a sector and a segment.',
      'Find the volume and total surface area of a cube and a cuboid.',
      'Keep units consistent, using square units for area and cubic units for volume.',
    ],
    figures: [
      {
        caption: 'Figure: Sector and segment of a circle',
        description: 'A circle of radius r has two radii drawn with an angle theta between them. The region between the radii is shaded and labelled sector. The chord joining the ends of the arc cuts the sector into a curved piece, labelled segment, and a triangle formed by the two radii and the chord. The arc length and the radius are marked so that the sector formulas can be read from the diagram.',
        labels: ['circle of radius r', 'two radii', 'angle theta at the centre', 'shaded sector', 'chord', 'segment', 'triangle between the radii'],
      },
      {
        caption: 'Figure: Net of a cuboid',
        description: 'A cuboid of length l, breadth b and height h is opened into a flat net of six rectangles. The front and back faces are l by h, the top and bottom are l by b, and the two ends are b by h. Corresponding faces carry the same shading, and the total area of the six rectangles is written as 2(lb + bh + lh).',
        labels: ['cuboid dimensions l, b, h', 'two l by h faces', 'two l by b faces', 'two b by h faces', 'matching shading', 'total 2(lb + bh + lh)'],
      },
    ],
  },
  trigonometry: {
    outcomes: [
      'Write the three trigonometric ratios for an acute angle in a right triangle and use them to find a side or an angle.',
      'State the values of the ratios at 0, 30, 45, 60 and 90 degrees from memory.',
      'Use the reciprocal ratios sec, cosec and cot, and the complementary angle relations.',
      'Prove simple identities from sin squared plus cos squared equals 1.',
      'Solve a two-dimensional height-and-distance problem, choosing the ratio that connects the known and the required sides.',
    ],
    figures: [
      {
        caption: 'Figure: Right triangle with the three ratios labelled',
        description: 'A right triangle is drawn with the right angle marked at C, the angle theta at A, the side opposite theta labelled, the side adjacent to theta labelled and the hypotenuse labelled. Beside the triangle the three ratios are written: sine is opposite over hypotenuse, cosine is adjacent over hypotenuse and tangent is opposite over adjacent.',
        labels: ['right angle at C', 'angle theta at A', 'opposite side', 'adjacent side', 'hypotenuse', 'three ratios'],
      },
      {
        caption: 'Figure: Standard angles in the first quadrant',
        description: 'A quarter circle is drawn with radii at 0, 30, 45, 60 and 90 degrees. Each radius ends at a point whose coordinates are written as the cosine and sine of that angle. The points for 30 and 60 degrees are shown as mirror images across the line at 45 degrees, which makes the swap of sine and cosine between complementary angles visible.',
        labels: ['quarter circle', 'radius at 30 degrees', 'radius at 45 degrees', 'radius at 60 degrees', 'coordinates as cosine and sine', 'mirror line at 45 degrees'],
      },
    ],
  },
  'coordinate-geometry': {
    outcomes: [
      'Plot a point in the correct quadrant and state the signs of its coordinates.',
      'Find the distance between two points with the distance formula and recognise it as Pythagoras.',
      'Find the mid-point of a segment and use it to check collinearity.',
      'Find the area of a triangle from the coordinates of its vertices.',
      'Solve a pair of linear equations graphically and read the solution from the crossing point.',
    ],
    figures: [
      {
        caption: 'Figure: The four quadrants and the sign of each coordinate',
        description: 'A pair of axes divides the plane into four regions. Each region is labelled with its quadrant number and with the signs of x and y there, so the first quadrant shows plus plus, the second minus plus, the third minus minus and the fourth plus minus. A sample point is plotted in each quadrant with a dashed path to both axes.',
        labels: ['x-axis', 'y-axis', 'quadrant I signs', 'quadrant II signs', 'quadrant III signs', 'quadrant IV signs', 'sample point in each quadrant'],
      },
      {
        caption: 'Figure: Distance formula as a right triangle',
        description: 'Two points are plotted and joined by a segment. A horizontal line is drawn from the left point and a vertical line from the right point, meeting to form a right triangle. The horizontal leg is labelled x2 minus x1, the vertical leg y2 minus y1, and the hypotenuse is the distance between the points, so Pythagoras gives the distance formula.',
        labels: ['two plotted points', 'segment between them', 'horizontal leg x2 - x1', 'vertical leg y2 - y1', 'right angle', 'hypotenuse as the distance'],
      },
    ],
  },
};

for (const [slug, data] of Object.entries(content)) {
  const file = path.join(DIR, `${slug}.json`);
  let text = fs.readFileSync(file, 'utf8');
  if (text.includes('"learningOutcomes"')) { console.log(`skip ${slug} (already has outcomes)`); continue; }
  const marker = '\n  "questions": [';
  const at = text.indexOf(marker);
  if (at < 0) { console.log(`MISSING questions marker in ${slug}`); continue; }
  const block =
    '\n  "learningOutcomes": [\n' +
    data.outcomes.map((o) => `    ${JSON.stringify(o)}`).join(',\n') + '\n  ],\n' +
    '  "figures": [\n' +
    data.figures.map((f) =>
      '    {\n' +
      `      "caption": ${JSON.stringify(f.caption)},\n` +
      `      "description": ${JSON.stringify(f.description)},\n` +
      `      "labels": ${JSON.stringify(f.labels)}\n` +
      '    }').join(',\n') + '\n  ],';
  text = text.slice(0, at) + block + text.slice(at);
  JSON.parse(text);
  fs.writeFileSync(file, text);
  console.log(`updated ${slug}: ${data.outcomes.length} outcomes, ${data.figures.length} figures`);
}
