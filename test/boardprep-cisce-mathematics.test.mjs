// Regression checks for the CISCE Mathematics bank after the December 2026 QA.
//
// Two things must not come back: the Linear Programming answer that listed an
// infeasible corner, and the ISC XI syllabus gaps for Conic Sections and
// Three-Dimensional Geometry. The tests read the real chapter files.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { validateChapterRecord } from "../src/lib/boardprepContentSchema.mjs";

const ROOT = path.join(process.cwd(), "src/app/data/boardprep/content");
const readJson = (relative) => JSON.parse(fs.readFileSync(path.join(ROOT, relative), "utf8"));
const isc11 = readJson("isc/class-11/mathematics/subject.json");
const isc11Chapters = isc11.sections.flatMap((section) => section.groups.flatMap((group) => group.chapters));

function toNumber(token) {
  const text = token.trim();
  const fraction = text.match(/^(-?\d+)\s*\/\s*(\d+)$/);
  return fraction ? Number(fraction[1]) / Number(fraction[2]) : Number(text);
}

function cornersIn(text) {
  const points = [];
  for (const match of text.matchAll(/\(([^()]+)\)/g)) {
    const parts = match[1].split(",");
    if (parts.length !== 2) continue;
    const x = toNumber(parts[0]);
    const y = toNumber(parts[1]);
    if (Number.isFinite(x) && Number.isFinite(y)) points.push([x, y]);
  }
  return points;
}

test("lp-18 lists only corners that satisfy all three constraints", () => {
  const chapter = readJson("isc/class-12/mathematics/chapters/linear-programming.json");
  const question = chapter.questions.find((item) => item.id === "isc-12-maths-q-lp-18");
  assert.ok(question, "the lp-18 question must still exist");
  const corners = cornersIn(question.answer);
  assert.ok(corners.length >= 3, "the answer must list the feasible corners");
  assert.ok(
    !corners.some(([x, y]) => Math.abs(x - 16 / 3) < 1e-9 && Math.abs(y - 4 / 3) < 1e-9),
    "the infeasible corner (16/3, 4/3) must not return",
  );
  for (const [x, y] of corners) {
    assert.ok(x + 2 * y <= 10 + 1e-9, `corner (${x}, ${y}) breaks x + 2y <= 10`);
    assert.ok(2 * x + y <= 12 + 1e-9, `corner (${x}, ${y}) breaks 2x + y <= 12`);
    assert.ok(x - y <= 2 + 1e-9, `corner (${x}, ${y}) breaks x - y <= 2`);
    assert.ok(x >= 0 && y >= 0, `corner (${x}, ${y}) is outside the first quadrant`);
  }

  const best = Math.max(...corners.map(([x, y]) => x + y));
  assert.ok(Math.abs(best - 22 / 3) < 1e-9, "the maximum of x + y over the feasible corners is 22/3");
  assert.match(question.answer, /14\/3, 8\/3/);
});

test("every listed ISC XI topic resolves to a published, internally reviewed chapter with fourteen questions", () => {
  const listed = isc11Chapters.filter((chapter) => chapter.syllabusStatus === "listed");
  const titles = listed.map((chapter) => chapter.title);
  for (const required of ["Conic Sections", "Introduction to Three-Dimensional Geometry"]) {
    assert.ok(titles.includes(required), `${required} must be registered as listed`);
  }
  assert.ok(!titles.includes("Principle of Mathematical Induction"), "induction must stay supplementary");

  const seenIds = new Set();
  const seenSlugs = new Set();
  for (const meta of isc11Chapters) {
    assert.ok(!seenIds.has(meta.id), `duplicate chapter id ${meta.id}`);
    assert.ok(!seenSlugs.has(meta.slug), `duplicate chapter slug ${meta.slug}`);
    seenIds.add(meta.id);
    seenSlugs.add(meta.slug);

    const file = path.join(ROOT, "isc/class-11/mathematics", meta.file);
    assert.ok(fs.existsSync(file), `${meta.slug} must have a chapter file`);
    const record = JSON.parse(fs.readFileSync(file, "utf8"));
    assert.equal(record.id, meta.id);
    assert.equal(record.title, meta.title);
    if (meta.syllabusStatus === "supplementary") {
      assert.equal(meta.status, "planned", `${meta.slug} must stay unpublished supplementary material`);
      assert.equal(record.reviewStatus, "draft", `${meta.slug} must stay unpublished supplementary material`);
    } else {
      assert.equal(meta.status, "published", `${meta.slug} must be published for students`);
      assert.equal(record.reviewStatus, "reviewed", `${meta.slug} must record internal review`);
      assert.match(record.reviewNote || "", /External subject-expert sign-off has not been recorded/, `${meta.slug} must state the review limit`);
    }
    assert.equal(record.questions.length, 14, `${meta.slug} must carry fourteen questions`);
    assert.deepEqual(validateChapterRecord(record), [], `${meta.slug} must satisfy the shared schema`);

    const types = new Set(record.questions.map((question) => question.type));
    for (const type of ["mcq", "fill-blank", "short", "long"]) {
      assert.ok(types.has(type), `${meta.slug} needs a ${type} question`);
    }
    for (const question of record.questions) {
      assert.equal(question.origin, "practice", `${question.id} must declare practice origin`);
      if (question.type === "mcq") {
        assert.equal(question.options.length, 4, `${question.id} must offer four options`);
        assert.ok(question.correctIndex >= 0 && question.correctIndex < 4, `${question.id} key is out of range`);
      }
    }
  }
});

