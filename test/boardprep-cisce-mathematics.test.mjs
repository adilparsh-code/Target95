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
  assert.equal(question.answer, "interest is calculated on the original principal for the first year");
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


test("ICSE X circles q07 gives the right angle at the circumference subtended by a diameter", () => {
  const circles = readJson("icse/class-10/mathematics/chapters/circles.json");
  const question = circles.questions.find((item) => item.id === "icse-10-math-q-circles-07");
  assert.ok(question, "the diameter-angle question must exist");
  assert.equal(question.answer, "∠BCA = 90°.");
  assert.match(question.explanation, /∠BCA = 90°/);
  assert.match(question.explanation, /∠ABC = 180° − 90° − 30° = 60°/);
  assert.match(question.explanation, /60° value belongs to angle ABC, not the asked angle BCA/);
});

test("ICSE X coordinate reflection q07 explicitly asks for independent reflections", () => {
  const coordinate = readJson("icse/class-10/mathematics/chapters/coordinate-geometry-reflection.json");
  const question = coordinate.questions.find((item) => item.id === "icse-10-math-q-cg-07");
  assert.ok(question, "the coordinate reflection question must exist");
  assert.match(question.prompt, /original point/);
  assert.match(question.prompt, /each of these reflections separately/);
  assert.match(question.answer, /In the x-axis: minus three, minus four/);
  assert.match(question.answer, /In the y-axis: three, four/);
  assert.match(question.answer, /In the origin: three, minus four/);
});

test("ICSE X matrix q20 uses column sums of A and row sums of B", () => {
  const matrices = readJson("icse/class-10/mathematics/chapters/matrices.json");
  const question = matrices.questions.find((item) => item.id === "icse-10-math-q-mat-20");
  assert.ok(question, "the matrix entry-sum question must exist");
  assert.match(question.prompt, /column sums of A and the row sums of B/);
  assert.match(question.answer, /5 × 6 \+ 5 × 8 = 70/);
  assert.match(question.explanation, /\(a \+ c\)\(e \+ f\) \+ \(b \+ d\)\(g \+ h\)/);
});

test("ICSE X matrix q22 demonstrates failed cancellation with non-zero singular A and non-zero C", () => {
  const matrices = readJson("icse/class-10/mathematics/chapters/matrices.json");
  const question = matrices.questions.find((item) => item.id === "icse-10-math-q-mat-22");
  assert.ok(question, "the matrix cancellation question must exist");
  assert.match(question.prompt, /non-zero singular matrix/);
  assert.match(question.answer, /A C is the 2 by 3 zero matrix/);
  assert.match(question.explanation, /left cancellation is not valid for arbitrary non-zero matrices/);
  const A = [[1, 2], [2, 4]];
  const C = [[2, 0, 2], [-1, 0, -1]];
  const product = A.map((row) => C[0].map((_, col) => row[0] * C[0][col] + row[1] * C[1][col]));
  assert.deepEqual(product, [[0, 0, 0], [0, 0, 0]]);
});

test("ICSE X similarity q16 gives a 1:1 scale factor for equal-area triangles", () => {
  const similarity = readJson("icse/class-10/mathematics/chapters/similarity.json");
  const question = similarity.questions.find((item) => item.id === "icse-10-math-q-sim-16");
  assert.ok(question, "the equal-area similar-triangles question must exist");
  assert.equal(question.correctIndex, 2);
  assert.equal(question.options[question.correctIndex], "1:1");
  assert.equal(question.answer, "1:1");
  assert.match(question.explanation, /positive linear scale factor is √1 = 1/);
});

test("ICSE X trigonometry q07 states the acute-angle domain for a positive sine value", () => {
  const trigonometry = readJson("icse/class-10/mathematics/chapters/trigonometry.json");
  const question = trigonometry.questions.find((item) => item.id === "icse-10-math-q-trig-07");
  assert.ok(question, "the tangent-to-sine question must exist");
  assert.match(question.prompt, /θ is acute/);
  assert.match(question.explanation, /Since θ is acute/);
  assert.equal(question.answer, "sin θ = 4/5.");
});

