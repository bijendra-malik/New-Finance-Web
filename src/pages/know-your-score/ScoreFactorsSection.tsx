import { SCORE_FACTORS } from "./knowYourScoreData";
import SectionEyebrow from "../../components/common/SectionEyebrow";

/** Four cards explaining what shapes a credit score. */
const ScoreFactorsSection = () => (
  <section className="bg-slate-50 px-6 py-10 md:px-8 md:py-12">
    <div className="mx-auto max-w-6xl">
      <header className="max-w-2xl">
        <SectionEyebrow>What shapes your score</SectionEyebrow>
        <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
          What Lenders Look At.
        </h2>
        <p className="mt-2.5 text-[15px] leading-7 text-slate-600">
          Your score is based on how you manage credit. Lenders also check your income, existing
          debts and repayment record when they review an application.
        </p>
      </header>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SCORE_FACTORS.map(({ index, icon: Icon, title, copy, accent }) => (
          <article
            key={title}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(6,106,156,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-(--brand-teal)/45 hover:shadow-[0_14px_30px_-18px_rgba(6,106,156,0.28)]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-(--brand-teal) to-(--brand-navy) opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-(--brand-teal)/15 to-(--brand-navy)/10 text-(--brand-navy) transition-transform duration-200 group-hover:scale-105">
                <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-bold tracking-wider text-slate-300 transition-colors group-hover:text-(--brand-teal-deep)">
                {index}
              </span>
            </div>
            <h3 className="mt-4 text-base font-extrabold text-slate-900">{title}</h3>
            <p className="mt-2 text-[13px] leading-6 text-slate-600">{copy}</p>
            <div className="mt-auto pt-4">
              <p className="inline-flex rounded-full bg-(--surface-muted) px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-(--brand-navy)">
                {accent}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ScoreFactorsSection;
