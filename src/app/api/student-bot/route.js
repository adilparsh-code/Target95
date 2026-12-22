import { NextResponse } from "next/server";
import { getVerifiedSession } from "@/app/lib/server-auth";
import { getAdminDb } from "@/app/lib/firebase-admin";
import { parseStudentBotCommand } from "@/lib/studentBotCommands.mjs";
import { normalizeStudentBotContext, getStudentBotSubjects, getStudentBotClassLabel } from "@/lib/studentBotCurriculum.mjs";
import { ISC_AI_2027 } from "@/app/data/iscArtificialIntelligence";
import { ISC_AI_883_PRACTICE } from "@/app/data/iscArtificialIntelligencePractice";

export const runtime = "nodejs";
const MAX_BODY_BYTES = 4096;
const MAX_MESSAGE_CHARS = 800;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 20;

async function requireStudent(request) {
  const session = await getVerifiedSession(request);
  if (!session) return { error: NextResponse.json({ ok:false, error:"Sign in to use Student Bot." }, {status:401}) };
  const role = session.admin === true ? "admin" : session.role || "student";
  if (role !== "student") return { error: NextResponse.json({ok:false,error:"Student Bot is available to student accounts only."},{status:403}) };
  return { session };
}

async function rateLimited(uid) {
  const db=getAdminDb();
  const ref=db.collection("users").doc(uid).collection("usage").doc("studentBot");
  return db.runTransaction(async tx=>{
    const now=Date.now(), snap=await tx.get(ref), data=snap.exists?snap.data():null;
    if(!data || now-Number(data.windowStart||0)>RATE_WINDOW_MS){tx.set(ref,{count:1,windowStart:now});return false;}
    if(Number(data.count||0)>=RATE_LIMIT)return true;
    tx.update(ref,{count:Number(data.count||0)+1});return false;
  });
}

function parseContext(raw) {
  return normalizeStudentBotContext(raw);
}

function getChapters(context) {
  if(context.board==="cisce" && context.subjectId==="ai" && context.classId.startsWith("isc-class-")) {
    const classNo=context.classId.endsWith("11")?11:12;
    return ISC_AI_2027.classes[classNo].theoryUnits.map(unit=>unit.title);
  }
  if(context.board==="cisce" && context.subjectId==="java" && context.classId.startsWith("icse-class-")) {
    return [
      "Introduction to Java","Variables and Data Types","Operators","Conditional Statements",
      "Loops","Methods","Arrays","Strings","Constructors","Encapsulation","Inheritance",
      "Polymorphism","Library Classes","Recursion","Searching and Sorting","Exception Handling",
      "Input and Output","Packages and Access Modifiers","Object-Oriented Programming","Disruptive Technologies"
    ];
  }
  return [];
}

function getPracticeBank(context) {
  if(context.board==="cisce" && context.subjectId==="ai" && context.classId.startsWith("isc-class-")) {
    return context.classId.endsWith("11")?ISC_AI_883_PRACTICE.classXI:ISC_AI_883_PRACTICE.classXII;
  }
  return [];
}

