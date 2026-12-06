import Link from "next/link";
import { practiceTools } from "../../lib/homeContent";

export default function PracticeTools() {
  return (
    <section aria-labelledby="tools-title" className="mt-10">
      <p className="stitch-eyebrow">Exam essentials</p>
      <h2 id="tools-title" className="stitch-heading mt-1 text-2xl sm:text-3xl">Practise, test, get unstuck</h2>
      <ul className="mt-5 grid gap-3 md:grid-cols-3">
        {practiceTools.map((tool) => (
          <li key={tool.key}>
            <Link href={tool.href} className="stitch-card stitch-card-hover flex h-full flex-col p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60">
              <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-lg text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">{tool.icon}</span>
              <span className="stitch-heading mt-4 block text-lg">{tool.title}</span>
              <span className="stitch-body mt-1.5 block flex-1 text-sm leading-6">{tool.description}</span>
              <span className="mt-4 block text-sm font-semibold text-blue-700 dark:text-blue-400">{tool.cta} <span aria-hidden="true">→</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
