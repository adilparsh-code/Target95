import Link from "next/link";
import { CONTENT_SOURCE_NOTICE_SHORT } from "./ContentSourceNotice";
import { footerColumns, SUPPORT_EMAIL } from "../lib/siteNavigation";

const linkClass =
  "inline-block rounded-md text-sm text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70";

function LinkColumn({ title, items }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-300">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={linkClass}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))]">
          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70">
              <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-xl">🎯</span>
              <span className="text-2xl font-extrabold tracking-tight">Target95<span className="text-blue-400">+</span></span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Board-aligned Computer Science practice for ICSE, ISC and CBSE students.
            </p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className={`${linkClass} mt-4`}>{SUPPORT_EMAIL}</a>
          </div>

          {footerColumns.map((column) => <LinkColumn key={column.title} {...column} />)}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl">© {new Date().getFullYear()} Target95+. {CONTENT_SOURCE_NOTICE_SHORT}</p>
          <p>Built with care from the Heart of the Three Rivers</p>
        </div>
      </div>
    </footer>
  );
}
