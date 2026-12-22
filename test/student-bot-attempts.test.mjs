import test from "node:test";
import assert from "node:assert/strict";
import { normalizeAttemptConfig, buildMockTestPool, selectAttemptQuestionIds, gradeAttempt, sanitizeAnswers } from "../src/lib/mocktestAttempts.js";
import { normalizeStudentBotContext, getStudentBotBoardClassFromProfile, normalizeVerifiedStudentBotContext } from "../src/lib/studentBotCurriculum.mjs";

function makeConfig(board, classNumber, subjectCode, category) {
  return normalizeAttemptConfig({ board, classNumber, subjectCode, category, difficulty:"all", type:"mixed", count:5, duration:30, mode:"practice" });
}

test("ICSE/ISC Java pools are separated by class and category",()=>{
 const icse9=buildMockTestPool(makeConfig("ICSE",9,"","icse-class-9"));
 const icse10=buildMockTestPool(makeConfig("ICSE",10,"","icse-class-10"));
 const isc11=buildMockTestPool(makeConfig("ISC",11,"","isc-class-11"));
 const isc12=buildMockTestPool(makeConfig("ISC",12,"","isc-class-12"));
 assert.ok(icse9.length>0);assert.ok(icse10.length>0);assert.ok(isc11.length>0);assert.ok(isc12.length>0);
 assert.ok(icse9.every(q=>q.category==="icse-class-9"));assert.ok(icse10.every(q=>q.category==="icse-class-10"));
 assert.ok(isc11.every(q=>q.category==="isc-class-11"));assert.ok(isc12.every(q=>q.category==="isc-class-12"));
});

test("CBSE practice pools require a valid subject code",()=>{
 const cs=buildMockTestPool(makeConfig("CBSE",11,"083","cbse-class-11"));
 const ip=buildMockTestPool(makeConfig("CBSE",11,"065","cbse-class-11"));
 assert.ok(cs.length>0);assert.ok(ip.length>0);
 assert.ok(cs.every(q=>String(q.subjectCode)==="083"));assert.ok(ip.every(q=>String(q.subjectCode)==="065"));
 assert.equal(buildMockTestPool(makeConfig("CBSE",11,"","cbse-class-11")).length,0);
});

test("server grade ignores injected identity and score properties",()=>{
 const config=makeConfig("ISC",11,"","isc-class-11");
 const pool=buildMockTestPool(config);const ids=selectAttemptQuestionIds(config,()=>0.4);
 assert.ok(ids.length>0);
 const answers=Object.fromEntries(ids.map(id=>[id,String(pool.find(q=>String(q.id)===id).answer)]));
 const safe=sanitizeAnswers(ids,{...answers,score:"1000",userId:"victim",role:"admin"});
 assert.deepEqual(Object.keys(safe).sort(),ids.slice().sort());
 const graded=gradeAttempt({config,questionIds:ids,startedAtMs:Date.now()},safe);
 assert.equal(graded.percentage,100);assert.equal(graded.review.length,ids.length);
});

test("student curriculum context rejects unknown board/class/subject combinations",()=>{
 assert.equal(normalizeStudentBotContext({board:"cisce",classId:"isc-class-11",subjectId:"ai"}).subjectId,"ai");
 assert.equal(normalizeStudentBotContext({board:"cbse",classId:"class-11",subjectId:"065"}).subjectId,"065");
 assert.equal(normalizeStudentBotContext({board:"cisce",classId:"icse-class-9",subjectId:"ai"}),null);
});

test("stored ICSE, ISC and CBSE profiles normalize to their own board and class", () => {
  assert.deepEqual(getStudentBotBoardClassFromProfile({board:"ICSE",studentClass:"Class 10"}), {board:"cisce",classId:"icse-class-10"});
  assert.deepEqual(getStudentBotBoardClassFromProfile({board:"ISC",studentClass:"XI"}), {board:"cisce",classId:"isc-class-11"});
  assert.deepEqual(getStudentBotBoardClassFromProfile({board:"CBSE",class:"Class 12"}), {board:"cbse",classId:"class-12"});
  assert.equal(getStudentBotBoardClassFromProfile({board:"ICSE",studentClass:"XI"}), null);
});

test("verified student context rejects a client-selected different class or unsupported subject", () => {
  const profile = {board:"ICSE",studentClass:"Class 10"};
  assert.deepEqual(normalizeVerifiedStudentBotContext(profile,{board:"cisce",classId:"icse-class-10",subjectId:"java"}), {board:"cisce",classId:"icse-class-10",subjectId:"java"});
  assert.equal(normalizeVerifiedStudentBotContext(profile,{board:"cisce",classId:"icse-class-9",subjectId:"java"}),null);
  assert.equal(normalizeVerifiedStudentBotContext(profile,{board:"cisce",classId:"icse-class-10",subjectId:"ai"}),null);
});
