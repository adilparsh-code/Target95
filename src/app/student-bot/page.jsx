"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/app/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { usePersonalization } from "@/app/hooks/usePersonalization";
import { getStudentBotSubjects } from "@/lib/studentBotCurriculum.mjs";

const COMMANDS = ["HELP", "SUBJECTS", "CHAPTERS", "QUIZ", "PRACTICE", "MY PROGRESS", "REVISION"];
const COMMAND_PATTERN = /^(?:\/)?(EXPLAIN|HINT|SOLUTION)\b\s+(.+)$/i;

function StudentBotContent() {
  const router = useRouter();
  const { user } = useAuth();
  const profile = usePersonalization();
  const { board, class: selectedClass, subject, isHydrated } = profile;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [quiz, setQuiz] = useState(null);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(null);

  const subjects = useMemo(
    () => board && selectedClass?.id ? getStudentBotSubjects(board, selectedClass.id) : [],
    [board, selectedClass]
  );
  const activeSubject = subjects.find((item) => item.id === subject);
  const context = useMemo(() => ({
    board,
    classId: selectedClass?.id || "",
    subjectId: subject || "",
  }), [board, selectedClass, subject]);

  function addMessage(role, content) {
    setMessages((previous) => [...previous, { id: Date.now() + "-" + previous.length, role, content }]);
  }

  async function askAI(prompt, intent = "explain") {
    const question = intent === "hint"
      ? "Give exactly one useful hint only. Do not reveal the answer or full solution. " + prompt
      : intent === "solution"
        ? "Give a complete worked solution with clear steps and final answer. " + prompt
        : prompt;
    const history = messages.slice(-6).map((message) => {
      const content = typeof message.content === "string"
        ? message.content
        : String(message.content?.explanation || "");
      return `${message.role === "user" ? "Student" : "Tutor"}: ${content.slice(0, 300)}`;
    }).join("\n");
    const learningContext = [
      board ? `Board: ${board}` : "",
      selectedClass?.title ? `Class: ${selectedClass.title}` : "",
      activeSubject?.label ? `Subject: ${activeSubject.label}` : "",
    ].filter(Boolean).join("; ");
    const contextualQuestion = [
      learningContext ? `Learning context (unverified labels): ${learningContext}` : "",
      history ? `Recent conversation (for continuity only):\n${history}` : "",
      question,
    ].filter(Boolean).join("\n\n").slice(-1900);
    const response = await fetch("/api/ai-tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-target95-student-bot": "1" },
      credentials: "same-origin",
      body: JSON.stringify({
        question: contextualQuestion,
        subject: activeSubject?.label || "Computer Science",
        chapter: "",
        difficulty: "",
        questionType: "",
      }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || "AI Tutor is unavailable.");
    return payload.response;
  }

  async function send(raw) {
    const value = String(raw ?? input).trim();
    if (!value || loading) return;
    setInput("");
    setError("");
    setQuiz(null);
    addMessage("user", value);
    setLoading(true);
    try {
      const intent = COMMAND_PATTERN.exec(value);
      if (intent) {
        addMessage("assistant", await askAI(intent[2], intent[1].toLowerCase()));
      } else if (!value.startsWith("/") &&
        !/^(HELP|SUBJECTS|CHAPTERS|QUIZ|PRACTICE|MY\s+PROGRESS|REVISION)\b/i.test(value)) {
        addMessage("assistant", await askAI(value));
      } else {
        const response = await fetch("/api/student-bot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ message: value, context }),
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || "Student Bot request failed.");
        if (payload.mode === "start_practice") {
          await startPractice(payload.context || context);
        } else if (payload.mode === "ai") {
          addMessage("assistant", await askAI(payload.prompt, payload.intent || "explain"));
        } else {
          addMessage("assistant", payload.reply || "Done.");
          if (payload.questions?.length) setQuiz({ questions: payload.questions, answers: {} });
        }
      }
    } catch (sendError) {
      setError(sendError.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function startPractice(selectedContext) {
    const response = await fetch("/api/student-bot/attempts", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ context: selectedContext, count: 5 }) });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || "Unable to start practice.");
    setQuiz({ attemptId: payload.attemptId, questions: payload.questions || [], answers: {}, submitting: false });
    addMessage("assistant", "Your server-scored practice set is ready. Answer each question and submit when finished.");
  }

  async function submitPractice() {
    if (!quiz?.attemptId || quiz.submitting) return;
    setQuiz((previous) => ({ ...previous, submitting: true }));
    setError("");
    try {
      const response = await fetch("/api/student-bot/attempts/" + quiz.attemptId + "/submit", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ answers: quiz.answers }) });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || "Unable to submit practice.");
      setResult(payload.result); setQuiz(null);
      addMessage("assistant", "Practice submitted. Your score has been calculated and saved to your account.");
      await loadProgress();
    } catch (submitError) {
      setError(submitError.message || "Unable to submit practice.");
      setQuiz((previous) => previous ? ({ ...previous, submitting: false }) : null);
    }
  }

  async function loadProgress() {
    const response = await fetch("/api/student-bot/progress", { credentials: "same-origin" });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || "Unable to load progress.");
    setProgress(payload.progress);
    return payload.progress;
  }

  function selectClass(classId) {
    const classes = board === "cisce"
      ? [{ id: "icse-class-9", label: "IX", title: "ICSE Class 9" }, { id: "icse-class-10", label: "X", title: "ICSE Class 10" }, { id: "isc-class-11", label: "XI", title: "ISC Class 11" }, { id: "isc-class-12", label: "XII", title: "ISC Class 12" }]
      : [{ id: "class-9", label: "IX", title: "CBSE Class 9" }, { id: "class-10", label: "X", title: "CBSE Class 10" }, { id: "class-11", label: "XI", title: "CBSE Class 11" }, { id: "class-12", label: "XII", title: "CBSE Class 12" }];
    const selected = classes.find((item) => item.id === classId);
    if (selected) profile.setClass(selected);
  }

  function updateAnswer(id, answer) {
    setQuiz((previous) => ({ ...previous, answers: { ...previous.answers, [id]: answer } }));
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900 px-4 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div><p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Target95</p><h1 className="text-xl font-black sm:text-2xl">Student Bot</h1><p className="text-xs text-slate-400">Commands + AI conversational tutor</p></div>
          <button onClick={() => router.push("/dashboard")} className="rounded-lg border border-slate-700 px-3 py-2 text-sm">Dashboard</button>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-4 p-4 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <h2 className="font-bold">Learning profile</h2>
          <label className="block text-xs text-slate-400">Board
            <select value={board || ""} onChange={(event) => profile.setBoard(event.target.value || null)} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm">
              <option value="">Select board</option><option value="cisce">CISCE (ICSE / ISC)</option><option value="cbse">CBSE</option>
            </select>
          </label>
          <label className="block text-xs text-slate-400">Class
            <select value={selectedClass?.id || ""} onChange={(event) => selectClass(event.target.value)} disabled={!board} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm">
              <option value="">Select class</option>
              {(board === "cisce"
                ? [{ id: "icse-class-9", title: "ICSE IX" }, { id: "icse-class-10", title: "ICSE X" }, { id: "isc-class-11", title: "ISC XI" }, { id: "isc-class-12", title: "ISC XII" }]
                : [{ id: "class-9", title: "CBSE IX" }, { id: "class-10", title: "CBSE X" }, { id: "class-11", title: "CBSE XI" }, { id: "class-12", title: "CBSE XII" }]
              ).map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
            </select>
          </label>
          <label className="block text-xs text-slate-400">Subject
            <select value={subject || ""} onChange={(event) => profile.setSubject(event.target.value)} disabled={!subjects.length} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm">
              <option value="">Select subject</option>{subjects.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <p className="rounded-lg bg-slate-950 p-3 text-xs text-slate-400">{isHydrated ? (activeSubject?.label || "Set your board, class and subject") : "Loading profile…"}{user?.fullName ? " · " + user.fullName : ""}</p>
          <button onClick={() => loadProgress().catch((progressError) => setError(progressError.message))} className="w-full rounded-lg border border-cyan-700 px-3 py-2 text-sm text-cyan-300">Load my progress</button>
          <h3 className="text-sm font-bold">Quick commands</h3>
          <div className="flex flex-wrap gap-2">{COMMANDS.map((command) => <button key={command} onClick={() => send(command)} disabled={loading} className="rounded-full border border-slate-700 px-3 py-1.5 text-xs hover:border-cyan-400 disabled:opacity-50">{command}</button>)}</div>
          <button onClick={() => { setMessages([]); setQuiz(null); setError(""); }} className="w-full rounded-lg border border-slate-700 px-3 py-2 text-sm">New conversation</button>
        </aside>
        <section className="flex min-h-[70vh] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
            {!messages.length && <div className="mx-auto flex min-h-[48vh] max-w-xl flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-2xl bg-cyan-400/10 p-4 text-3xl">✦</div><h2 className="text-2xl font-black">How can I help you learn?</h2><p className="mt-2 text-sm text-slate-400">Ask naturally, or use HELP, QUIZ, CHAPTERS and MY PROGRESS. Try “Explain loops in Java”.</p>
              <div className="mt-5 grid w-full gap-2 sm:grid-cols-2">{["Explain arrays with an example", "/HINT What is inheritance?", "/CHAPTERS", "/MY PROGRESS"].map((suggestion) => <button key={suggestion} onClick={() => send(suggestion)} className="rounded-xl border border-slate-700 p-3 text-left text-sm hover:border-cyan-400">{suggestion}</button>)}</div>
            </div>}
            {messages.map((message) => <div key={message.id} className={message.role === "user" ? "ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-cyan-700 px-4 py-3 text-sm" : "mr-auto max-w-[95%] rounded-2xl rounded-bl-sm border border-slate-700 bg-slate-950 px-4 py-3 text-sm"}>
              {message.role === "assistant" && typeof message.content === "object" ? <div className="space-y-3">
                <p className="font-semibold text-cyan-300">Explanation</p><p className="whitespace-pre-wrap leading-6">{message.content.explanation}</p>
                {message.content.stepByStep?.length > 0 && <ol className="list-decimal space-y-1 pl-5">{message.content.stepByStep.map((step, index) => <li key={index}>{step}</li>)}</ol>}
                {message.content.example && <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs">{message.content.example}</pre>}
                {message.content.keyPoints?.length > 0 && <ul className="list-disc pl-5">{message.content.keyPoints.map((point, index) => <li key={index}>{point}</li>)}</ul>}
              </div> : <p className="whitespace-pre-wrap leading-6">{message.content}</p>}
            </div>)}
            {loading && <div className="text-sm text-cyan-300">Student Bot is thinking…</div>}
            {quiz && <div className="space-y-4 rounded-xl border border-cyan-700/50 bg-slate-950 p-4"><h3 className="font-bold text-cyan-300">Practice questions</h3><p className="text-xs text-slate-500">Objective items may be auto-scored. Descriptive responses are saved for teacher review and are not included in automatic marks or accuracy.</p>
              {quiz.questions.map((question, index) => <div key={question.id} className="space-y-2"><p className="text-sm font-semibold">{index + 1}. {question.question} <span className="text-xs text-slate-500">({question.marks} marks)</span></p>
                {question.code && <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs">{question.code}</pre>}
                {question.passage && <p className="rounded-lg bg-slate-900 p-3 text-xs">{question.passage}</p>}
                {question.options?.length ? question.options.map((option) => <label key={option} className="flex cursor-pointer items-center gap-2 text-sm text-slate-300"><input type="radio" name={question.id} checked={quiz.answers[question.id] === option} onChange={() => updateAnswer(question.id, option)} />{option}</label>) : <textarea value={quiz.answers[question.id] || ""} onChange={(event) => updateAnswer(question.id, event.target.value)} rows={3} className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm" placeholder="Write your answer…" />}
              </div>)}
              <button onClick={submitPractice} disabled={quiz.submitting} className="rounded-xl bg-cyan-600 px-4 py-2 text-sm font-bold disabled:opacity-50">{quiz.submitting ? "Submitting…" : "Submit practice"}</button>
            </div>}
          </div>
          {result && <div className="space-y-3 border-t border-emerald-800 bg-slate-950 p-4">
            <h3 className="font-bold text-emerald-300">Saved result</h3>
            <p className="text-2xl font-black">{result.percentage}%</p>
            <p className="text-sm text-slate-300">{result.correctCount} correct · {result.wrongCount} wrong · {result.unansweredCount} unanswered</p>
            <p className="text-sm text-slate-400">Marks: {result.marksObtained}/{result.totalMarks}</p>
            {result.review?.map((item) => <div key={item.questionId} className="rounded-lg border border-slate-800 p-3 text-xs">
              <p className={item.isCorrect === true ? "text-emerald-300" : item.scoringStatus === "teacher_review_required" ? "text-amber-300" : "text-rose-300"}>{item.scoringStatus === "teacher_review_required" ? "Teacher review required" : item.isCorrect ? "Correct" : item.userAnswer === "No answer" ? "Unanswered" : "Incorrect"} · {item.scoringStatus === "auto_scored" ? `${item.marksAwarded}/${item.marks}` : "Not auto-marked"}</p>
              <p className="mt-1 text-slate-400">Your answer: {item.userAnswer}</p>
              {item.scoringStatus === "auto_scored" && <p className="mt-1 text-slate-300">Correct answer: {item.correctAnswer}</p>}
              <p className="mt-1 text-slate-400">{item.explanation}</p>
            </div>)}
          </div>}
          {progress && <div className="border-t border-slate-800 bg-slate-950 p-4">
            <h3 className="font-bold text-cyan-300">Your saved progress</h3>
            <p className="mt-2 text-sm text-slate-300">{progress.attempts} attempts · {progress.questionsAnswered} questions · {progress.accuracy}% accuracy</p>
            <p className="text-sm text-slate-400">{progress.marksObtained}/{progress.totalMarks} marks · overall {progress.overallPercentage}%</p>
          </div>}
          {error && <div className="border-t border-red-900 bg-red-950/50 px-4 py-2 text-sm text-red-300">{error}</div>}
          <form onSubmit={(event) => { event.preventDefault(); send(input); }} className="border-t border-slate-800 bg-slate-950 p-3 sm:p-4">
            <div className="mx-auto flex max-w-4xl gap-2"><textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); send(input); } }} rows={1} maxLength={800} placeholder="Ask a doubt or type a command…" disabled={loading} className="max-h-36 min-h-12 flex-1 resize-y rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm outline-none focus:border-cyan-400 disabled:opacity-50" /><button disabled={loading || !input.trim()} className="rounded-xl bg-cyan-600 px-5 font-bold text-white hover:bg-cyan-500 disabled:opacity-40">Send</button></div>
            <p className="mt-2 text-center text-[11px] text-slate-500">AI responses require the existing AI Tutor provider and plan access.</p>
          </form>
        </section>
      </div>
    </main>
  );
}

export default function StudentBotPage() {
  return <ProtectedRoute allowedRoles={["student"]}><StudentBotContent /></ProtectedRoute>;
}