test("conic and 3-D chapter mathematics reproduce the stated standard results", () => {
  const conic = readJson("isc/class-11/mathematics/chapters/conic-sections.json");
  const conicAnswers = new Map(conic.questions.map((question) => [question.id, question.answer]));
  assert.equal(conicAnswers.get("isc-11-math-q-conic-01"), "3/5");
  assert.equal(conicAnswers.get("isc-11-math-q-conic-05"), "5/4");
  assert.match(conicAnswers.get("isc-11-math-q-conic-14"), /x²\/16 \+ y²\/12 = 1/);

  const geometry = readJson("isc/class-11/mathematics/chapters/introduction-to-3d-geometry.json");
  const byId = new Map(geometry.questions.map((question) => [question.id, question]));
  assert.equal(byId.get("isc-11-math-q-3d-03").answer, "13");
  assert.equal(byId.get("isc-11-math-q-3d-05").answer, "(3, 4, 5)");
  assert.match(byId.get("isc-11-math-q-3d-12").answer, /2 : 3/);
  assert.match(byId.get("isc-11-math-q-3d-13").answer, /\(0, −3\/2, 0\)/);

  // The 3-D triangle in q-11 must satisfy AB^2 + BC^2 = AC^2 with AB = BC.
  assert.match(byId.get("isc-11-math-q-3d-11").answer, /18 \+ 18 = 36/);
});

test("Maths practice controls expose visible keyboard focus styles", () => {
  const practiceCard = fs.readFileSync(
    path.join(process.cwd(), "src/app/components/boardprep/PracticeCard.jsx"),
    "utf8",
  );
  assert.match(practiceCard, /focus-visible:outline-blue-700/);
  assert.match(practiceCard, /focus-visible:outline-offset-4/);
  assert.match(practiceCard, /focus-visible:outline-2/);
});

test("ICSE IX Compound Interest MCQ answer text matches its keyed option", () => {
  const compound = readJson("icse/class-9/mathematics/chapters/compound-interest.json");
  const question = compound.questions.find((item) => item.id === "icse-9-math-q-ci-02");
  assert.ok(question, "the first-year simple/compound interest comparison must exist");
  assert.equal(question.options[question.correctIndex].trim().toLowerCase(), question.answer.trim().toLowerCase());
  assert.equal(question.answer, "interest is calculated on the original principal in the first year");
});

test("negative-index explanation does not claim every result is below one", () => {
  const indices = readJson("icse/class-9/mathematics/chapters/indices.json");
  const negative = indices.learn
    .flatMap((lesson) => lesson.blocks)
    .filter((block) => typeof block.text === "string")
    .map((block) => block.text)
    .find((text) => text.includes("With a negative index"));
  assert.ok(negative, "negative-index explanation must exist");
  assert.match(negative, /base greater than 1/);
  assert.match(negative, /between 0 and 1/);
  assert.match(negative, /between 0 and 1 it is greater than 1/);
  assert.doesNotMatch(negative, /always a fraction, so the answer must be less than 1/);
});

