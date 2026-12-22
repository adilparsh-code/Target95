import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/app/lib/firebase-admin";
import { getVerifiedStudent, resolveVerifiedStudentContext, isStudentBotAttemptRateLimited } from "../_helpers";
import { getStudentBotQuestionPool } from "@/lib/studentBotQuestionBanks.mjs";

export const runtime = "nodejs";
const MAX_QUESTIONS = 20;

function safeQuestion(q){return {id:String(q.id),question:q.question,options:q.options,marks:q.marks,type:q.type,topic:q.topic,code:q.code,passage:q.passage};}

export async function POST(request){
  let auth;
  try{auth=await getVerifiedStudent(request);}catch(error){console.error("Bot attempt auth error:",error?.code||error?.name);return NextResponse.json({ok:false,error:"Session validation unavailable."},{status:503});}
  if(auth.response)return auth.response;
  try {
    if (await isStudentBotAttemptRateLimited(auth.session.uid)) {
      return NextResponse.json({ok:false,error:"You have started too many practice attempts. Please wait a minute."},{status:429});
    }
  } catch (error) {
    console.error("Bot attempt rate limit failed:",error?.code||error?.name);
    return NextResponse.json({ok:false,error:"Practice is temporarily unavailable."},{status:503});
  }

  let body;
  try{const raw=await request.text();if(new TextEncoder().encode(raw).byteLength>2048)throw new Error();body=JSON.parse(raw);}
  catch{return NextResponse.json({ok:false,error:"Invalid request body."},{status:400});}

  const context=resolveVerifiedStudentContext(auth.profile,body?.context);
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