test("ICSE X statistics q09 explicitly supplies the zero-frequency succeeding class for mode", () => {
  const statistics = readJson("icse/class-10/mathematics/chapters/statistics.json");
  const question = statistics.questions.find((item) => item.id === "icse-10-math-q-stats-09");
  assert.ok(question, "the grouped-data mean/median/mode question must exist");
  assert.match(question.prompt, /50–60/);
  assert.match(question.prompt, /\| 0 \|/);
  assert.match(question.explanation, /succeeding class 50–60 with frequency zero/);
  assert.match(question.answer, /Mode = 41\.25/);
});

test("ICSE IX circle q15 explanation does not claim halving a chord doubles its distance", () => {
  const circle = readJson("icse/class-9/mathematics/chapters/circle.json");
  const question = circle.questions.find((item) => item.id === "icse-9-math-q-cir-15");
  assert.ok(question, "the chord-halving question must exist");
  assert.match(question.explanation, /distance therefore remains 7 cm/);
  assert.doesNotMatch(question.explanation, /halving a chord doubles the perpendicular distance/);
});

test("ICSE IX circle q16 uses the correct converse cyclic-quadrilateral angle", () => {
  const circle = readJson("icse/class-9/mathematics/chapters/circle.json");
  const question = circle.questions.find((item) => item.id === "icse-9-math-q-cir-16");
  assert.ok(question, "the cyclic-quadrilateral converse proof must exist");
  assert.match(question.answer, /∠BCD′ = ∠BCD/);
  assert.match(question.answer, /D′ = D/);
});

test("ICSE IX compound interest q02 explains first-year equality by unchanged principal", () => {
  const compoundInterest = readJson("icse/class-9/mathematics/chapters/compound-interest.json");
  const question = compoundInterest.questions.find((item) => item.id === "icse-9-math-q-ci-02");
  assert.ok(question, "the first-year comparison question must exist");
  assert.match(question.answer, /original principal for the first year/);
  assert.match(question.explanation, /same original principal/);
});

test("ICSE IX compound interest q12 reports a whole-person population estimate", () => {
  const compoundInterest = readJson("icse/class-9/mathematics/chapters/compound-interest.json");
  const question = compoundInterest.questions.find((item) => item.id === "icse-9-math-q-ci-12");
  assert.ok(question, "the population-growth question must exist");
  assert.match(question.answer, /28,122 people/);
  assert.match(question.explanation, /nearest whole person/);
});

test("ICSE IX coordinate geometry q16 classifies distinct parallel lines as inconsistent", () => {
  const coordinate = readJson("icse/class-9/mathematics/chapters/coordinate-geometry.json");
  const question = coordinate.questions.find((item) => item.id === "icse-9-math-q-coo-16");
  assert.ok(question, "the parallel-lines system question must exist");
  assert.match(question.answer, /inconsistent pair/);
  assert.match(question.explanation, /no common point/);
  assert.match(question.commonMistake, /consistent pair has at least one common solution/);

});



test("ICSE X circles q07 gives the right angle at the circumference subtended by a diameter", () => {
  const circles = readJson("icse/class-10/mathematics/chapters/circles.json");
  const question = circles.questions.find((item) => item.id === "icse-10-math-q-circles-07");
  assert.ok(question, "the diameter-angle question must exist");
  assert.equal(question.answer, "∠BCA = 90°.");
  assert.match(question.explanation, /∠BCA = 90°/);
  assert.match(question.explanation, /∠ABC = 180° − 90° − 30° = 60°/);
  assert.match(question.explanation, /60° value belongs to angle ABC, not the asked angle BCA/);
});



test("ICSE X coordinate reflection q07 explicitly asks for independent reflections", () => {
  const coordinate = readJson("icse/class-10/mathematics/chapters/coordinate-geometry-reflection.json");
  const question = coordinate.questions.find((item) => item.id === "icse-10-math-q-cg-07");
  assert.ok(question, "the coordinate reflection question must exist");
  assert.match(question.prompt, /original point/);
  assert.match(question.prompt, /each of these reflections separately/);
  assert.match(question.answer, /In the x-axis: minus three, minus four/);
  assert.match(question.answer, /In the y-axis: three, four/);
  assert.match(question.answer, /In the origin: three, minus four/);
});



