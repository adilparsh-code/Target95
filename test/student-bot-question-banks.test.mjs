import test from "node:test";
import assert from "node:assert/strict";
import { getStudentBotQuestionPool, getStudentBotPrivateQuestion, gradeStudentBotAnswers } from "../src/lib/studentBotQuestionBanks.mjs";

const contexts = [
  { board:"cisce", classId:"icse-class-9", subjectId:"java" },
  { board:"cisce", classId:"icse-class-10", subjectId:"java" },
  { board:"cisce", classId:"isc-class-11", subjectId:"java" },
  { board:"cisce", classId:"isc-class-12", subjectId:"java" },
  { board:"cisce", classId:"isc-class-11", subjectId:"ai" },
  { board:"cisce", classId:"isc-class-12", subjectId:"ai" },
  { board:"cbse", classId:"class-9", subjectId:"402" },
  { board:"cbse", classId:"class-10", subjectId:"402" },
  { board:"cbse", classId:"class-11", subjectId:"083" },
  { board:"cbse", classId:"class-11", subjectId:"065" },
  { board:"cbse", classId:"class-12", subjectId:"083" },
  { board:"cbse", classId:"class-12", subjectId:"065" },
  { board:"cbse", classId:"class-11", subjectId:"802" },
  { board:"cbse", classId:"class-12", subjectId:"802" },
];

test("each configured curriculum resolves only its tagged question source",()=>{
  for(const context of contexts){
    const bank=getStudentBotQuestionPool(context);
    assert.ok(bank.length>0, JSON.stringify(context));
    assert.ok(bank.every(q=>q.id&&q.question), JSON.stringify(context));
    assert.ok(bank.every(q=>!Object.hasOwn(q,"answer")&&!Object.hasOwn(q,"correctAnswer")&&!Object.hasOwn(q,"explanation")), "public projection must omit keys");
    assert.ok(bank.every(q => {
      const privateQuestion = getStudentBotPrivateQuestion(context, String(q.id));
      const key = privateQuestion?.correctAnswer ?? privateQuestion?.answer;
      return typeof key === "string" ? key.trim().length > 0 : Number.isFinite(key);
    }), "every delivered question must have a non-empty server-side grading key");
    assert.ok(bank.every(q => {
      const privateQuestion = getStudentBotPrivateQuestion(context, String(q.id));
      const type = String(privateQuestion?.type || privateQuestion?.questionType || "").toLowerCase();
      return ["mcq", "output", "true-false", "assertion-reason"].includes(type);
    }), "only objectively scorable question types may be delivered as auto-graded practice");
  }
});

test("scoring returns marks-based results and never accepts client score fields",()=>{
 const context=contexts.find(c=>c.board==="cisce"&&c.classId==="isc-class-11"&&c.subjectId==="ai");
 const bank=getStudentBotQuestionPool(context).slice(0,3);
 const answers=Object.fromEntries(bank.map(q=>[q.id,""]));
 const grade=gradeStudentBotAnswers(context,bank,{...answers,score:"100",percentage:"100",userId:"attacker"});
 assert.equal(grade.totalQuestions,3);
 assert.equal(grade.correctCount,0);
 assert.ok(grade.percentage===0);
});

test("wrong board/class combinations return no question pool",()=>{
 assert.deepEqual(getStudentBotQuestionPool({board:"cbse",classId:"isc-class-11",subjectId:"843"}),[]);
 assert.deepEqual(getStudentBotQuestionPool({board:"cbse",classId:"isc-class-11",subjectId:"083"}),[]);
 assert.deepEqual(getStudentBotQuestionPool({board:"cisce",classId:"icse-class-9",subjectId:"843"}),[]);
});

test("descriptive answers require teacher review and do not receive heuristic marks", () => {
  const context = contexts.find((item) => item.board === "cisce" && item.classId === "isc-class-11" && item.subjectId === "ai");
  const question = getStudentBotQuestionPool(context).find((item) => {
    const source = getStudentBotPrivateQuestion(context, String(item.id));
    return source && !["mcq", "output", "true-false", "assertion-reason"].includes(String(source.type || source.questionType || "").toLowerCase());
  });
  assert.ok(question, "expected a descriptive ISC AI question");
  const source = getStudentBotPrivateQuestion(context, String(question.id));
  const grade = gradeStudentBotAnswers(context, [question], { [question.id]: String(source.answer) });
  assert.equal(grade.teacherReviewCount, 1);
  assert.equal(grade.autoScoredCount, 0);
  assert.equal(grade.review[0].scoringStatus, "teacher_review_required");
  assert.equal(grade.review[0].isCorrect, null);
  assert.equal(grade.marksObtained, 0);
});

test("server grading awards the stored key and records wrong and unanswered answers", () => {
  const context = contexts.find((item) => item.board === "cbse" && item.classId === "class-11" && item.subjectId === "083");
  const question = getStudentBotQuestionPool(context).find((item) => {
    const source = getStudentBotPrivateQuestion(context, String(item.id));
    return source && (source.answer || source.correctAnswer);
  });
  assert.ok(question, "expected at least one CBSE CS question with a stored answer key");
  const source = getStudentBotPrivateQuestion(context, String(question.id));
  const key = String(source.correctAnswer ?? source.answer);
  const correct = gradeStudentBotAnswers(context, [question], { [question.id]: key });
  assert.equal(correct.correctCount, 1);
  assert.equal(correct.percentage, 100);
  const wrong = gradeStudentBotAnswers(context, [question], { [question.id]: "definitely-not-the-answer" });
  assert.equal(wrong.wrongCount, 1);
  assert.equal(wrong.marksObtained, 0);
  const blank = gradeStudentBotAnswers(context, [question], {});
  assert.equal(blank.unansweredCount, 1);
  assert.equal(blank.accuracy, 0);
});

test("questions without a grading key are not exposed for auto-scored practice", () => {
  for (const context of contexts) {
    const bank = getStudentBotQuestionPool(context);
    for (const question of bank) {
      assert.ok(getStudentBotPrivateQuestion(context, String(question.id)), "every public question must resolve to a gradable private question");
    }
  }
});
