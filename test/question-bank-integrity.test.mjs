import assert from 'node:assert/strict';
import { register } from 'node:module';
import test from 'node:test';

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
const supplemental = questionBank.getSupplementalQuestionSets();
const supplementalQuestions = [
  ...supplemental.booleanAlgebraQuestions,
  ...(supplemental.systemOfNumeration.mcqs || []),
  ...(supplemental.systemOfNumeration.outputQuestions || []),
];
const allBankQuestions = [...allQuestions.map(({ question }) => question), ...supplementalQuestions];

const isBlank = (value) => typeof value !== 'string' || value.trim() === '';


test('supplemental ISC question sets are exposed and their ids are unique', () => {
  assert.ok(Array.isArray(supplemental.booleanAlgebraQuestions));
  assert.ok(supplemental.systemOfNumeration);
  const ids = allBankQuestions.map((question) => question.id);
  assert.ok(ids.every(Boolean), 'every canonical and supplemental question has an id');
  assert.equal(new Set(ids).size, ids.length, 'question ids must be unique across canonical and supplemental sets');
});

test('supplemental ISC questions have non-empty prompts, answers and explanations', () => {
  for (const question of supplementalQuestions) {
    assert.ok(typeof question.question === 'string' && question.question.trim(), `${question.id} prompt is missing`);
    const answer = question.correctAnswer ?? question.answer;
    assert.ok(typeof answer === 'string' && answer.trim(), `${question.id} answer is missing`);
    assert.ok(typeof question.explanation === 'string' && question.explanation.trim(), `${question.id} explanation is missing`);
  }
});

test('supplemental ISC number-system MCQs have four options and a valid answer', () => {
  for (const mcq of supplemental.systemOfNumeration.mcqs || []) {
    assert.equal(mcq.options.length, 4, `${mcq.id} must have four options`);
    mcq.options.forEach((option, index) => {
      assert.ok(option.startsWith(`${LETTERS[index]}) `), `${mcq.id} option ${index} must be labelled ${LETTERS[index]}`);
    });
    assert.ok(LETTERS.includes(mcq.correctAnswer), `${mcq.id} has invalid answer key`);
  }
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
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (char === '/' && source[i + 1] === '/') { while (i < source.length && source[i] !== '\n') i += 1; continue; }
    if (char === '/' && source[i + 1] === '*') { i = source.indexOf('*/', i + 2); if (i < 0) return NaN; i += 1; continue; }
    if (char === '"' || char === "'") {
      i += 1;
      while (i < source.length && source[i] !== char) { if (source[i] === '\\') i += 1; i += 1; }
      continue;
    }
    if (char === '{') balance += 1;
    if (char === '}') balance -= 1;
  }
  return balance;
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

test('ISC supplemental datasets are excluded from the canonical ICSE Java route adapter', async () => {
  const { chapterQuestionBankBySlug } = await import('../src/lib/javaChapterQuestionBank.js');
  assert.equal(Object.hasOwn(chapterQuestionBankBySlug, 'system-of-numeration'), false);
  assert.ok(questionBank.getSupplementalQuestionSets().systemOfNumeration);
});

test('Chapter 19 and 20 programming examples include complete executable solutions', () => {
  const chapter19 = questionBank.getChapterBySlug('oop-concepts');
  const chapter20 = questionBank.getChapterBySlug('disruptive-technologies');
  for (const question of [...(chapter19.programmingQuestions || []), ...(chapter20.programmingQuestions || [])]) {
    assert.ok(typeof question.solution === 'string' && question.solution.includes('public static void main'), `${question.id} must include a runnable main method`);
    assert.equal(braceBalance(question.solution), 0, `${question.id} must have balanced braces`);
    assert.ok(question.output, `${question.id} must document sample output`);
  }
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
