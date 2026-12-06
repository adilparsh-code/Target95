import Link from "next/link";
import { featuredChapters } from "../../lib/homeContent";

export default function ChapterDirectory() {
  return (
    <section aria-labelledby="chapters-title" className="mt-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="stitch-eyebrow">{featuredChapters.heading}</p>
          <h2 id="chapters-title" className="stitch-heading mt-1 text-2xl sm:text-3xl">Jump straight into a chapter</h2>
        </div>
        <Link href="/study" className="text-sm font-semibold text-blue-700 underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:text-blue-400">
          All chapters <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ol className="mt-5 grid gap-3 md:grid-cols-2">
        {featuredChapters.items.map((chapter) => (
          <li key={chapter.no}>
            <Link href={chapter.href} className="stitch-card stitch-card-hover group flex h-full items-start gap-4 p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60">
              <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">{chapter.no}</span>
              <span className="min-w-0">
                <span className="stitch-heading block text-base">{chapter.title}</span>
                <span className="stitch-body mt-1 block text-sm leading-5">{chapter.detail}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
