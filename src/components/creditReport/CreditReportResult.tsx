import { Link } from "react-router-dom";
import { ArrowRight, Check, RefreshCw, ShieldCheck } from "lucide-react";
import ScoreDial from "../loan-eligibility/ScoreDial";
import {
  BAND_META,
  SCORE_MAX,
  SCORE_MIN,
  bandForScore,
  ratingForScore,
} from "../loan-eligibility/creditScoreEvaluation";
import { creditBureauById } from "../../constants/creditBureaus";
import { DEFAULT_ELIGIBILITY_PATH } from "../../pages/eligibility/routes";
import type { CreditReportResult as Result } from "./creditReportStore";

interface CreditReportResultProps {
  result: Result;
  onChooseAnother: () => void;
}

/** Shows the saved result for the credit bureau the visitor picked. */
const CreditReportResult = ({ result, onChooseAnother }: CreditReportResultProps) => {
  const band = bandForScore(result.score);
  const meta = BAND_META[band];
  const rating = ratingForScore(result.score);
  const bureau = creditBureauById(result.bureauId);
  const generatedOn = new Date(result.generatedAt).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <section
      id="credit-report-result"
      aria-labelledby="credit-report-result-title"
      className="scroll-mt-28 bg-(--surface-muted) px-6 py-10 md:px-8 md:py-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_44px_-30px_rgba(6,106,156,0.4)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-8">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-(--brand-navy)">
                Your credit report
              </p>
              <h2
                id="credit-report-result-title"
                className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl"
              >
                {result.bureauName} score
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-amber-800">
                Sample result
              </span>
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600">
                Report price {result.priceLabel}
              </span>
              <button
                type="button"
                onClick={onChooseAnother}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-[12px] font-bold text-(--brand-navy) transition-colors hover:border-(--brand-teal) hover:bg-(--brand-teal-14) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/40"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Check another bureau
              </button>
            </div>
          </div>

          <div className="grid gap-6 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center">
            <div className="flex justify-center">
              <ScoreDial
                progress={(result.score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)}
                value={result.score}
                label={rating.label}
                tip={rating.tip}
              />
            </div>

            <div className="min-w-0">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold"
                style={{ color: meta.color, borderColor: meta.border, backgroundColor: meta.bg }}
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {meta.shortLabel} score
              </span>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-900">
                Your {result.shortName} score is {result.score}.
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{meta.blurb}</p>

              <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { label: "Bureau", value: result.bureauName },
                  { label: "Report price", value: result.priceLabel },
                  { label: "Reference", value: result.reference },
                  { label: "Generated", value: generatedOn },
                ].map((row) => (
                  <div key={row.label} className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 text-[13px] font-bold text-slate-800">{row.value}</dd>
                  </div>
                ))}
              </dl>

              {bureau && (
                <>
                  <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
                    Included in this report
                  </p>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {bureau.advantages.map((advantage) => (
                      <li key={advantage} className="flex items-start gap-2 text-[12.5px] leading-5 text-slate-600">
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-(--brand-teal-deep)"
                          strokeWidth={2.8}
                          aria-hidden="true"
                        />
                        {advantage}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-[11.5px] leading-5 text-amber-800">
                This is a sample result for the selected bureau. No payment was collected, and live
                bureau data is not connected yet.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  to={DEFAULT_ELIGIBILITY_PATH}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[12.5px] font-bold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-44) focus-visible:ring-offset-1"
                  style={{
                    background: "linear-gradient(135deg, var(--brand-navy) 0%, var(--brand-teal) 100%)",
                  }}
                >
                  Estimate my eligibility
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/how-to-improve-credit-score"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-(--brand-teal) bg-white px-4 py-2.5 text-[12.5px] font-bold text-(--brand-navy) transition hover:bg-(--brand-teal-20) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-33)"
                >
                  How to improve my score
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreditReportResult;
