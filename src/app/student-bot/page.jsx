"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import StudentBotApp from "./StudentBotApp";

function GuestPreview() {
  return (
    <main className="min-h-[calc(100dvh-4rem)] bg-slate-50 px-4 py-12 dark:bg-slate-950 sm:py-20">
      <section className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-3xl dark:bg-emerald-950">🎓</div>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Target95 learning assistant</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">Your syllabus. Your study companion.</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">Explore how the assistant helps with published ICSE, ISC and CBSE learning material. Sign in with a verified student account to start a personal conversation, save chat history and take quizzes.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {[
            ["📚", "Explore subjects and chapters", "Find published syllabus content for your board and class."],
            ["💡", "Understand concepts", "Get concise explanations based on available BoardPrep material."],
            ["⌨️", "Practise Java", "Work through programming questions with hints and sample solutions."],
            ["📈", "Track your progress", "Review your own quiz and mock-test results after signing in."],
          ].map(([icon, title, description]) => (
            <article key={title} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
              <span className="text-2xl" aria-hidden="true">{icon}</span>
              <h2 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">{title}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{description}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/login" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800">Sign in to start chatting</Link>
          <Link href="/register" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 px-6 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800">Create student account</Link>
        </div>
        <p className="mt-4 text-xs leading-5 text-slate-500 dark:text-slate-400">Guest preview is read-only. Chat, quizzes and personal progress require a verified student session.</p>
      </section>
    </main>
  );
}

function RestrictedView() {
  return (
    <main className="flex min-h-[70dvh] items-center justify-center px-4">
      <section className="max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Student access only</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">The personal study assistant is available to verified student accounts.</p>
        <Link href="/" className="mt-5 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">Back to Target95</Link>
      </section>
    </main>
  );
}

export default function StudentBotPage() {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex min-h-[70dvh] items-center justify-center text-sm text-slate-500" role="status">Loading account…</div>;
  if (!user) return <GuestPreview />;
  if (!user.emailVerified) return (
    <main className="flex min-h-[70dvh] items-center justify-center px-4">
      <section className="max-w-md rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center dark:border-amber-900 dark:bg-amber-950/30">
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Verify your email first</h1>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">Your account needs a verified email before using the study assistant.</p>
        <Link href="/verify-email" className="mt-4 inline-flex rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">Verify email</Link>
      </section>
    </main>
  );
  if (user.role !== "student") return <RestrictedView />;
  return <StudentBotApp key={user.uid} />;
}