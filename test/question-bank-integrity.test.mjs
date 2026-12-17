import assert from 'node:assert/strict';
import { register } from 'node:module';
import test from 'node:test';
import { readFileSync } from 'node:fs';

// The question-bank files use extensionless ESM imports (resolved by Next.js).
// Teach plain Node to resolve them so the real data can be tested directly.
register(
  'data:text/javascript,' +
    encodeURIComponent(`
export async function resolve(specifier, context, next) {
  try { return await next(specifier, context); }
  catch (error) {
    if (error.code === 'ERR_MODULE_NOT_FOUND' && /^\\.{1,2}\\//.test(specifier)) return next(specifier + '.js', context);
    throw error;
  }
}`),
  import.meta.url,
);

const { default: questionBank } = await import('../src/app/data/question-bank/index.js');

const LETTERS = ['A', 'B', 'C', 'D'];
const COLLECTIONS = [
  'mcqs', 'assertionReasons', 'trueFalse', 'fillBlanks', 'outputQuestions',
  'errorFinding', 'debuggingQuestions', 'programmingQuestions', 'caseBasedQuestions', 'vivaQuestions',
];
const EXPLAINED = [
  'mcqs', 'assertionReasons', 'trueFalse', 'fillBlanks', 'outputQuestions', 'errorFinding', 'debuggingQuestions',
];

const allQuestions = questionBank.chapters.flatMap((chapter) =>
  COLLECTIONS.flatMap((name) => (chapter[name] || []).map((question) => ({ name, question }))),
);
const allMcqs = questionBank.chapters.flatMap((chapter) => chapter.mcqs || []);
const isBlank = (value) => typeof value !== 'string' || value.trim() === '';