test("ICSE X matrix q20 uses column sums of A and row sums of B", () => {
  const matrices = readJson("icse/class-10/mathematics/chapters/matrices.json");
  const question = matrices.questions.find((item) => item.id === "icse-10-math-q-mat-20");
  assert.ok(question, "the matrix entry-sum question must exist");
  assert.match(question.prompt, /column sums of A and the row sums of B/);
  assert.match(question.answer, /5 × 6 \+ 5 × 8 = 70/);
  assert.match(question.explanation, /\(a \+ c\)\(e \+ f\) \+ \(b \+ d\)\(g \+ h\)/);
});

test("ICSE X matrix q22 demonstrates failed cancellation with non-zero singular A and non-zero C", () => {
  const matrices = readJson("icse/class-10/mathematics/chapters/matrices.json");
  const question = matrices.questions.find((item) => item.id === "icse-10-math-q-mat-22");
  assert.ok(question, "the matrix cancellation question must exist");
  assert.match(question.prompt, /non-zero singular matrix/);
  assert.match(question.answer, /A C is the 2 by 3 zero matrix/);
  assert.match(question.explanation, /left cancellation is not valid for arbitrary non-zero matrices/);
  const A = [[1, 2], [2, 4]];
  const C = [[2, 0, 2], [-1, 0, -1]];
  const product = A.map((row) => C[0].map((_, col) => row[0] * C[0][col] + row[1] * C[1][col]));
  assert.deepEqual(product, [[0, 0, 0], [0, 0, 0]]);
});



test("ICSE X similarity q16 gives a 1:1 scale factor for equal-area triangles", () => {
  const similarity = readJson("icse/class-10/mathematics/chapters/similarity.json");
  const question = similarity.questions.find((item) => item.id === "icse-10-math-q-sim-16");
  assert.ok(question, "the equal-area similar-triangles question must exist");
  assert.equal(question.correctIndex, 2);
  assert.equal(question.options[question.correctIndex], "1:1");
  assert.equal(question.answer, "1:1");
  assert.match(question.explanation, /positive linear scale factor is √1 = 1/);
});



test("ICSE X trigonometry q07 states the acute-angle domain for a positive sine value", () => {
  const trigonometry = readJson("icse/class-10/mathematics/chapters/trigonometry.json");
  const question = trigonometry.questions.find((item) => item.id === "icse-10-math-q-trig-07");
  assert.ok(question, "the tangent-to-sine question must exist");
  assert.match(question.prompt, /θ is acute/);
  assert.match(question.explanation, /Since θ is acute/);
  assert.equal(question.answer, "sin θ = 4/5.");
});



test("ICSE X statistics q09 explicitly supplies the zero-frequency succeeding class for mode", () => {
  const statistics = readJson("icse/class-10/mathematics/chapters/statistics.json");
  const question = statistics.questions.find((item) => item.id === "icse-10-math-q-stats-09");
  assert.ok(question, "the grouped-data mean/median/mode question must exist");
  assert.match(question.prompt, /50–60/);
  assert.match(question.prompt, /\| 0 \|/);
  assert.match(question.explanation, /succeeding class 50–60 with frequency zero/);
  assert.match(question.answer, /Mode = 41\.25/);
});



test("ICSE IX rational-number q03 has only one necessarily irrational option", () => {
  const rational = readJson("icse/class-9/mathematics/chapters/rational-and-irrational-numbers.json");
  const question = rational.questions.find((item) => item.id === "icse-9-math-q-rin-03");
  assert.ok(question, "the irrational-expression MCQ must exist");
  assert.equal(question.options[question.correctIndex], question.answer);
  assert.match(question.explanation, /√2 × √8 = √16 = 4/);
});

test("ICSE IX rational-number q19 proof addresses the asked sum √2 + √3", () => {
  const rational = readJson("icse/class-9/mathematics/chapters/rational-and-irrational-numbers.json");
  const question = rational.questions.find((item) => item.id === "icse-9-math-q-rin-19");
  assert.ok(question, "the irrational-sum proof must exist");
  assert.match(question.answer, /√2 \+ √3/);
  assert.match(question.answer, /√6/);
});

test("ICSE IX rational-number q20 proves the required irrationality of √15", () => {
  const rational = readJson("icse/class-9/mathematics/chapters/rational-and-irrational-numbers.json");
  const question = rational.questions.find((item) => item.id === "icse-9-math-q-rin-20");
  assert.ok(question, "the surd-sum proof must exist");
  assert.match(question.answer, /p² = 15q²/);
  assert.match(question.answer, /relatively prime/);
});

