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
import CreditReportDetailsView from "./CreditReportDetailsView";
import { extractCreditReportDetails } from "./creditReportDetails";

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
  const details = extractCreditReportDetails(result.reportData);
  const generatedOn = new Date(result.generatedAt).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  const summaryRows = [
    { label: "Bureau", value: result.bureauName },
    { label: "Report price", value: result.priceLabel },
    { label: "Reference", value: result.reference },
    { label: "Generated", value: generatedOn },
    ...(result.provider ? [{ label: "Provider", value: result.provider }] : []),
    ...(result.bandLabel ? [{ label: "Score band", value: result.bandLabel }] : []),
    ...(result.paymentStatus ? [{ label: "Payment status", value: result.paymentStatus }] : []),
    ...(result.checkedAt
      ? [{
        label: "Checked at",
        value: new Date(result.checkedAt).toLocaleString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }),
      }]
      : []),
  ];

  return (
    <section
      id="credit-report-result"
      aria-labelledby="credit-report-result-title"
      className="scroll-mt-28 bg-(--surface-muted) px-6 py-8 md:px-8 md:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_44px_-30px_rgba(6,106,156,0.4)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:px-7 sm:py-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-(--brand-navy)">
                Your Credit Report
              </p>
              <h2
                id="credit-report-result-title"
                className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl"
              >
                {result.bureauName} Score
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-amber-800">
                Report price {result.priceLabel}
              </span>
              <button
                type="button"
                onClick={onChooseAnother}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-(--brand-navy) transition-colors hover:border-(--brand-teal) hover:bg-(--brand-teal-14) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/40 focus-visible:ring-offset-1"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Check Another Bureau
              </button>
            </div>
          </div>

          <div className="grid gap-5 px-5 py-5 sm:px-7 sm:py-6 lg:grid-cols-[minmax(260px,300px)_minmax(0,1fr)] lg:items-center lg:gap-8">
            <div className="flex justify-center lg:border-r lg:border-slate-100 lg:pr-8">
              <ScoreDial
                progress={(result.score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)}
                value={result.score}
                label={rating.label}
                tip={rating.tip}
              />
            </div>

            <div className="min-w-0">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-extrabold"
                style={{ color: meta.color, borderColor: meta.border, backgroundColor: meta.bg }}
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {meta.shortLabel} score
              </span>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-900">
                Your {result.shortName} Score Is {result.score}.
              </h3>
              <p className="mt-2.5 text-[15px] leading-7 text-slate-600">{meta.blurb}</p>

              <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
                {summaryRows.map((row) => (
                  <div key={row.label} className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                      {row.label}
                    </dt>
                    <dd className="mt-1 wrap-break-word text-[13px] font-bold leading-snug text-slate-800">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {bureau && (
                <>
                  <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                    Included in This Report
                  </p>
                  <ul className="mt-2 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                    {bureau.advantages.map((advantage) => (
                      <li key={advantage} className="flex items-start gap-2.5 text-[13px] leading-5 text-slate-600">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-(--brand-teal-deep)"
                          strokeWidth={2.8}
                          aria-hidden="true"
                        />
                        {advantage}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  to={DEFAULT_ELIGIBILITY_PATH}
                  className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-[13px] font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-[0.98] active:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-44) focus-visible:ring-offset-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                  style={{
                    background: "linear-gradient(135deg, var(--brand-navy) 0%, var(--brand-teal) 100%)",
                  }}
                >
                  Estimate My Eligibility
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/how-to-improve-credit-score"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-(--brand-teal) bg-white px-5 text-[13px] font-bold text-(--brand-navy) transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--brand-teal-20) active:translate-y-0 active:scale-[0.98] active:bg-(--brand-teal-26) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-33) focus-visible:ring-offset-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                >
                  How to Improve My Score
                </Link>
              </div>
            </div>
          </div>
        </div>

        {details && (
          <div className="border-t border-slate-100 pt-6">
            <CreditReportDetailsView details={details} reportUrl={result.reportUrl} />
          </div>
        )}
      </div>
    </section>
  );
};

export default CreditReportResult;