test('ISC supplemental datasets remain available but outside the ICSE Java route adapter', async () => {
  const supplemental = questionBank.getSupplementalQuestionSets();
  assert.ok(Array.isArray(supplemental.booleanAlgebraQuestions));
  assert.ok(supplemental.systemOfNumeration);
  assert.ok((supplemental.systemOfNumeration.mcqs || []).length > 0);

  const adapterSource = readFileSync(new URL('../src/lib/javaChapterQuestionBank.js', import.meta.url), 'utf8');
  assert.doesNotMatch(adapterSource, /"system-of-numeration":\s*\[/, 'ISC number systems must not be registered as ICSE Java route aliases');
});

test('ISC supplemental questions have unique ids and complete type-specific answer data', () => {
  const supplemental = questionBank.getSupplementalQuestionSets();
  const booleanQuestions = supplemental.booleanAlgebraQuestions;
  const numerationQuestions = [
    ...(supplemental.systemOfNumeration.mcqs || []),
    ...(supplemental.systemOfNumeration.outputQuestions || []),
  ];
  const questions = [
    ...booleanQuestions.map((question) => ({ source: 'Boolean Algebra', question })),
    ...numerationQuestions.map((question) => ({ source: 'System of Numeration', question })),
  ];

  const seen = new Set(allQuestions.map(({ question }) => question.id));
  for (const { source, question } of questions) {
    assert.ok(typeof question.id === 'string' && question.id.trim(), `${source}: question without an id`);
    assert.ok(!seen.has(question.id), `duplicate question id across banks: ${question.id}`);
    seen.add(question.id);
    assert.ok(typeof question.question === 'string' && question.question.trim(), `${question.id}: missing question text`);
    assert.ok(typeof question.answer === 'string' && question.answer.trim() || typeof question.correctAnswer === 'string' && question.correctAnswer.trim(), `${question.id}: missing answer key`);
    assert.ok(typeof question.explanation === 'string' && question.explanation.trim(), `${question.id}: missing explanation`);
    assert.ok(Number.isFinite(question.marks) && question.marks > 0, `${question.id}: marks must be positive`);

    if (question.type === 'mcq' || Array.isArray(question.options)) {
      assert.ok(Array.isArray(question.options) && question.options.length === 4, `${question.id}: MCQ must have four options`);
      if (question.correctAnswer) {
        assert.ok(LETTERS.includes(question.correctAnswer), `${question.id}: invalid correctAnswer ${question.correctAnswer}`);
        question.options.forEach((option, index) => {
          assert.ok(option.startsWith(`${LETTERS[index]}) `) || option.startsWith(`${LETTERS[index]})`), `${question.id}: option ${index} must be lettered ${LETTERS[index]}`);
        });
      } else {
        assert.ok(question.options.includes(question.answer), `${question.id}: answer must match one of its options`);
      }
    }
  }

  assert.equal(booleanQuestions.length, 6, 'Boolean Algebra supplemental question count changed; review intentionally');
  assert.equal(numerationQuestions.length, 20, 'System of Numeration supplemental question count changed; review intentionally');
});

test('every question id is unique', () => {
  const seen = new Set();
  for (const { question } of allQuestions) {
    assert.ok(question.id, 'question without an id');
    assert.ok(!seen.has(question.id), `duplicate id ${question.id}`);
    seen.add(question.id);
  }
});

test('every auto-graded or code question has an explanation', () => {
  const missing = allQuestions
    .filter(({ name, question }) => EXPLAINED.includes(name) && isBlank(question.explanation))
    .map(({ question }) => question.id);
  assert.deepEqual(missing, [], `questions without an explanation: ${missing.join(', ')}`);
});

test('every MCQ has four lettered options and a valid answer letter', () => {
  for (const mcq of allMcqs) {
    assert.equal(mcq.options.length, 4, `${mcq.id} must have four options`);
    mcq.options.forEach((option, index) => {
      assert.ok(option.startsWith(`${LETTERS[index]}) `), `${mcq.id} option ${index} must start with "${LETTERS[index]}) "`);
    });
    assert.ok(LETTERS.includes(mcq.correctAnswer), `${mcq.id} has invalid correctAnswer ${mcq.correctAnswer}`);
  }
});

test('MCQ correct answers are spread across A-D, so position gives nothing away', () => {
  const counts = Object.fromEntries(LETTERS.map((letter) => [letter, 0]));
  for (const mcq of allMcqs) counts[mcq.correctAnswer] += 1;
  for (const letter of LETTERS) {
    const share = counts[letter] / allMcqs.length;
    assert.ok(share >= 0.15 && share <= 0.35, `answer ${letter} is correct ${(share * 100).toFixed(0)}% of the time (${JSON.stringify(counts)})`);
  }
});

test('MCQs that refer to other options keep their option order', () => {
  const dependent = allMcqs.filter((mcq) => mcq.options.some((option) => /(all|none) of the (above|these)|both [A-D]\b/i.test(option)));
  for (const mcq of dependent) {
    const referencesLast = mcq.options.some((option) => /(all|none) of the (above|these)/i.test(option));
    if (referencesLast) {
      assert.match(mcq.options[3], /(all|none) of the (above|these)/i, `${mcq.id} must keep "All/None of the above" as option D`);
    }
  }
});

/** Count braces outside string/char literals and comments. */
function braceBalance(source) {
  let balance = 0;
  let state = "code";
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    const next = source[i + 1];

    if (state === "line-comment") {
      if (char === "\n") state = "code";
      continue;
    }
    if (state === "block-comment") {
      if (char === "*" && next === "/") { state = "code"; i += 1; }
      continue;
    }
    if (state === "string" || state === "char") {
      if (char === "\\") { i += 1; continue; }
      if ((state === "string" && char === '"') || (state === "char" && char === "'")) state = "code";
      continue;
    }
    if (state === "template") {
      if (char === "\\") { i += 1; continue; }
      if (char === "`") state = "code";
      // Template text is data: ignore its braces when scanning Java source.
      continue;
    }

    if (char === "/" && next === "/") { state = "line-comment"; i += 1; continue; }
    if (char === "/" && next === "*") { state = "block-comment"; i += 1; continue; }
    if (char === '"') { state = "string"; continue; }
    if (char === "'") { state = "char"; continue; }
    if (char === "`") { state = "template"; continue; }
    if (char === "{") balance += 1;
    if (char === "}") balance -= 1;
    if (balance < 0) return NaN;
  }
  return state === "code" || state === "line-comment" ? balance : NaN;
}

test('programming solutions have balanced braces', () => {
  const unbalanced = [];
  for (const chapter of questionBank.chapters) {
    for (const question of chapter.programmingQuestions || []) {
      if (typeof question.solution !== 'string') continue;
      if (braceBalance(question.solution) !== 0) unbalanced.push(question.id);
    }
  }
  assert.deepEqual(unbalanced, [], `unbalanced solutions: ${unbalanced.join(', ')}`);
});

test('regressions: answers corrected after running the code in Java', () => {
  const find = (id) => allQuestions.find(({ question }) => question.id === id)?.question;
  // "Mississippi" contains "iss" twice, so both are replaced.
  assert.equal(find('CH08-OUT-004').correctAnswer, 'Mppppippi');
  // 10 / 2 alone is not a valid statement; the question must print the result.
  assert.match(find('CH16-OUT-001').question, /System\.out\.println\(r\)/);
  // The sample output must match what the program prints.
  assert.match(find('CH09-PRQ-003').output, /^Emp101: Unknown, 0\.0/);
});