test("ICSE IX factorisation q05 has only one option whose product is -12 and sum is 1", () => {
  const factorisation = readJson("icse/class-9/mathematics/chapters/factorisation.json");
  const question = factorisation.questions.find((item) => item.id === "icse-9-math-q-fac-05");
  assert.ok(question, "the factor-pair MCQ must exist");
  assert.equal(question.correctIndex, 0);
  assert.equal(question.options[0], "4 and -3");
  assert.equal(question.options[3], "−6 and 2");

});



test("ICSE IX simultaneous equations q14 lists all four valid two-digit numbers", () => {
  const simultaneous = readJson("icse/class-9/mathematics/chapters/simultaneous-linear-equations.json");
  const question = simultaneous.questions.find((item) => item.id === "icse-9-math-q-sle-14");
  assert.ok(question, "the two-digit-number question must exist");
  for (const number of [12, 24, 36, 48]) {
    const tens = Math.floor(number / 10);
    const units = number % 10;
    assert.equal(number, 4 * (tens + units));
  }
  assert.match(question.answer, /12, 24, 36 and 48/);
});

test("ICSE IX simultaneous equations q15 accepts the consistent fractional-age solution", () => {
  const simultaneous = readJson("icse/class-9/mathematics/chapters/simultaneous-linear-equations.json");
  const question = simultaneous.questions.find((item) => item.id === "icse-9-math-q-sle-15");
  assert.ok(question, "the father-son age question must exist");
  assert.match(question.answer, /15\.6 years/);
  assert.match(question.answer, /44\.4 years/);
  assert.match(question.answer, /38\.4 = 4 × 9\.6/);
});

test("ICSE IX simultaneous equations q23 uses correct elimination multipliers", () => {
  const simultaneous = readJson("icse/class-9/mathematics/chapters/simultaneous-linear-equations.json");
  const question = simultaneous.questions.find((item) => item.id === "icse-9-math-q-sle-23");
  assert.ok(question, "the elimination-choice question must exist");
  assert.match(question.answer, /35x \+ 10y = 125 and 6x \+ 10y = 58/);
  assert.match(question.answer, /21x \+ 6y = 75 and 21x \+ 35y = 203/);
});

test("ICSE IX logarithms q12 has the correct characteristic for 2500", () => {
  const logarithms = readJson("icse/class-9/mathematics/chapters/logarithms.json");
  const question = logarithms.questions.find((item) => item.id === "icse-9-math-q-log-12");
  assert.ok(question, "the characteristic and mantissa question must exist");
  assert.match(question.answer, /3\.3979/);
  assert.match(question.answer, /characteristic is 3/);

});



test("ICSE IX triangles q22 gives a valid SSA ambiguous-case counterexample", () => {
  const triangles = readJson("icse/class-9/mathematics/chapters/triangles.json");
  const question = triangles.questions.find((item) => item.id === "icse-9-math-q-tri-22");
  assert.ok(question, "the SSA ambiguity question must exist");
  assert.match(question.answer, /sin B = .*0\.7/);
  assert.match(question.answer, /two different triangles/);
  assert.match(question.explanation, /previous example incorrectly used the angle between the two equal sides/);
});

test("ICSE IX rectilinear q12 proves diagonal bisection using triangles around the intersection", () => {
  const rectilinear = readJson("icse/class-9/mathematics/chapters/rectilinear-figures.json");
  const question = rectilinear.questions.find((item) => item.id === "icse-9-math-q-rec-12");
  assert.ok(question, "the parallelogram diagonal proof must exist");
  assert.match(question.answer, /triangles AOB and COD/);
  assert.match(question.answer, /AO = OC and BO = OD/);
});