test("the December 2026 content audit defects stay fixed", () => {
  const indices = readJson("icse/class-9/mathematics/chapters/indices.json");
  const indicesById = new Map(indices.questions.map((question) => [question.id, question]));
  assert.match(indicesById.get("icse-9-math-q-ind-25").answer, /9 × ⁴√3/);
  assert.doesNotMatch(indicesById.get("icse-9-math-q-ind-25").answer, /= 9\./);

  const triangles = readJson("icse/class-9/mathematics/chapters/triangles.json");
  const triangleById = new Map(triangles.questions.map((question) => [question.id, question]));
  const triangleProof = triangleById.get("icse-9-math-q-tri-25");
  assert.doesNotMatch(JSON.stringify(triangleProof), /\.\.\./);
  assert.match(triangleProof.answer, /sin α \+ sin β >/);
  assert.match(triangleProof.answer, /a \+ b > c/);

  const compound = readJson("icse/class-9/mathematics/chapters/compound-interest.json");
  const compoundById = new Map(compound.questions.map((question) => [question.id, question]));
  const compoundAnswer = compoundById.get("icse-9-math-q-ci-24");
  assert.match(compoundAnswer.answer, /10000 rupees/);
  assert.doesNotMatch(JSON.stringify(compoundAnswer), /retained deliberately|not a whole number/);

  const logarithms = readJson("icse/class-9/mathematics/chapters/logarithms.json");
  const logById = new Map(logarithms.questions.map((question) => [question.id, question]));
  assert.match(logById.get("icse-9-math-q-log-16").explanation, /log\(24\^\(1\/4\)\)/);
  assert.doesNotMatch(logById.get("icse-9-math-q-log-16").explanation, /√\(/);

  const quadratics = readJson("icse/class-10/mathematics/chapters/quadratic-equations.json");
  const quadraticById = new Map(quadratics.questions.map((question) => [question.id, question]));
  assert.match(quadraticById.get("icse-10-math-q-qe-07").explanation, /√16 = 4/);
  assert.match(quadraticById.get("icse-10-math-q-qe-08").explanation, /√25 = 5/);
  assert.match(quadraticById.get("icse-10-math-q-qe-12").prompt, /α² \+ β²/);
  assert.match(quadraticById.get("icse-10-math-q-qe-20").explanation, /\(x − 2\)²/);
  assert.doesNotMatch(quadraticById.get("icse-10-math-q-qe-20").explanation, /repeated √/);

  const ratio = readJson("icse/class-10/mathematics/chapters/ratio-and-proportion.json");
  const ratioById = new Map(ratio.questions.map((question) => [question.id, question]));
  assert.match(ratioById.get("icse-10-math-q-rat-07").answer, /√7 : 1/);
  assert.doesNotMatch(ratioById.get("icse-10-math-q-rat-07").answer, /under square root/);

  const rational = readJson("icse/class-9/mathematics/chapters/rational-and-irrational-numbers.json");
  const radicalRule = rational.learn
    .flatMap((lesson) => lesson.blocks.flatMap((block) => block.items || []))
    .filter((item) => typeof item === "string")
    .find((item) => item.includes("more generally"));
  assert.match(radicalRule, /ⁿ√a = a\^\(1\/n\)/);
  assert.doesNotMatch(radicalRule, /a to the power n over n/);

  const mensuration = readJson("icse/class-9/mathematics/chapters/mensuration.json");
  assert.ok(mensuration.keyPoints.some((point) => point.includes("√(s(s − a)(s − b)(s − c))")));
  assert.ok(mensuration.keyPoints.some((point) => point.includes("2πr")));
  assert.doesNotMatch(JSON.stringify(mensuration), /\b(pi|theta)\b/);
  const mensurationById = new Map(mensuration.questions.map((question) => [question.id, question]));
  assert.match(mensurationById.get("icse-9-math-q-men-16").answer, /√\(s\(s − a\)\(s − b\)\(s − c\)\)/);
});

test("published mathematics has 56 chapters, 1160 questions and one unpublished supplement", () => {
  let chapters = 0;
  let questions = 0;
  for (const subject of [isc11, readJson("icse/class-9/mathematics/subject.json"), readJson("icse/class-10/mathematics/subject.json"), readJson("isc/class-12/mathematics/subject.json")]) {
    for (const meta of subject.sections.flatMap((section) => section.groups.flatMap((group) => group.chapters))) {
      if (meta.status !== 'published') continue;
      chapters += 1;
      questions += readJson(`${subject.board}/${subject.classSlug}/mathematics/${meta.file}`).questions.length;
    }
  }
  assert.equal(chapters, 56);
  assert.equal(questions, 1160);
  assert.equal(isc11Chapters.find((chapter) => chapter.slug === "mathematical-induction").status, "planned");
});

test("ICSE X quadratic lesson follows the 2027 syllabus scope and classifies the k-parameter correctly", () => {
  const chapter = readJson("icse/class-10/mathematics/chapters/quadratic-equations.json");
  const nature = chapter.learn.find((section) => section.id === "nature-of-the-roots");
  assert.ok(nature, "the nature-of-roots section must exist");
  const kExample = nature.blocks
    .flatMap((block) => block.items || [])
    .find((item) => item.text?.includes("4x squared plus kx plus 9"));
  assert.ok(kExample, "the parameterised quadratic example must exist");
  assert.match(kExample.note, /k > 12 or k < −12/);
  assert.match(kExample.note, /−12 < k < 12/);
  assert.doesNotMatch(kExample.note, /For any other k the discriminant is positive/);

  assert.ok(
    chapter.keyPoints.some((point) => /factorisation and .*quadratic formula/i.test(point)),
    "the key points must name both ICSE-required solution methods",
  );
  assert.doesNotMatch(
    chapter.keyPoints.join(" "),
    /methods include factorisation, completing the square, and quadratic formula/i,
  );

  const extension = chapter.learn.find((section) => section.id === "sum-and-product-of-roots");
  assert.match(extension.title, /Extension/);
  assert.ok(
    chapter.learningOutcomes.some((outcome) => /Optional enrichment/.test(outcome)),
    "sum-and-product identities must be marked as optional enrichment",
  );

  const q16 = chapter.questions.find((question) => question.id === "icse-10-math-q-qe-16");
  assert.match(q16.prompt, /rational coefficients/i);
  const q20 = chapter.questions.find((question) => question.id === "icse-10-math-q-qe-20");
  assert.match(q20.prompt, /integer coefficients/i);

  assert.ok(chapter.vocabulary.some((entry) => entry.word === "Inadmissible root"));
  assert.doesNotMatch(JSON.stringify(chapter), /Invalid √\(context\)|select valid √\(s\)/);
});

test("ICSE X GST lesson correctly separates discount revenue and tax reductions", () => {
  const gst = readJson("icse/class-10/mathematics/chapters/gst.json");
  const trade = gst.learn.find((section) => section.title === "Trade discounts and the transaction value");
  const tradeText = trade.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  assert.match(tradeText, /1,200 × 12\/100 = 144/);
  assert.match(tradeText, /3,000 × 12\/100 = 360/);
  assert.doesNotMatch(tradeText, /1296 is revenue and 48 is tax/);

  const itc = gst.learn.find((section) => section.title === "Input tax, output tax and the credit");
  const itcText = itc.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  assert.match(itcText, /If the rates differ/);
  assert.doesNotMatch(itcText, /A negative result is impossible in a profitable trading business/);
});

test("ICSE X Banking lesson solves the unknown RD term with the correct quadratic", () => {
  const banking = readJson("icse/class-10/mathematics/chapters/banking.json");
  const section = banking.learn.find((item) => item.title === "Recovering the rate or the term");
  const example = section.blocks.flatMap((block) => block.items || [])
    .find((item) => item.text?.includes("An instalment of 1000 rupees at 8 per cent"));
  assert.ok(example, "the unknown-term recurring deposit example must exist");
  assert.match(example.note, /n² \+ 301n − 4740 = 0/);
  assert.match(example.note, /\(n − 15\)\(n \+ 316\) = 0/);
  assert.match(example.note, /n = 15 or n = −316/);
  assert.match(example.note, /15000 \+ 800 = 15800/);
  assert.doesNotMatch(example.note, /gives n\(n\+1\)=240/);
});

test("ICSE X Shares and Dividends lesson uses the correct nominal-to-market ratios", () => {
  const shares = readJson("icse/class-10/mathematics/chapters/shares-and-dividends.json");
  const section = shares.learn.find((item) => item.title === "Computing the income from a holding");
  const text = section.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  assert.match(text, /sixty rupees .* ninety-six spent, a ratio of five to eight/i);
  assert.match(text, /one hundred rupees .* one hundred and twenty spent, a ratio of five to six/i);
  assert.doesNotMatch(text, /sixty rupees for every ninety-six spent, a ratio of five to six/i);
});

test("ICSE X ratio and proportion states absolute temperature for the gas-law example", () => {
  const ratio = readJson("icse/class-10/mathematics/chapters/ratio-and-proportion.json");
  const gas = ratio.learn.flatMap((section) => section.blocks || [])
    .find((block) => (block.items || []).some((item) => item.text?.includes("For a fixed amount of gas, the pressure varies directly")));
  assert.ok(gas, "the gas pressure variation explanation must exist");
  assert.match(gas.text, /absolute temperature \(measured in kelvin\)/i);
  assert.match(gas.text, /fixed amount of gas/i);
  assert.doesNotMatch(ratio.learn.flatMap((section) => section.blocks || []).map((block) => block.text || "").join(" "), /road grows steeper/);
});

test("ICSE X cubic factorisation distinguishes monic and non-monic rational-root tests", () => {
  const factorisation = readJson("icse/class-10/mathematics/chapters/factorisation-and-remainder-theorem.json");
  const cubic = factorisation.learn.find((section) => section.title === "Factoring a cubic completely");
  const intro = cubic.blocks.find((block) => block.type === "paragraph").text;
  assert.match(intro, /For a monic cubic with integer coefficients/);
  assert.match(intro, /For a non-monic cubic with integer coefficients/);
  assert.match(intro, /q dividing the leading coefficient/);
  assert.match(intro, /may split into two real linear factors.*or have no real roots/);
  const repeat = cubic.blocks.find((block) => block.type === "paragraph" && block.text.includes("repeated factor"));
  assert.match(repeat.text, /same root in the remaining quadratic/);
  assert.doesNotMatch(cubic.blocks.map((block) => block.text || "").join(" "), /derivative vanish/);
});

test("ICSE X matrices lesson uses valid non-zero zero divisors and the correct product-sum rule", () => {
  const matrices = readJson("icse/class-10/mathematics/chapters/matrices.json");
  const zero = matrices.learn.find((section) => section.title === "The zero matrix");
  const zeroText = zero.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  assert.match(zeroText, /Both A and C are non-zero/);
  assert.match(zeroText, /AC = O does not permit you to cancel A/);
  assert.doesNotMatch(zeroText, /non-zero matrix multiplied by the zero matrix.*zero divisor/i);

  const checking = matrices.learn.find((section) => section.title === "Checking a matrix answer");
  const sumText = checking.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  assert.match(sumText, /column sum of the first matrix.*row sum of the second matrix/i);

  const q20 = matrices.questions.find((question) => question.id === "icse-10-math-q-mat-20");
  assert.match(q20.prompt, /column sums of A and the row sums of B/i);
  assert.match(q20.explanation, /5 × 6 \+ 5 × 8 = 70/);

  const q22 = matrices.questions.find((question) => question.id === "icse-10-math-q-mat-22");
  assert.match(q22.prompt, /Give non-zero compatible matrices/i);
  assert.match(q22.answer, /A = \[\[1, 0\], \[0, 0\]\]/);
  assert.match(q22.answer, /C = \[\[0, 0, 0\], \[1, 0, 0\]\]/);
});

test("ICSE X arithmetic progression admits both orders when the common difference can be positive or negative", () => {
  const ap = readJson("icse/class-10/mathematics/chapters/arithmetic-progression.json");
  const question = ap.questions.find((item) => item.id === "icse-10-math-q-ap-13");
  assert.match(question.answer, /5, 8 and 11/);
  assert.match(question.answer, /11, 8 and 5/);
  assert.match(question.explanation, /d = 3 or d = −3/);
  assert.match(question.explanation, /two ordered progressions/);
});

test("ICSE X Coordinate Geometry reflection, section, midpoint and line results remain verified", () => {
  const coordinate = readJson("icse/class-10/mathematics/chapters/coordinate-geometry-reflection.json");
  const byId = new Map(coordinate.questions.map((question) => [question.id, question]));
  assert.equal(byId.get("icse-10-math-q-cg-01").answer, "three, minus five");
  assert.equal(byId.get("icse-10-math-q-cg-02").answer, "four, seven");
  assert.equal(byId.get("icse-10-math-q-cg-04").answer, "one, three");
  assert.equal(byId.get("icse-10-math-q-cg-08").answer, "(7, 4)");
  assert.equal(byId.get("icse-10-math-q-cg-09").answer, "one, zero, which lies on the x-axis");
  assert.match(byId.get("icse-10-math-q-cg-11").answer, /Four, eight and six, ten/);
  assert.equal(byId.get("icse-10-math-q-cg-13").answer, "Gradient 2 and equation y = 2x - 1");
  assert.equal(byId.get("icse-10-math-q-cg-14").answer, "x = -2");
  assert.match(byId.get("icse-10-math-q-cg-20").answer, /y = 2x - 10/);
  assert.match(byId.get("icse-10-math-q-cg-22").answer, /mid-point formula/);
});

test("ICSE X Similarity chapter uses the correct equal-area scale and map-scale conversion", () => {
  const similarity = readJson("icse/class-10/mathematics/chapters/similarity.json");
  const byId = new Map(similarity.questions.map((question) => [question.id, question]));
  const equalArea = byId.get("icse-10-math-q-sim-16");
  assert.equal(equalArea.answer, "ratio 1:1");
  assert.equal(equalArea.options[equalArea.correctIndex], "ratio 1:1");
  assert.match(equalArea.explanation, /positive linear scale factor is √1 = 1/);

  const map = byId.get("icse-10-math-q-sim-11");
  assert.match(map.explanation, /60,000 centimetres, or 600 metres/);
  assert.match(map.explanation, /30 × 600 = 18,000 metres/);
  assert.doesNotMatch(map.explanation, /300 metres per centimetre/);

  const parallel = byId.get("icse-10-math-q-sim-14");
  assert.equal(parallel.options[parallel.correctIndex], "Each transversal is divided into equal segments");
  assert.match(parallel.explanation, /actual segment length can differ from one transversal to another/);
});

test("ICSE X Loci construction guidance relies on compass geometry, not continuous pencil strokes or measurement proof", () => {
  const loci = readJson("icse/class-10/mathematics/chapters/loci.json");
  assert.equal(loci.questions.length, 22);
  const section = loci.learn.find((item) => item.title === "Constructing Loci with Ruler and Compass");
  const bullets = section.blocks.find((block) => block.type === "bullets").items.join(" ");
  assert.match(bullets, /separate compass arcs and straight-line strokes/i);
  assert.match(bullets, /equal compass radii/i);
  assert.match(bullets, /measurement is only a rough visual check, not a proof/i);
  assert.doesNotMatch(bullets, /pencil must not be lifted/i);
  assert.doesNotMatch(bullets, /verify your construction by measurement/i);
});

test("ICSE X Circles semicircle question distinguishes the requested right angle from the third angle", () => {
  const circles = readJson("icse/class-10/mathematics/chapters/circles.json");
  assert.equal(circles.questions.length, 22);
  const q = circles.questions.find((item) => item.id === "icse-10-math-q-circles-07");
  assert.equal(q.answer, "∠BCA = 90°.");
  assert.match(q.explanation, /∠BCA = 90°/);
  assert.match(q.explanation, /∠ABC = 180° − 90° − 30° = 60°/);
});

test("ICSE X Constructions uses valid ruler-compass steps and triangle-sum intersection", () => {
  const constructions = readJson("icse/class-10/mathematics/chapters/constructions.json");
  assert.equal(constructions.questions.length, 22);
  const intro = constructions.learn.find((section) => section.title === "Introduction to Constructions");
  const introText = intro.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  const introBullets = intro.blocks.find((block) => block.type === "bullets").items.join(" ");
  assert.match(introText, /pencil may be lifted between steps/i);
  assert.match(introBullets, /pencil may be lifted/i);
  assert.doesNotMatch(introText + introBullets, /lifting the pencil invalidates|must not be lifted/i);

  const copy = constructions.learn.find((section) => section.title === "Construction 4: Construct an Angle Equal to a Given Angle");
  const copyText = copy.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  const copyBullets = copy.blocks.find((block) => block.type === "bullets").items.join(" ");
  assert.match(copyBullets, /protractor is not part of the ruler-and-compass construction/i);
  assert.doesNotMatch(copyText + copyBullets, /verify.*using a protractor/i);

  const sum = constructions.questions.find((question) => question.id === "icse-10-math-q-constructions-17");
  assert.match(sum.answer, /intersection A on the segment BD/);
  assert.match(sum.explanation, /AB \+ AC = AB \+ AD = BD = 10 cm/);
});

test("ICSE X Solids distinguishes cylinder circumference and all exposed combined-solid surfaces", () => {
  const solids = readJson("icse/class-10/mathematics/chapters/solids.json");
  assert.equal(solids.questions.length, 22);
  const basics = solids.learn.find((section) => section.title === "Three-Dimensional Solids: Basics");
  const diagramText = basics.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  assert.match(diagramText, /2πr \(circumference of the circular base/);
  assert.doesNotMatch(diagramText, /2h \(curved height\)/);

  const combined = solids.learn.find((section) => section.title === "Combined Solids");
  const combinedText = combined.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  assert.match(combinedText, /every exposed surface, both curved and flat/);
  assert.doesNotMatch(combinedText, /add the exposed curved surfaces/);

  const hemisphereCube = solids.questions.find((question) => question.id === "icse-10-math-q-solids-05");
  assert.match(hemisphereCube.answer, /216 \+ 9π cm²/);
  const melted = solids.questions.find((question) => question.id === "icse-10-math-q-solids-20");
  assert.match(melted.answer, /14 spheres/);
  const wire = solids.questions.find((question) => question.id === "icse-10-math-q-solids-25");
  assert.match(wire.answer, /7200 cm \(72 m\)/);
});

test("ICSE X Trigonometry states the acute-angle condition and correct tangent co-function", () => {
  const trigonometry = readJson("icse/class-10/mathematics/chapters/trigonometry.json");
  const byId = new Map(trigonometry.questions.map((question) => [question.id, question]));
  const q = byId.get("icse-10-math-q-trig-07");
  assert.match(q.prompt, /θ is acute/);
  assert.equal(q.answer, "sin θ = 4/5.");

  const section = trigonometry.learn.find((item) => item.title === "Trigonometric Ratios of Complementary Angles");
  const example = section.blocks.flatMap((block) => block.items || [])
    .find((item) => item.text?.includes("Express tan 50°"));
  assert.match(example.note, /tan 50° = cot\(90° − 50°\) = cot 40°/);
  assert.doesNotMatch(example.note, /tan 40° = cot 50°/);
});

test("ICSE X Statistics mode examples use the supplied modal-class frequencies", () => {
  const statistics = readJson("icse/class-10/mathematics/chapters/statistics.json");
  const modeSection = statistics.learn.find((section) => section.blocks
    .some((block) => (block.items || []).some((item) => item.text?.includes("marks obtained by 80 students"))));
  const modeExample = modeSection.blocks.flatMap((block) => block.items || [])
    .find((item) => item.text?.includes("marks obtained by 80 students"));
  assert.match(modeExample.note, /f = 20, f₁ = 15 and f₂ = 18/);
  assert.match(modeExample.note, /≈ 37\.14/);

  const q9 = statistics.questions.find((question) => question.id === "icse-10-math-q-stats-09");
  assert.match(q9.prompt, /40–50 \| 50–60/);
  assert.match(q9.prompt, /30 \| 25 \| 10/);
  assert.match(q9.answer, /Mean = 34/);
  assert.match(q9.answer, /Median = 35/);
  assert.match(q9.answer, /Mode ≈ 36\.67/);
  assert.match(q9.explanation, /f₁ = 20 and succeeding frequency f₂ = 25/);
  assert.doesNotMatch(q9.explanation, /f₂ = 0 \(no class follows\)/);
});

test("ICSE X Probability sample-space, without-replacement and conditional answers remain correct", () => {
  const probability = readJson("icse/class-10/mathematics/chapters/probability.json");
  assert.equal(probability.questions.length, 22);
  const byId = new Map(probability.questions.map((question) => [question.id, question]));
  assert.match(byId.get("icse-10-math-q-prob-04").answer, /1\/2.*3\/4/);
  assert.match(byId.get("icse-10-math-q-prob-05").answer, /2\/13/);
  assert.match(byId.get("icse-10-math-q-prob-07").answer, /11\/36/);
  assert.match(byId.get("icse-10-math-q-prob-10").answer, /1\/5/);
  assert.match(byId.get("icse-10-math-q-prob-10").answer, /1\/3/);
  assert.match(byId.get("icse-10-math-q-prob-10").answer, /13\/35/);
  assert.match(byId.get("icse-10-math-q-prob-23").answer, /3\/19/);
  assert.match(byId.get("icse-10-math-q-prob-24").answer, /1\/2/);
});

test("ICSE IX Rational and Irrational Numbers distinguishes recurring rationals and non-recurring irrationals", () => {
  const rational = readJson("icse/class-9/mathematics/chapters/rational-and-irrational-numbers.json");
  assert.equal(rational.questions.length, 28);
  const irrational = rational.learn.find((section) => section.title === "Irrational numbers and non-terminating decimals");
  const paragraph = irrational.blocks.find((block) => block.type === "paragraph" && block.text.includes("Every rational number"));
  assert.match(paragraph.text, /non-terminating but recurring/);
  assert.match(paragraph.text, /non-terminating and non-recurring/);
  assert.doesNotMatch(paragraph.text, /a fraction cannot be written.*without ever repeating/i);

  const q3 = rational.questions.find((question) => question.id === "icse-9-math-q-rin-03");
  assert.equal(q3.options[q3.correctIndex], "(√3 + 1)/(√3 - 1)");
  assert.match(q3.explanation, /first expression simplifies to 3/);

  const q20 = rational.questions.find((question) => question.id === "icse-9-math-q-rin-20");
  assert.match(q20.explanation, /√15 = p\/q in lowest terms/);
  assert.match(q20.explanation, /3 and 5 also divide q/);

  const q25 = rational.questions.find((question) => question.id === "icse-9-math-q-rin-25");
  assert.equal(q25.options[q25.correctIndex], "21/28");
  assert.match(q25.explanation, /21\/28 reduces to 3\/4/);
  assert.match(q25.explanation, /factor 7/);

  const rationalisation = rational.learn.find((section) => section.title === "Rationalisation of the denominator");
  const note = rationalisation.blocks.find((block) => block.type === "paragraph" && block.text.includes("cube roots"));
  assert.match(note.text, /different factorisation identity/);
});

test("ICSE IX Compound Interest explains the first-year SI/CI equality and rounds population counts", () => {
  const ci = readJson("icse/class-9/mathematics/chapters/compound-interest.json");
  assert.equal(ci.questions.length, 28);
  const q2 = ci.questions.find((question) => question.id === "icse-9-math-q-ci-02");
  assert.equal(q2.options[q2.correctIndex], "interest is calculated on the original principal in the first year");
  assert.match(q2.explanation, /calculated on the original principal/);
  assert.doesNotMatch(q2.explanation, /interest is paid only once/);

  const q5 = ci.questions.find((question) => question.id === "icse-9-math-q-ci-05");
  assert.match(q5.prompt, /under annual compounding/);
  assert.match(q5.answer, /n, the number of years/);

  const q12 = ci.questions.find((question) => question.id === "icse-9-math-q-ci-12");
  assert.match(q12.answer, /approximately 28122 people/);
  assert.match(q12.explanation, /population count must be a whole number/);

  const formula = ci.learn.find((section) => section.title === "The three standard formulae");
  const bullets = formula.blocks.find((block) => block.type === "bullets").items.join(" ");
  assert.match(bullets, /For annual compounding/);
});

test("ICSE IX Expansions checks the difference-of-squares rearrangement and decimal expression", () => {
  const expansions = readJson("icse/class-9/mathematics/chapters/expansions.json");
  assert.equal(expansions.questions.length, 30);

  const section = expansions.learn.find((item) => item.title === "Evaluating expressions without expanding");
  const example = section.blocks.flatMap((block) => block.items || [])
    .find((item) => item.text?.includes("Evaluate 15²"));
  assert.match(example.note, /\(15 \+ 10\)² − 2\(10²\) = 625 − 200 = 425/);
  assert.match(example.note, /225 − 100 \+ 300 = 425/);
  assert.doesNotMatch(example.note, /625 − 100 = 525/);

  const q23 = expansions.questions.find((question) => question.id === "icse-9-math-q-exp-23");
  assert.match(q23.prompt, /student claims that a² − b² = 48/);
  assert.match(q23.answer, /a = 6/);
  assert.match(q23.answer, /b = 4/);
  assert.match(q23.answer, /a² − b² = 36 − 16 = 20/);

  const q26 = expansions.questions.find((question) => question.id === "icse-9-math-q-exp-26");
  assert.match(q26.answer, /0.04 \/ 0.10 = 0.4/);
  assert.match(q26.explanation, /0.06 \+ 0.04 = 0.10/);
  assert.doesNotMatch(q26.answer, /0.052/);
});

test("ICSE IX Factorisation uses HCF terminology, a valid sum-of-cubes quotient and unique MCQ options", () => {
  const factorisation = readJson("icse/class-9/mathematics/chapters/factorisation.json");
  assert.equal(factorisation.questions.length, 30);
  const common = factorisation.learn.find((section) => section.title === "Taking out a common factor");
  const commonText = common.blocks.map((block) => block.text || "").join(" ");
  assert.match(commonText, /highest common factor \(HCF\)/i);
  assert.doesNotMatch(commonText, /least common multiple/i);

  const grouping = factorisation.learn.find((section) => section.title === "Grouping, and simplifying a quotient of cubes");
  const groupingBullets = grouping.blocks.find((block) => block.type === "bullets").items.join(" ");
  assert.match(groupingBullets, /\(x³ \+ y³\)\/\(x \+ y\)/);
  assert.doesNotMatch(groupingBullets, /\(x² \+ y³\)\/\(x \+ y\)/);

  const q5 = factorisation.questions.find((question) => question.id === "icse-9-math-q-fac-05");
  assert.equal(q5.options[q5.correctIndex], "4 and −3");
  assert.equal(new Set(q5.options.map(option => option.replace(/\s/g, ""))).size, 4);

  const q23 = factorisation.questions.find((question) => question.id === "icse-9-math-q-fac-23");
  assert.match(q23.prompt, /student claims/);
  assert.match(q23.answer, /one repeated real root/);
  assert.match(q23.answer, /x = 3 is not a root/);
});

test("ICSE IX simultaneous equations uses correct uniqueness criteria and checks word-problem solutions", () => {
  const simultaneous = readJson("icse/class-9/mathematics/chapters/simultaneous-linear-equations.json");
  assert.equal(simultaneous.questions.length, 26);

  const intro = simultaneous.learn.find((section) => section.title === "What simultaneous equations are");
  const criterion = intro.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  assert.match(criterion, /a₁b₂ − a₂b₁ ≠ 0/);
  assert.match(criterion, /coefficient pairs are proportional/);
  assert.doesNotMatch(criterion, /neither is a multiple of the other/);

  const substitution = simultaneous.learn.find((section) => section.title === "Elimination by substitution");
  const pen = substitution.blocks.flatMap((block) => block.items || [])
    .find((item) => item.text?.includes("Three pens and two pencils cost"));
  assert.match(pen.note, /q = 5\.80 rupees/);
  assert.match(pen.note, /19\.60 \+ 17\.40 = 37/);
  assert.doesNotMatch(pen.note, /41\/10/);

  const digits = simultaneous.questions.find((question) => question.id === "icse-9-math-q-sle-14");
  assert.match(digits.answer, /12, 24, 36 and 48/);
  assert.match(digits.answer, /four possible pairs/);

  const ages = simultaneous.questions.find((question) => question.id === "icse-9-math-q-sle-15");
  assert.match(ages.prompt, /allow fractional years/);
  assert.match(ages.answer, /44\.4 years/);
  assert.match(ages.answer, /15\.6 years/);
  assert.match(ages.answer, /38\.4 = 4 × 9\.6/);

  const choice = simultaneous.questions.find((question) => question.id === "icse-9-math-q-sle-23");
  assert.match(choice.answer, /35x \+ 10y = 125 and 6x \+ 10y = 58/);
  assert.match(choice.answer, /21x \+ 6y = 75 and 21x \+ 35y = 203/);
});

test("ICSE IX Indices states exponent domains and avoids equivalent MCQ options", () => {
  const indices = readJson("icse/class-9/mathematics/chapters/indices.json");
  assert.equal(indices.questions.length, 28);
  const laws = indices.learn.find((section) => section.title === "The five laws of exponents");
  const lawsText = laws.blocks.filter((block) => typeof block.text === "string").map((block) => block.text).join(" ");
  assert.match(lawsText, /negative index.*must be non-zero/i);
  assert.match(lawsText, /fractional indices.*positive bases/i);

  const q3 = indices.questions.find((question) => question.id === "icse-9-math-q-ind-03");
  assert.equal(q3.options[q3.correctIndex], "3⁸");
  assert.equal(new Set(q3.options).size, q3.options.length);
  assert.ok(!q3.options.includes("9⁴"));

  const q18 = indices.questions.find((question) => question.id === "icse-9-math-q-ind-18");
  assert.match(q18.prompt, /2\^\(2x\) \+ 2\^\(−x\)/);

  const q19 = indices.questions.find((question) => question.id === "icse-9-math-q-ind-19");
  assert.match(q19.prompt, /a and b are non-zero/);
  assert.match(q19.explanation, /base a\/b must be non-zero/);
});

