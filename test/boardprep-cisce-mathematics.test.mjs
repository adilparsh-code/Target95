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
