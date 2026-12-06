import Link from "next/link";
import { officeLessons } from "../../lib/homeContent";

const linkFocus = "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60";

export default function MoreToLearn({ otherSubjectGroups = [] }) {
  const groups = otherSubjectGroups.filter((group) => group.subjects.length > 0);
  return (
    <section aria-labelledby="more-title" className="mt-10">
      <p className="stitch-eyebrow">Beyond Computer Science</p>
      <h2 id="more-title" className="stitch-heading mt-1 text-2xl sm:text-3xl">More to learn</h2>

      {groups.map((group) => (
        <div key={group.id} className="mt-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{group.label} <span className="font-medium text-slate-500 dark:text-slate-400">({group.detail})</span></h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.subjects.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className={`stitch-card stitch-card-hover flex h-full flex-col p-4 ${linkFocus}`}>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">{item.boardLabel} · {item.classLabel}</span>
                  <span className="stitch-heading mt-1 text-base">{item.title}</span>
                  <span className="stitch-body mt-1 text-xs">{item.publishedChapters} chapter{item.publishedChapters === 1 ? "" : "s"} available</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <h3 className="mt-6 text-sm font-bold text-slate-900 dark:text-slate-100">Microsoft Office <span className="font-medium text-slate-500 dark:text-slate-400">(practical digital skills)</span></h3>
      <ul className="mt-3 grid gap-3 md:grid-cols-3">
        {officeLessons.map((lesson) => (
          <li key={lesson.title}>
            <Link href={lesson.href} className={`stitch-card stitch-card-hover flex h-full items-start gap-3 p-4 ${linkFocus}`}>
              <span aria-hidden="true" className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-black ${lesson.tone}`}>{lesson.icon}</span>
              <span>
                <span className="stitch-heading block text-base">{lesson.title}</span>
                <span className="stitch-body mt-1 block text-xs leading-5">{lesson.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
