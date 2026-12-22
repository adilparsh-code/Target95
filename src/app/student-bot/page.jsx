"use client";

import React,{useMemo,useState} from "react";
import {useRouter} from "next/navigation";
import ProtectedRoute from "@/app/components/ProtectedRoute";
import {useAuth} from "@/context/AuthContext";
import {usePersonalization} from "@/app/hooks/usePersonalization";
import {getSubjectsForBoardClass} from "@/app/lib/curriculumLauncher";

const COMMANDS=["HELP","SUBJECTS","CHAPTERS","QUIZ","PRACTICE","MY PROGRESS","REVISION"];
const explainIntent=(text)=>/^(?:\\/)?(EXPLAIN|HINT|SOLUTION)\\b\\s+(.+)$/i.exec(text.trim());

function StudentBotContent(){
 const router=useRouter(),{user}=useAuth(),personalization=usePersonalization();
 const {board,class:selectedClass,subject,isHydrated}=personalization;
 const [messages,setMessages]=useState([]),[input,setInput]=useState(""),[loading,setLoading]=useState(false),[error,setError]=useState(""),[quiz,setQuiz]=useState(null);
 const subjects=useMemo(()=>board&&selectedClass?.id?getSubjectsForBoardClass(board,selectedClass.id):[],[board,selectedClass]);
 const activeSubject=subjects.find(s=>s.id===subject);
 const context=useMemo(()=>({board,classId:selectedClass?.id||"",subjectId:subject||""}),[board,selectedClass,subject]);
 const addMessage=(role,content)=>setMessages(prev=>[...prev,{id:Date.now()+"-"+prev.length,role,content}]);

 async function askAI(prompt,intent="explain"){
  const response=await fetch("/api/ai-tutor",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({question:intent==="hint"?"Give a hint only; do not reveal the final answer. "+prompt:intent==="solution"?"Give a step-by-step worked solution. "+prompt:prompt,subject:activeSubject?.label||"Computer Science",chapter:"",difficulty:"",questionType:""})});
  const payload=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(payload.error||"AI Tutor is unavailable.");
  return payload.response;
 }
 async function send(text){
  const value=String(text||input).trim();if(!value||loading)return;
  setInput("");setError("");addMessage("user",value);setLoading(true);setQuiz(null);
  try{
   const intent=explainIntent(value);
   if(intent){addMessage("assistant",await askAI(intent[2],intent[1].toLowerCase()));}
   else if(!value.startsWith("/")&&!/^(HELP|SUBJECTS|CHAPTERS|QUIZ|PRACTICE|MY\\s+PROGRESS|REVISION)\\b/i.test(value)){addMessage("assistant",await askAI(value));}
   else{
    const response=await fetch("/api/student-bot",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({message:value,context})});
    const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(payload.error||"Student Bot request failed.");
    if(payload.mode==="ai")addMessage("assistant",await askAI(payload.prompt,"explain"));
    else{addMessage("assistant",payload.reply||"Done.");if(payload.questions?.length)setQuiz({questions:payload.questions,answers:{}});}
   }
  }catch(e){setError(e.message||"Something went wrong.");}finally{setLoading(false);}
 }
 function chooseClass(id){
  const choices=board==="cisce"?[{id:"icse-class-9",label:"IX",title:"ICSE Class 9"},{id:"icse-class-10",label:"X",title:"ICSE Class 10"},{id:"isc-class-11",label:"XI",title:"ISC Class 11"},{id:"isc-class-12",label:"XII",title:"ISC Class 12"}]:[{id:"class-9",label:"IX",title:"CBSE Class 9"},{id:"class-10",label:"X",title:"CBSE Class 10"},{id:"class-11",label:"XI",title:"CBSE Class 11"},{id:"class-12",label:"XII",title:"CBSE Class 12"}];
  const cls=choices.find(x=>x.id===id);if(cls)personalization.setClass(cls);
 }
 const submit=async e=>{e.preventDefault();await send(input);};
 const updateAnswer=(id,value)=>setQuiz(q=>({...q,answers:{...q.answers,[id]:value}}));
 return <main className="min-h-screen bg-slate-950 text-white">
  <header className="border-b border-slate-800 bg-slate-900 px-4 py-4"><div className="mx-auto flex max-w-6xl items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Target95</p><h1 className="text-xl font-black sm:text-2xl">Student Bot</h1><p className="text-xs text-slate-400">Commands + AI conversational tutor</p></div><button onClick={()=>router.push("/dashboard")} className="rounded-lg border border-slate-700 px-3 py-2 text-sm">Dashboard</button></div></header>
  <div className="mx-auto grid max-w-6xl gap-4 p-4 lg:grid-cols-[280px_1fr]">
   <aside className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-4">
    <h2 className="font-bold">Learning profile</h2>
    <label className="block text-xs text-slate-400">Board<select value={board||""} onChange={e=>personalization.setBoard(e.target.value||null)} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm"><option value="">Select board</option><option value="cisce">CISCE (ICSE / ISC)</option><option value="cbse">CBSE</option></select></label>
    <label className="block text-xs text-slate-400">Class<select value={selectedClass?.id||""} onChange={e=>chooseClass(e.target.value)} disabled={!board} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm"><option value="">Select class</option>{(board==="cisce"?[{id:"icse-class-9",title:"ICSE IX"},{id:"icse-class-10",title:"ICSE X"},{id:"isc-class-11",title:"ISC XI"},{id:"isc-class-12",title:"ISC XII"}]:[{id:"class-9",title:"CBSE IX"},{id:"class-10",title:"CBSE X"},{id:"class-11",title:"CBSE XI"},{id:"class-12",title:"CBSE XII"}]).map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select></label>
    <label className="block text-xs text-slate-400">Subject<select value={subject||""} onChange={e=>personalization.setSubject(e.target.value)} disabled={!subjects.length} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm"><option value="">Select subject</option>{subjects.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select></label>
    <p className="rounded-lg bg-slate-950 p-3 text-xs text-slate-400">{isHydrated?(activeSubject?activeSubject.label:"Set your board, class and subject"):"Loading profile…"}{user?.fullName?" · "+user.fullName:""}</p>
    <h3 className="text-sm font-bold">Quick commands</h3><div className="flex flex-wrap gap-2">{COMMANDS.map(c=><button key={c} onClick={()=>send(c)} disabled={loading} className="rounded-full border border-slate-700 px-3 py-1.5 text-xs hover:border-cyan-400">{c}</button>)}</div>
    <button onClick={()=>{setMessages([]);setQuiz(null);setError("");}} className="w-full rounded-lg border border-slate-700 px-3 py-2 text-sm">New conversation</button>
   </aside>
   <section className="flex min-h-[70vh] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
    <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
     {!messages.length&&<div className="mx-auto flex min-h-[48vh] max-w-xl flex-col items-center justify-center text-center"><div className="mb-4 rounded-2xl bg-cyan-400/10 p-4 text-3xl">✦</div><h2 className="text-2xl font-black">How can I help you learn?</h2><p className="mt-2 text-sm text-slate-400">Ask naturally, or use HELP, QUIZ, CHAPTERS and MY PROGRESS. Try “Explain loops in Java”.</p><div className="mt-5 grid w-full gap-2 sm:grid-cols-2">{["Explain arrays with an example","/HINT What is inheritance?","/CHAPTERS","/MY PROGRESS"].map(s=><button key={s} onClick={()=>send(s)} className="rounded-xl border border-slate-700 p-3 text-left text-sm hover:border-cyan-400">{s}</button>)}</div></div>}
     {messages.map(m=><div key={m.id} className={m.role==="user"?"ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-cyan-700 px-4 py-3 text-sm":"mr-auto max-w-[95%] rounded-2xl rounded-bl-sm border border-slate-700 bg-slate-950 px-4 py-3 text-sm"}>{m.role==="assistant"&&typeof m.content==="object"?<div className="space-y-3"><p className="font-semibold text-cyan-300">Explanation</p><p className="whitespace-pre-wrap leading-6">{m.content.explanation}</p>{m.content.stepByStep?.length>0&&<ol className="list-decimal space-y-1 pl-5">{m.content.stepByStep.map((s,i)=><li key={i}>{s}</li>)}</ol>}{m.content.example&&<pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs">{m.content.example}</pre>}{m.content.keyPoints?.length>0&&<ul className="list-disc pl-5">{m.content.keyPoints.map((s,i)=><li key={i}>{s}</li>)}</ul>}</div>:<p className="whitespace-pre-wrap leading-6">{m.content}</p>}</div>)}
     {loading&&<div className="text-sm text-cyan-300">Student Bot is thinking…</div>}
     {quiz&&<div className="space-y-4 rounded-xl border border-cyan-700/50 bg-slate-950 p-4"><h3 className="font-bold text-cyan-300">Practice questions</h3>{quiz.questions.map((q,i)=><div key={q.id} className="space-y-2"><p className="text-sm font-semibold">{i+1}. {q.question}</p>{q.options?.map(option=><label key={option} className="flex cursor-pointer items-center gap-2 text-sm text-slate-300"><input type="radio" name={q.id} checked={quiz.answers[q.id]===option} onChange={()=>updateAnswer(q.id,option)}/>{option}</label>)}</div>)}<p className="text-xs text-slate-500">Practice preview only; server-scored submission is not yet enabled for bot quizzes.</p></div>}
    </div>
    {error&&<div className="border-t border-red-900 bg-red-950/50 px-4 py-2 text-sm text-red-300">{error}</div>}
    <form onSubmit={submit} className="border-t border-slate-800 bg-slate-950 p-3 sm:p-4"><div className="mx-auto flex max-w-4xl gap-2"><textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();submit(e);}}} rows={1} maxLength={800} placeholder="Ask a doubt or type a command…" disabled={loading} className="max-h-36 min-h-12 flex-1 resize-y rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm outline-none focus:border-cyan-400 disabled:opacity-50"/><button disabled={loading||!input.trim()} className="rounded-xl bg-cyan-600 px-5 font-bold text-white hover:bg-cyan-500 disabled:opacity-40">Send</button></div><p className="mt-2 text-center text-[11px] text-slate-500">AI responses require the existing AI Tutor provider and plan access.</p></form>
   </section>
  </div>
 </main>;
}
export default function StudentBotPage(){return <ProtectedRoute allowedRoles={["student"]}><StudentBotContent/></ProtectedRoute>;}
