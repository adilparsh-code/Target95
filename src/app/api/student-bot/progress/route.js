import { NextResponse } from "next/server";
import { getVerifiedSession } from "@/app/lib/server-auth";
import { getAdminDb } from "@/app/lib/firebase-admin";

export const runtime = "nodejs";

export async function GET(request){
  let session;
  try{session=await getVerifiedSession(request);}
  catch(error){console.error("Bot progress session failure:",error?.code||error?.name);return NextResponse.json({ok:false,error:"Session validation unavailable."},{status:503});}
  if(!session)return NextResponse.json({ok:false,error:"Sign in to view progress."},{status:401});
  const role=session.admin===true?"admin":session.role||"student";
  if(role!=="student")return NextResponse.json({ok:false,error:"Student access only."},{status:403});

  const db=getAdminDb(),uid=session.uid;
  try{
    const [summary,results,attempts]=await Promise.all([
      db.collection("users").doc(uid).collection("studentBotProgress").doc("summary").get(),
      db.collection("users").doc(uid).collection("studentBotResults").orderBy("completedAt","desc").limit(10).get(),
      db.collection("users").doc(uid).collection("studentBotAttempts").where("status","==","in_progress").limit(10).get()
    ]);
    const totals=summary.exists?summary.data():{
      attempts:0,questionsAnswered:0,correctAnswers:0,totalMarks:0,marksObtained:0
    };
    const recent=results.docs.map(doc=>{
      const data=doc.data();
      return {id:doc.id,board:data.board,classId:data.classId,subjectId:data.subjectId,totalQuestions:data.totalQuestions,correctCount:data.correctCount,percentage:data.percentage,completedAt:data.completedAt};
    });
    const accuracy=Number(totals.questionsAnswered)>0?Math.round((Number(totals.correctAnswers||0)/Number(totals.questionsAnswered))*100):0;
    const percentage=Number(totals.totalMarks)>0?Math.round((Number(totals.marksObtained||0)/Number(totals.totalMarks))*100):0;
    return NextResponse.json({ok:true,progress:{attempts:Number(totals.attempts||0),questionsAnswered:Number(totals.questionsAnswered||0),correctAnswers:Number(totals.correctAnswers||0),accuracy,marksObtained:Number(totals.marksObtained||0),totalMarks:Number(totals.totalMarks||0),overallPercentage:percentage,pendingAttempts:attempts.size,recent}});
  }catch(error){console.error("Bot progress read failed:",{code:error?.code||null,name:error?.name||"Error"});return NextResponse.json({ok:false,error:"Unable to read progress right now."},{status:500});}
}