test("ICSE IX rectilinear q15 uses the correct area formulae for same base and parallels", () => {
  const rectilinear = readJson("icse/class-9/mathematics/chapters/rectilinear-figures.json");
  const question = rectilinear.questions.find((item) => item.id === "icse-9-math-q-rec-15");
  assert.ok(question, "the triangle-parallelogram area theorem must exist");
  assert.match(question.answer, /triangle's area is \(1\/2\)bh/);
  assert.match(question.answer, /parallelogram's area is bh/);
});

test("ICSE IX statistics q09 records both modes in a bimodal data set", () => {
  const statistics = readJson("icse/class-9/mathematics/chapters/statistics.json");
  const question = statistics.questions.find((item) => item.id === "icse-9-math-q-sta-09");
  assert.ok(question, "the median and mode question must exist");
  assert.match(question.answer, /two modes are 4 and 7/);
});

test("ICSE IX statistics q17 states the quartile convention and applies it", () => {
  const statistics = readJson("icse/class-9/mathematics/chapters/statistics.json");
  const question = statistics.questions.find((item) => item.id === "icse-9-math-q-sta-17");
  assert.ok(question, "the quartile question must exist");
  assert.match(question.prompt, /median-of-halves method/);
  assert.match(question.answer, /lower quartile is its median: \(52 \+ 60\)\/2 = 56/);
  assert.match(question.answer, /upper quartile is its median: \(71 \+ 78\)\/2 = 74\.5/);

});



test("ICSE IX mensuration q13 explicitly states how door and window openings are treated", () => {
  const mensuration = readJson("icse/class-9/mathematics/chapters/mensuration.json");
  const question = mensuration.questions.find((item) => item.id === "icse-9-math-q-men-13");
  assert.ok(question, "the whitewashing-cost question must exist");
  assert.match(question.prompt, /Ignore door and window openings/);
  assert.match(question.explanation, /no door or window area is subtracted/);
});

test("ICSE IX trigonometry q03 states the acute-angle condition", () => {
  const trigonometry = readJson("icse/class-9/mathematics/chapters/trigonometry.json");
  const question = trigonometry.questions.find((item) => item.id === "icse-9-math-q-tan-03");
  assert.ok(question, "the tangent-to-sine MCQ must exist");
  assert.match(question.prompt, /θ is acute/);
});

test("ICSE IX trigonometry q05 states the acute-angle condition for cotangent", () => {
  const trigonometry = readJson("icse/class-9/mathematics/chapters/trigonometry.json");
  const question = trigonometry.questions.find((item) => item.id === "icse-9-math-q-tan-05");
  assert.ok(question, "the cosecant plus cotangent MCQ must exist");
  assert.match(question.prompt, /θ is acute/);
});

test("ICSE IX trigonometry q21 states the acute-angle condition for positive cotangent", () => {
  const trigonometry = readJson("icse/class-9/mathematics/chapters/trigonometry.json");
  const question = trigonometry.questions.find((item) => item.id === "icse-9-math-q-tan-21");
  assert.ok(question, "the cosecant-to-cotangent question must exist");
  assert.match(question.prompt, /θ is acute/);

});



test("ISC XII LPP q03 qualifies the feasible-region statement when non-empty", () => {
  const lpp = readJson("isc/class-12/mathematics/chapters/linear-programming.json");
  const question = lpp.questions.find((item) => item.id === "isc-12-maths-q-lp-03");
  assert.ok(question, "the feasible-region MCQ must exist");
  assert.match(question.prompt, /When non-empty/);
  assert.match(question.answer, /possibly unbounded/);
  assert.match(question.explanation, /feasible region is empty/);
});

test("ISC XII LPP q16 checks the feasible integer plan (4, 3)", () => {
  const lpp = readJson("isc/class-12/mathematics/chapters/linear-programming.json");
  const question = lpp.questions.find((item) => item.id === "isc-12-maths-q-lp-16");
  assert.ok(question, "the machine-hours optimisation question must exist");
  assert.match(question.answer, /x = 4, y = 3, giving profit ₹250/);
  assert.match(question.answer, /4 \+ 2\(3\) = 10 ≤ 12/);
  assert.match(question.explanation, /\(4, 3\) is feasible/);
});

test("ISC XII probability q19 states the independence assumption", () => {
  const probability = readJson("isc/class-12/mathematics/chapters/probability.json");
  const question = probability.questions.find((item) => item.id === "isc-12-maths-q-prob-19");
  assert.ok(question, "the truth-telling probability question must exist");
  assert.match(question.prompt, /Assuming their truth-telling events are independent/);
  assert.match(question.explanation, /Without independence/);
});
