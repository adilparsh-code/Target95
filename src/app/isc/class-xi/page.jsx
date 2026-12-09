import Link from "next/link";
import { ISC_XI_TOPICS, isISCChapterVerified } from "@/lib/iscSyllabus";

const modules = [
  {
    title: "Practicals & Project Lab",
    description: "21 assignment/task records are available for review. They include problem statements, expected-output summaries, tests and viva prompts; full worked solutions and sample I/O still need to be added and checked.",
    href: "/isc/class-xi/practicals",
    badge: "21 Tasks · Review",
    topics: ["Java", "Python", "Arrays", "OOP", "File I/O"],
  },
  {
    title: "Age-Appropriate Social Media Security System",
    description: "A guided Java project draft for learning and teacher review. Confirm syllabus fit, code behavior and project requirements before classroom use.",
    href: "/isc/class-xi/project",
    badge: "Project · Review",
    topics: ["Java", "Strings", "Validation", "Ethics"],
  },
];

export default function ISCClassXIPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <Link href="/isc" className="text-sm font-medium text-slate-600 hover:text-slate-900">← ICSE &amp; ISC Home</Link>
        <header className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">ISC Class XI · Computer Science</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Learn Class XI smarter.</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">Existing syllabus topics and lesson drafts are being reviewed. Only chapters marked READY after academic, provenance, answer and route checks will open for students.</p>
          <p className="mt-4 inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-900" role="status">Chapter publication review in progress</p>
        </header>

        <section className="mt-10" aria-labelledby="syllabus-heading">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">Syllabus inventory</p>
              <h2 id="syllabus-heading" className="mt-1 text-2xl font-bold">Class XI topics</h2>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">{ISC_XI_TOPICS.length} topics tracked</span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ISC_XI_TOPICS.map((topic, index) => {
              const verified = isISCChapterVerified("ISC XI", topic.id);
              return (
                <article
                  key={topic.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  aria-label={`${topic.title}: ${verified ? "Ready" : "Review pending"}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">Section {topic.section}</span>
                    <span className="text-xs font-medium text-slate-400">Topic {index + 1}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-6">{topic.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">~{topic.estimatedTime} min · Lesson source tracked</p>
                  <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-bold ${verified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}`}>
                    {verified ? "READY · Study topic" : "REVIEW · Coming soon"}
                  </span>
                  {verified && <Link href={`/isc/class-xi/${topic.id}`} className="ml-3 text-sm font-semibold text-blue-700 hover:underline">Open lesson →</Link>}
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2" aria-label="Class XI learning modules">
          {modules.map((module) => (
            <article key={module.href} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">{module.badge}</span>
                <span className="text-xs font-semibold text-amber-800">Review pending</span>
              </div>
              <h2 className="mt-5 text-2xl font-bold">{module.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{module.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {module.topics.map((topic) => <span key={topic} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">{topic}</span>)}
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
