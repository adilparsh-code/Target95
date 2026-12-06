import { homeFaqs } from "../../lib/homeContent";

export default function HomeFaq() {
  return (
    <section aria-labelledby="faq-title" className="mx-auto mt-12 max-w-3xl">
      <p className="stitch-eyebrow text-center">Questions</p>
      <h2 id="faq-title" className="stitch-heading mt-1 text-center text-2xl sm:text-3xl">Frequently asked</h2>
      <div className="mt-5 space-y-2">
        {homeFaqs.map(({ q, a }) => (
          <details key={q} className="stitch-card group px-4 py-3">
            <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:text-slate-100 [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden="true" className="text-lg text-slate-400 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="stitch-body mt-2 text-sm leading-6">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
