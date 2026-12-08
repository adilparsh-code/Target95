"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useStudentBotChat } from "../student-bot/hooks/useStudentBotChat";
import ChatWindow from "../student-bot/components/ChatWindow";
import ChatInput from "../student-bot/components/ChatInput";
import QuickActions from "../student-bot/components/QuickActions";

export default function StudentBotFloatingWidget() {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const isStudent = Boolean(user && user.emailVerified && user.role === "student");
  const chat = useStudentBotChat(isStudent ? user.uid : null);

  if (pathname === "/student-bot" || pathname?.startsWith("/student-bot/") || loading) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[60]">
      {open && (
        <section className="mb-3 flex h-[min(72dvh,620px)] w-[min(92vw,390px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900" aria-label="Target95 study assistant">
          <header className="flex items-center justify-between gap-3 bg-[#075e54] px-4 py-3 text-white">
            <div className="min-w-0">
              <h2 className="truncate text-sm font-bold">Target95 Study Assistant</h2>
              <p className="text-[11px] text-emerald-100">{isStudent ? "Your study companion" : "Guest preview"}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-2 py-1 text-sm hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" aria-label="Close assistant">✕</button>
          </header>
          {isStudent ? (
            !chat.hydrated ? (
              <div className="flex flex-1 items-center justify-center text-sm text-slate-500" role="status">Loading your chat…</div>
            ) : (
              <>
                <ChatWindow messages={chat.messages} sending={chat.sending} submitted={chat.submitted} onSubmitQuiz={chat.submitQuiz} onPick={chat.send} />
                <QuickActions onPick={chat.send} disabled={chat.sending} extra={[...chat.messages].reverse().find((m) => m.role === "bot")?.quickReplies} />
                <ChatInput onSend={chat.send} disabled={!chat.hydrated || chat.sending} />
                <div className="border-t border-slate-100 px-3 py-2 text-right dark:border-slate-800">
                  <Link href="/student-bot" className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-300">Open full assistant ↗</Link>
                </div>
              </>
            )
          ) : (
            <div className="flex flex-1 flex-col justify-center p-5">
              <div className="text-3xl" aria-hidden="true">🎓</div>
              <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">Study smarter with Target95</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Explore the assistant preview as a guest. Sign in with a verified student account to chat, practise and save your progress.</p>
              <Link href="/student-bot" onClick={() => setOpen(false)} className="mt-5 inline-flex justify-center rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800">Explore guest preview</Link>
              <Link href="/login" onClick={() => setOpen(false)} className="mt-2 inline-flex justify-center rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800">Sign in to chat</Link>
            </div>
          )}
        </section>
      )}
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Close Target95 study assistant" : "Open Target95 study assistant"} className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-700 text-2xl text-white shadow-lg ring-4 ring-white/70 transition hover:scale-105 hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:ring-slate-950">
        {open ? "×" : "✦"}
      </button>
    </div>
  );
}