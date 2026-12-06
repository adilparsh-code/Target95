import Link from "next/link";
import AceMascot from "../AceMascot";
import { sampleQuestion } from "../../lib/homeContent";

export default function HomeHero({ questionCount }) {
  const countLabel = questionCount ? `${questionCount.toLocaleString("en-IN")}+ board-style questions` : "Board-style questions";
  return (
    <section aria-labelledby="home-title" className="grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
      <div>
        <p className="stitch-eyebrow">ICSE · ISC · CBSE Computer Science</p>
        <h1 id="home-title" className="stitch-heading mt-3 text-4xl leading-tight sm:text-5xl">
          Practise the way the board <span className="text-blue-700 dark:text-blue-400">examines you.</span>
        </h1>
        <p className="stitch-body mt-4 max-w-xl text-base leading-7 sm:text-lg">
          Chapter notes, {countLabel.toLowerCase()}, timed mock tests and an AI tutor, organised by your board, class and chapter.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#launcher" className="stitch-btn stitch-btn-primary">Choose your class <span aria-hidden="true">↓</span></a>
          <Link href="/question-bank" className="stitch-btn border border-slate-300 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
            Browse the question bank
          </Link>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <AceMascot size={48} className="h-12 w-12" />
          <p className="stitch-body text-sm">Meet Ace, your study companion for reaching Target95.</p>
        </div>
      </div>

      <figure className="stitch-card p-4 sm:p-5" aria-label="Sample practice question">
        <figcaption className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
          <span className="text-blue-700 dark:text-blue-400">Sample question</span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">{sampleQuestion.marks}</span>
        </figcaption>
        <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">{sampleQuestion.prompt}</p>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-5 text-slate-200"><code>{sampleQuestion.code}</code></pre>
        <ul className="mt-3 grid grid-cols-2 gap-2 text-xs font-semibold">
          {sampleQuestion.options.map((option, index) => (
            <li key={option} className={`rounded-lg border px-3 py-2 ${index === sampleQuestion.answerIndex ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300" : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"}`}>
              {option}
              {index === sampleQuestion.answerIndex && <span className="sr-only"> (correct answer)</span>}
            </li>
          ))}
        </ul>
        <p className="stitch-body mt-3 text-xs leading-5">{sampleQuestion.explanation}</p>
      </figure>
    </section>
  );
}
