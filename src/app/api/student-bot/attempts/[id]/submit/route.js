import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/app/lib/firebase-admin";
import { getVerifiedStudent } from "../../../_helpers";
import { gradeStudentBotAnswers, getStudentBotPrivateQuestion } from "@/lib/studentBotQuestionBanks.mjs";

export const runtime = "nodejs";
const ATTEMPT_ID=/^[A-Za-z0-9]{10,40}$/;
const MAX_BODY_BYTES=16_384;

export async function POST(request,{params}){
  let auth;
  try{auth=await getVerifiedStudent(request);}
  catch(error){console.error("Bot submit session failure:",error?.code||error?.name);return NextResponse.json({ok:false,error:"Session validation unavailable."},{status:503});}
  if(auth.response)return auth.response;
  const session=auth.session;

  const {id}=await params;
  if(!ATTEMPT_ID.test(String(id||"")))return NextResponse.json({ok:false,error:"Invalid attempt id."},{status:400});
  let body;
  try{const raw=await request.text();if(new TextEncoder().encode(raw).byteLength>MAX_BODY_BYTES)throw new Error();body=JSON.parse(raw);}
  catch{return NextResponse.json({ok:false,error:"Invalid request body."},{status:400});}
  if(!body||typeof body!=="object"||Array.isArray(body)||!body.answers||typeof body.answers!=="object"||Array.isArray(body.answers))
    return NextResponse.json({ok:false,error:"Answers must be an object."},{status:400});
  const answerEntries=Object.entries(body.answers);
  if(answerEntries.length>20 || answerEntries.some(([,value])=>typeof value!=="string" || value.length>5000))
    return NextResponse.json({ok:false,error:"Answers exceed the permitted count or field length."},{status:400});

  const db=getAdminDb();
  const attemptRef=db.collection("users").doc(session.uid).collection("studentBotAttempts").doc(id);
  try{
    const result=await db.runTransaction(async tx=>{
      const snap=await tx.get(attemptRef);
      if(!snap.exists)return {status:404,error:"Practice attempt not found."};
      const attempt=snap.data();
      if(attempt.userId!==session.uid)return {status:404,error:"Practice attempt not found."};
      if(attempt.status!=="in_progress")return {status:409,error:"This practice attempt was already submitted."};
      if(!Array.isArray(attempt.questionIds)||attempt.questionIds.length===0||attempt.questionIds.length>20)
        return {status:409,error:"Stored practice attempt is invalid."};

      const allowed=new Set(attempt.questionIds.map(String));
      const answers={};
      for(const [questionId,value] of answerEntries){
        if(!allowed.has(questionId)) return {status:400,error:"An answer references a question outside this attempt."};
        answers[questionId]=value;
      }
      const questions=attempt.questionIds.map(questionId=>getStudentBotPrivateQuestion(attempt.context,String(questionId)));
      if(questions.some(q=>!q))return {status:409,error:"A question in this attempt is no longer available."};
      const publicQuestions=questions.map(q=>({id:String(q.id),question:q.question,options:q.options||[],marks:q.marks||1,type:q.type||q.questionType||"short-answer"}));
      const graded=gradeStudentBotAnswers(attempt.context,publicQuestions,answers);
      const durationSeconds=Math.max(0,Math.round((Date.now()-Number(attempt.startedAtMs||Date.now()))/1000));
      const completedAt=new Date().toISOString();
      const resultRef=db.collection("users").doc(session.uid).collection("studentBotResults").doc(id);
      const historyRef=db.collection("users").doc(session.uid).collection("studentBotProgress").doc("summary");
      const resultDoc={
        userId:session.uid,attemptId:id,source:"student-bot-server-graded",
        board:attempt.context.board,classId:attempt.context.classId,subjectId:attempt.context.subjectId,
        ...graded,durationSeconds,completedAt,
        review:graded.review
      };
      const previous=await tx.get(historyRef);
      const old=previous.exists?previous.data():{};
      tx.create(resultRef,{...resultDoc,createdAt:FieldValue.serverTimestamp()});
      tx.update(attemptRef,{status:"submitted",submittedAt:FieldValue.serverTimestamp(),resultId:id});
      tx.set(historyRef,{
        userId:session.uid,attempts:Number(old.attempts||0)+1,
        questionsPresented:Number(old.questionsPresented||0)+graded.totalQuestions,
        questionsAnswered:Number(old.questionsAnswered||0)+(graded.totalQuestions-graded.unansweredCount),
        unansweredQuestions:Number(old.unansweredQuestions||0)+graded.unansweredCount,
        correctAnswers:Number(old.correctAnswers||0)+graded.correctCount,
        totalMarks:Number(old.totalMarks||0)+graded.totalMarks,
        marksObtained:Number(old.marksObtained||0)+graded.marksObtained,
        lastAttemptAt:completedAt,lastContext:attempt.context,
        updatedAt:FieldValue.serverTimestamp()
      },{merge:true});
      return {status:200,result:{...resultDoc,id}};
    });
    if(result.status!==200)return NextResponse.json({ok:false,error:result.error},{status:result.status});
    return NextResponse.json({ok:true,result:result.result});
  }catch(error){console.error("Bot attempt grading failed:",{code:error?.code||null,name:error?.name||"Error"});return NextResponse.json({ok:false,error:"Unable to grade this practice attempt."},{status:500});}
}
