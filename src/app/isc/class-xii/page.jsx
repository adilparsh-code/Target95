import Link from "next/link";
import { ISC_XII_TOPICS, isISCChapterVerified } from "@/lib/iscSyllabus";

const MODULES = [
  { id: "xii-boolean-algebra", title: "Boolean Algebra", description: "Existing lesson content includes Boolean laws, truth tables, worked simplification and practice material.", href: "/isc/class-xii/boolean-algebra", section: "A", topics: ["Truth Tables", "Boolean Laws", "SOP/POS"] },
  { id: "xii-computer-hardware", title: "Computer Hardware", description: "Existing lesson content includes combinational circuits, adders, encoders, decoders and multiplexers.", href: "/isc/class-xii/combinational-logic", section: "A", topics: ["Gates", "Adders", "Encoders", "MUX"] },
  { id: "xii-methods-object-parameter-return", title: "Methods – Object Parameters & Return", description: "Dynamic lesson source covering object parameters and returned object references.", href: "/isc/class-xii/methods-object-parameter-return", section: "B", topics: ["Methods", "Objects", "Return Values"] },
  { id: "xii-arrays-strings", title: "Arrays & String Handling", description: "Dynamic lesson source covering single/double-dimensional arrays and String operations.", href: "/isc/class-xii/arrays-strings", section: "B", topics: ["1D Arrays", "2D Arrays", "Strings"] },
  { id: "xii-recursion", title: "Recursion", description: "Dynamic lesson source covering base cases, recursive tracing and algorithms.", href: "/isc/class-xii/recursion", section: "B", topics: ["Base Case", "Tracing", "Algorithms"] },
  { id: "xii-inheritance-interface", title: "Inheritance & Interface", description: "Dynamic lesson source covering inheritance, overriding and interfaces.", href: "/isc/class-xii/inheritance-interface", section: "B", topics: ["Inheritance", "Overriding", "Interface"] },
  { id: "xii-python", title: "Programming in Python (supplemental)", description: "Supplemental Python lesson source; not counted as the core Java release scope.", href: "/isc/class-xii/python", section: "C", topics: ["Python", "Functions", "Collections"] },
  { id: "xii-data-structures", title: "Data Structures", description: "Existing overview source; individual structure lessons are tracked separately.", href: "/isc/class-xii/data-structures", section: "C", topics: ["Stack", "Queue", "Trees"] },
  { id: "xii-stack", title: "Stack", description: "Dynamic lesson source covering LIFO operations and implementation notes.", href: "/isc/class-xii/stack", section: "C", topics: ["Push/Pop", "Overflow", "LIFO"] },
  { id: "xii-queue", title: "Queue", description: "Dynamic lesson source covering FIFO and circular-queue operations.", href: "/isc/class-xii/queue", section: "C", topics: ["Enqueue/Dequeue", "Circular Queue", "FIFO"] },
  { id: "xii-trees", title: "Trees", description: "Dynamic lesson source covering binary trees, BST operations and traversals.", href: "/isc/class-xii/trees", section: "C", topics: ["BST", "Traversals", "Height"] },
  { id: "xii-complexity-big-o", title: "Complexity & Big O", description: "Dynamic lesson source introducing time and extra-space growth.", href: "/isc/class-xii/complexity-big-o", section: "C", topics: ["Big O", "Time", "Space"] },
];

export default function ISCClassXIIPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <Link href="/isc" className="text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">← ICSE &amp; ISC Home</Link>
        <header className="mt-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">ISC Class XII · Computer Science</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">Learn Class XII smarter.</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Existing syllabus topics and lesson sources are being mapped and reviewed. Only chapters marked READY after academic, provenance, answer and route checks will open for students.</p>
          <p className="mt-4 inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-900" role="status">Chapter publication review in progress</p>
        </header>

        <section className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-label="ISC Class XII chapter readiness inventory">
          {MODULES.map((module) => {
            const verified = isISCChapterVerified("ISC XII", module.id);
            return (
              <article key={module.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-bold text-white dark:bg-white dark:text-slate-950">Section {module.section}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${verified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}`}>{verified ? "READY" : "REVIEW"}</span>
                </div>
                <h2 className="mt-6 text-2xl font-black">{module.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{module.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">{module.topics.map((topic) => <span key={topic} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">{topic}</span>)}</div>
                {verified ? <Link href={module.href} className="mt-5 inline-flex text-sm font-semibold text-blue-700 hover:underline">Open lesson →</Link> : <p className="mt-5 text-sm font-semibold text-amber-800">Coming soon · academic review pending</p>}
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
