import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getVerifiedSession } from "@/app/lib/server-auth";
import { getAdminDb } from "@/app/lib/firebase-admin";
import { normalizeStudentBotContext } from "@/lib/studentBotCurriculum.mjs";
import { getStudentBotQuestionPool, gradeStudentBotAnswers } from "@/lib/studentBotQuestionBanks.mjs";

export const runtime = "nodejs";
const MAX_QUESTIONS = 20;
const VALID_CONTEXTS = new Set([
  "cisce|icse-class-9|java","cisce|icse-class-10|java",
  "cisce|isc-class-11|java","cisce|isc-class-12|java",
  "cisce|isc-class-11|ai","cisce|isc-class-12|ai",
  "cbse|class-9|402","cbse|class-10|402",
  "cbse|class-11|083","cbse|class-12|083",
  "cbse|class-11|065","cbse|class-12|065",
  "cbse|class-11|843","cbse|class-12|843"
]);

async function getStudent(request) {
  const session = await getVerifiedSession(request);
  if (!session) return { response: NextResponse.json({ok:false,error:"Sign in to continue."},{status:401}) };
  const role = session.admin === true ? "admin" : session.role || "student";
  if (role !== "student") return { response: NextResponse.json({ok:false,error:"Student access only."},{status:403}) };
  return { session };
}

function classFromProfile(session) {
  const board=String(session.board||"").toLowerCase();
  const value=String(session.studentClass||session.class||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(board==="cbse"){
    const n=({ "9":9,"CLASS9":9,"10":10,"CLASS10":10,"11":11,"CLASS11":11,"12":12,"CLASS12":12 })[value];
    return n?{board:"cbse",classId:"class-"+n}:null;
  }
  if(board==="cisce"){
    const map={"9":"icse-class-9","IX":"icse-class-9","CLASS9":"icse-class-9","CLASSIX":"icse-class-9","10":"icse-class-10","X":"icse-class-10","CLASS10":"icse-class-10","CLASSX":"icse-class-10","11":"isc-class-11","XI":"isc-class-11","CLASS11":"isc-class-11","CLASSXI":"isc-class-11","12":"isc-class-12","XII":"isc-class-12","CLASS12":"isc-class-12","CLASSXII":"isc-class-12"};
    return map[value]?{board:"cisce",classId:map[value]}:null;
  }
  return null;
}

function resolveContext(session, raw) {
  const requested=normalizeStudentBotContext(raw);
  const profile=classFromProfile(session);
  if(!requested||!profile||requested.board!==profile.board||requested.classId!==profile.classId)return null;
  const key=[requested.board,requested.classId,requested.subjectId].join("|");
  return VALID_CONTEXTS.has(key)?requested:null;
}

function safeQuestion(q){return {id:String(q.id),question:q.question,options:q.options,marks:q.marks,type:q.type,topic:q.topic,code:q.code,passage:q.passage};}

export async function POST(request){
  let auth;
  try{auth=await getStudent(request);}catch(error){console.error("Bot attempt auth error:",error?.code||error?.name);return NextResponse.json({ok:false,error:"Session validation unavailable."},{status:503});}
  if(auth.response)return auth.response;

  let body;
  try{const raw=await request.text();if(new TextEncoder().encode(raw).byteLength>2048)throw new Error();body=JSON.parse(raw);}
  catch{return NextResponse.json({ok:false,error:"Invalid request body."},{status:400});}

  const context=resolveContext(auth.session,body?.context);
  if(!context)return NextResponse.json({ok:false,error:"Selected curriculum does not match your verified student profile or is not enabled."},{status:403});

  const pool=getStudentBotQuestionPool(context).filter(q=>q.question&&q.id);
  if(!pool.length)return NextResponse.json({ok:false,error:"No verified practice questions are available for this selection."},{status:404});
  const count=Math.min(Math.max(Number.isInteger(body?.count)?body.count:5,1),MAX_QUESTIONS,pool.length);
  const shuffled=[...pool];
  for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
  const questions=shuffled.slice(0,count);
  const db=getAdminDb();
  const ref=db.collection("users").doc(auth.session.uid).collection("studentBotAttempts").doc();
  const startedAtMs=Date.now();

  try{
    await ref.create({
      userId:auth.session.uid,context,questionIds:questions.map(q=>q.id),
      status:"in_progress",startedAtMs,createdAt:FieldValue.serverTimestamp(),
      questionCount:questions.length
    });
    return NextResponse.json({ok:true,attemptId:ref.id,questions:questions.map(safeQuestion),startedAtMs});
  }catch(error){console.error("Bot attempt creation failed:",error?.code||error?.name);return NextResponse.json({ok:false,error:"Unable to start practice right now."},{status:500});}
}
