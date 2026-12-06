"use client";

import Link from "next/link";
import SubjectCover from "../SubjectCover";
import { useCurriculumLauncher } from "../../hooks/useCurriculumLauncher";
import { homeBoards } from "../../lib/homeContent";

const stepLabel = "text-[11px] font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400";
const panel = "rounded-xl border border-slate-200 p-3 dark:border-slate-700";
const choiceBase = "rounded-lg border text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60";
const choiceOn = "border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-200";
const choiceOff = "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-200 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800";

export default function CurriculumLauncher() {
  const { activeBoard, classOptions, currentClass, subjectOptions, selectedSubjectId, activeSubject, chooseBoard, chooseClass, chooseSubject } = useCurriculumLauncher();

  return (
    <section id="launcher" aria-labelledby="launcher-title" className="stitch-card scroll-mt-24 p-5 sm:p-6">
      <p className="stitch-eyebrow">Start here</p>
      <h2 id="launcher-title" className="stitch-heading mt-1 text-2xl">Pick your board, class and subject</h2>
      <div className="mt-5 grid gap-3 lg:grid-cols-[1fr_1fr_1.2fr_.9fr]">
        <div className={panel}>
          <p className={stepLabel}>1 · Board</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {homeBoards.map((item) => (
              <button key={item.id} type="button" onClick={() => chooseBoard(item.id)} aria-pressed={activeBoard === item.id} className={`${choiceBase} min-h-11 px-3 py-2 text-left ${activeBoard === item.id ? choiceOn : choiceOff}`}>
                {item.label}<span className="block text-[11px] font-normal opacity-75">{item.detail}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={panel}>
          <p className={stepLabel}>2 · Class</p>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {classOptions.map((item) => (
              <button key={item.id} type="button" onClick={() => chooseClass(item)} aria-pressed={currentClass.id === item.id} aria-label={item.title} className={`${choiceBase} min-h-11 ${currentClass.id === item.id ? "border-blue-700 bg-blue-700 text-white" : choiceOff}`}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className={panel}>
          <p className={stepLabel}>3 · Subject</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {subjectOptions.map((item) => (
              <button key={item.id} type="button" onClick={() => chooseSubject(item.id)} aria-pressed={selectedSubjectId === item.id} className={`${choiceBase} flex min-h-11 items-center gap-2 px-3 py-2 text-left ${selectedSubjectId === item.id ? choiceOn : choiceOff}`}>
                <SubjectCover subjectSlug={item.id} className="h-7 w-7 shrink-0 rounded-md" />
                <span><span className="block">{item.label}</span><span className="block text-[11px] font-normal opacity-75">{item.detail}</span></span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-xl bg-blue-700 p-4 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-blue-100">Ready</p>
            <p className="mt-1 text-sm font-bold">{currentClass.title} · {activeSubject?.label}</p>
          </div>
          {activeSubject && (
            <Link href={activeSubject.href} className="mt-4 flex min-h-11 items-center justify-center rounded-lg bg-white px-3 text-sm font-bold text-blue-800 transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700">
              Open chapters <span aria-hidden="true" className="ml-1">→</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
