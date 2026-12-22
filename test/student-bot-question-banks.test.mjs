import test from "node:test";
import assert from "node:assert/strict";
import { getStudentBotQuestionPool, gradeStudentBotAnswers } from "../src/lib/studentBotQuestionBanks.mjs";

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