function getStudentProfileContext(session) {
  const board=String(session.board||"").toLowerCase();
  const studentClass=String(session.studentClass||session.class||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  const classId=board==="cisce"
    ? (["11","XI","CLASS11","CLASSXI"].includes(studentClass)?"isc-class-11":["12","XII","CLASS12","CLASSXII"].includes(studentClass)?"isc-class-12":["9","IX","CLASS9","CLASSIX"].includes(studentClass)?"icse-class-9":["10","X","CLASS10","CLASSX"].includes(studentClass)?"icse-class-10":"")
    : "";
  return {board,classId};
}

async function buildResponse({command,argument,context,session}) {
  const classLabel=getStudentBotClassLabel(context?.board,context?.classId);
  const subjects=getStudentBotSubjects(context?.board,context?.classId);

  if(command==="HELP") return {reply:parseStudentBotCommand("HELP").help || "Use HELP, SUBJECTS, CHAPTERS, EXPLAIN, QUIZ, PRACTICE, HINT, SOLUTION, MY PROGRESS or REVISION.",mode:"command"};
  if(command==="SUBJECTS") {
    if(!subjects.length)return {reply:"Your board/class is not selected or is not yet mapped. Please set your learning profile first.",mode:"command"};
    return {reply:`Subjects for ${classLabel}:\n${subjects.map(s=>`• ${s.label}`).join("\n")}`,mode:"command"};
  }
  if(command==="CHAPTERS") {
    const chapters=context?getChapters(context):[];
    return {reply:chapters.length?`Chapters for ${classLabel}:\n${chapters.map((c,i)=>`${i+1}. ${c}`).join("\n")}`:"No verified chapter list is connected to this subject/class yet.",mode:"command"};
  }
  if(command==="QUIZ"||command==="PRACTICE") {
    if(!context)return {reply:"Select your board, class and subject in your learning profile first.",mode:"command"};
    const bank=getPracticeBank(context);
    if(!bank.length)return {reply:"A verified question bank is not connected to this selected subject/class yet. I won't show questions from another curriculum.",mode:"command"};
    const questions=bank.slice(0,5).map(q=>({id:q.id,unit:q.unit,question:q.question,options:q.options||null,marks:q.marks,type:q.type}));
    return {reply:"Here is a 5-question practice set. Submit answers in the practice experience; answer keys are not included in this response.",mode:"practice",questions};
  }
  if(command==="MY PROGRESS") {
    const db=getAdminDb();
    const [results,attempts]=await Promise.all([
      db.collection("results").where("userId","==",session.uid).limit(100).get(),
      db.collection("users").doc(session.uid).collection("mockAttempts").where("status","==","submitted").limit(100).get()
    ]);
    const scored=results.docs.map(d=>d.data()).filter(d=>typeof d.percentage==="number");
    const avg=scored.length?Math.round(scored.reduce((s,d)=>s+d.percentage,0)/scored.length):0;
    return {reply:`Your saved progress:\nCompleted mock attempts: ${attempts.size}\nRecorded scored results: ${scored.length}\nAverage score: ${avg}%\nThis summary uses your own account records only.`,mode:"command"};
  }
  if(command==="REVISION") {
    const chapters=context?getChapters(context):[];
    if(!chapters.length)return {reply:"Choose a mapped board, class and subject to generate a syllabus-aligned revision plan.",mode:"command"};
    return {reply:`Revision plan for ${classLabel}:\n1. Revise the first 3 chapters and write key definitions.\n2. Practise examples and questions from the next 3 chapters.\n3. Revisit difficult topics and explain them aloud.\n4. Take a timed mixed practice set.\n5. Review mistakes and repeat weak areas.\n\nChapter scope:\n${chapters.join(", ")}`,mode:"command"};
  }
  if(command==="EXPLAIN"||command==="HINT"||command==="SOLUTION") {
    return {reply:argument,mode:"ai",intent:command.toLowerCase()};
  }
  return {reply:argument,mode:"message"};
}

export async function POST(request) {
  let auth;
  try { auth=await requireStudent(request); }
  catch(error) {
    console.error("Student Bot session validation failed:",{name:error?.name||"Error",code:error?.code||null});
    return NextResponse.json({ok:false,error:"Session validation is temporarily unavailable."},{status:503});
  }
  if(auth.error)return auth.error;

  const length=Number(request.headers.get("content-length")||0);
  if(length>MAX_BODY_BYTES)return NextResponse.json({ok:false,error:"Request is too large."},{status:413});
  let body;
  try { const raw=await request.text(); if(new TextEncoder().encode(raw).length>MAX_BODY_BYTES)throw new RangeError(); body=JSON.parse(raw); }
  catch { return NextResponse.json({ok:false,error:"Invalid or oversized JSON body."},{status:400}); }
  if(!body||typeof body!=="object"||Array.isArray(body)||typeof body.message!=="string"||body.message.trim().length===0||body.message.length>MAX_MESSAGE_CHARS)
    return NextResponse.json({ok:false,error:"Enter a message of up to 800 characters."},{status:400});

  try { if(await rateLimited(auth.session.uid))return NextResponse.json({ok:false,error:"Please wait a minute before sending more messages."},{status:429}); }
  catch(error){console.error("Student Bot rate limit failed:",{code:error?.code||null});return NextResponse.json({ok:false,error:"Student Bot is temporarily unavailable."},{status:503});}

  const parsed=parseStudentBotCommand(body.message);
  const requested=parseContext(body.context);
  const profile=getStudentProfileContext(auth.session);
  const context=requested || (profile.classId ? null : null);
  if(requested && (!profile.classId || profile.board!==requested.board || profile.classId!==requested.classId)) {
    return NextResponse.json({ok:false,error:"The selected board/class does not match your verified student profile."},{status:403});
  }
  const command=parsed.kind==="command"?parsed.command:null;
  const result=parsed.kind==="unknown_command"||parsed.kind==="missing_argument"
    ? {reply:parsed.text,mode:"command"}
    : await buildResponse({command,argument:parsed.argument||parsed.text||"",context,session:auth.session});

  if(result.mode==="ai") {
    const {reply,intent}=result;
    return NextResponse.json({ok:true,mode:"ai",intent,prompt:intent==="hint"?`Give a hint only; do not reveal the final answer. Topic/question: ${reply}`:intent==="solution"?`Give a clear, step-by-step worked solution for this question: ${reply}`:`Explain this topic in simple, exam-oriented language: ${reply}`,context});
  }
  return NextResponse.json({ok:true,mode:result.mode,reply:result.reply,questions:result.questions||[]});
}
