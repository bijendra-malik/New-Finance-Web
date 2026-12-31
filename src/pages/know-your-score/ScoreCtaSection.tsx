import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { DEFAULT_ELIGIBILITY_PATH } from "../eligibility/routes";

interface ScoreCtaSectionProps {
  onCheckReport: () => void;
}

/** Closing call-to-action band with report and eligibility actions. */
const ScoreCtaSection = ({ onCheckReport }: ScoreCtaSectionProps) => (
  <section className="bg-(--surface-tint) px-6 py-10 md:px-8 md:py-12">
    <div
      className="relative mx-auto flex max-w-6xl flex-col gap-5 overflow-hidden rounded-3xl px-6 py-7 text-white shadow-[0_24px_56px_-28px_rgba(7,35,56,0.65)] sm:px-9 md:flex-row md:items-center md:justify-between md:py-8"
      style={{
        background:
          "linear-gradient(135deg, #072338 0%, var(--brand-navy) 55%, #0f7f7a 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-(--brand-teal)/30 blur-3xl"
      />
      <div className="relative">
        <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-(--brand-yellow)">
          <span className="h-1.5 w-1.5 rounded-full bg-(--brand-yellow)" aria-hidden="true" />
          Next step
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">
          Turn Your Score into a Plan.
        </h2>
        <p className="mt-2.5 max-w-xl text-[15px] leading-7 text-white/80">
          Estimate what you may qualify for, compare the options, and apply only when the
          numbers make sense.
        </p>
      </div>
      <div className="relative flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onCheckReport}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/20 active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          Check credit report
        </button>
        <Link
          to={DEFAULT_ELIGIBILITY_PATH}
          className="group relative inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-(--brand-navy) shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-yellow)"
        >
          Estimate my eligibility
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  </section>
);

export default ScoreCtaSection;
