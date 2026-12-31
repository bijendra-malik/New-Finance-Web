import { Calendar } from "lucide-react";
import ScoreDial from "../loan-eligibility/ScoreDial";
import {
  SCORE_MAX,
  SCORE_MIN,
  ratingForScore,
} from "../loan-eligibility/creditScoreEvaluation";
import type { CreditReportResult as Result } from "./creditReportStore";
import { ReportAddressList, ReportPersonalIdentity } from "./ReportPersonalSection";
import CreditReportDetailsView from "./CreditReportDetailsView";
import { extractCreditReportDetails } from "./report/creditReportMapper";

interface CreditReportResultProps {
  result: Result;
}

const CreditReportResult = ({ result }: CreditReportResultProps) => {
  const rating = ratingForScore(result.score);
  const details = extractCreditReportDetails(result.reportData);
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
      className="scroll-mt-28 bg-(--surface-muted) px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_44px_-30px_rgba(6,106,156,0.4)] sm:rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-100 bg-slate-50/70 px-4 py-3.5 sm:px-7 sm:py-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-(--brand-navy)">
                Your Credit Report
              </p>
              <h2
                id="credit-report-result-title"
                className="mt-1 wrap-break-word text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl"
              >
                {result.bureauName} Score
              </h2>
            </div>
            <div className="flex min-w-0 max-w-full flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-600">
              <span className="inline-flex min-w-0 max-w-full flex-wrap items-center gap-1 rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200">
                Reference{" "}
                <span className="min-w-0 break-all font-mono font-bold text-slate-900">{result.reference}</span>
              </span>
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200">
                <Calendar className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                Generated {generatedOn}
              </span>
            </div>
          </div>

          <div className="grid min-w-0 gap-5 px-4 py-5 sm:px-7 sm:py-6 lg:grid-cols-[minmax(260px,300px)_minmax(0,1fr)] lg:items-center lg:gap-8">
            <div className="flex justify-center lg:border-r lg:border-slate-100 lg:pr-8">
              <ScoreDial
                progress={(result.score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)}
                value={result.score}
                label={rating.label}
                tip={rating.tip}
              />
            </div>

            {details && <ReportPersonalIdentity details={details} />}
          </div>

          {details && <ReportAddressList details={details} />}
        </div>

        {details && (
          <div className="pt-4">
            <CreditReportDetailsView details={details} reportUrl={result.reportUrl} />
          </div>
        )}
      </div>
    </section>
  );
};

export default CreditReportResult;
