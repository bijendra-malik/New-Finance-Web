import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { DEFAULT_ELIGIBILITY_PATH } from "../eligibility/routes";

interface ImproveScoreCtaProps {
  onCheckScore: () => void;
}

/** Closing call-to-action band with score-check and eligibility actions. */
const ImproveScoreCta = ({ onCheckScore }: ImproveScoreCtaProps) => (
  <div className="mx-auto mt-8 max-w-6xl">
    <div
      className="relative overflow-hidden rounded-3xl px-6 py-7 text-white shadow-[0_24px_56px_-28px_rgba(7,35,56,0.65)] sm:px-9 md:flex md:items-center md:justify-between md:gap-8 md:py-8"
      style={{
        background:
          "linear-gradient(135deg, #072338 0%, var(--brand-navy) 55%, #0f7f7a 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-(--brand-teal)/30 blur-3xl"
      />
      <div className="relative max-w-2xl">
        <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-(--brand-yellow)">
          <span
            className="h-1.5 w-1.5 rounded-full bg-(--brand-yellow)"
            aria-hidden="true"
          />
          Next step
        </p>
        <p className="mt-2.5 text-[15px] leading-7 text-white/85">
          Once your report shows a clean repayment record, check the band your score
          falls in, then estimate the amount you may qualify for before filing a fresh
          application.
        </p>
      </div>
      <div className="relative mt-5 flex flex-col gap-2.5 sm:flex-row md:mt-0 md:shrink-0">
        <button
          type="button"
          onClick={onCheckScore}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-(--brand-navy) shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-yellow)"
        >
          Check your score band
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <Link
          to={DEFAULT_ELIGIBILITY_PATH}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/20 active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          Check loan eligibility
        </Link>
      </div>
    </div>

    <p className="mt-4 text-center text-xs leading-5 text-slate-500">
      This page is general information, not financial advice. Your score is calculated by
      credit bureaus, and lender decisions depend on their own policy and the rest of your
      profile.
    </p>
  </div>
);

export default ImproveScoreCta;
