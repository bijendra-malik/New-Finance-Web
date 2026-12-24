import { Link } from "react-router-dom";
import { ArrowRight, CircleAlert, CircleCheck } from "lucide-react";
import {
  CREDIT_SCORE_FLOOR,
  tenureText,
  type EligibilityOutcome,
  type ProductSpec,
} from "./models";
import { formatINRRounded } from "../../utils/formatters";
import { SERIF } from "./formState";
import { primaryButtonClass } from "./fieldControls";
import type { ResultView } from "./apiResult";

const EligibilityResultPanel = ({
  result,
  view,
  lowCreditScore,
  onApply,
}: {
  result: { outcome: EligibilityOutcome; product: ProductSpec };
  view: ResultView;
  lowCreditScore: boolean;
  onApply: () => void;
}) => {
  const { outcome, product } = result;
  const { shownHeadline, shownHeadlineLabel, caps, capacityCap, securityCap, summary, basedOn } = view;

  return (
    <section id="eligibility-result" className="w-full scroll-mt-28">
      <div className="overflow-hidden rounded-2xl border border-(--border-subtle) bg-white shadow-[0_12px_32px_-24px_rgba(6,106,156,0.5)]">
        <div
          className={`px-6 py-6 text-white md:px-7 md:py-7 ${
            outcome.eligible
              ? "bg-linear-to-br from-(--brand-teal-deep) via-(--brand-teal-deep) to-(--brand-teal)"
              : "bg-linear-to-br from-amber-800 to-amber-600"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
              {outcome.eligible
                ? product.family === "turnover"
                  ? "Best case"
                  : shownHeadlineLabel
                : "Your estimate"}
            </p>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25"
            >
              {outcome.eligible ? (
                <CircleCheck className="h-5 w-5" strokeWidth={1.8} />
              ) : (
                <CircleAlert className="h-5 w-5" strokeWidth={1.8} />
              )}
            </span>
          </div>

          {outcome.eligible ? (
            <p
              className="mt-4 flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-[28px] font-bold leading-none tabular-nums sm:text-[40px]"
              style={SERIF}
            >
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/75 sm:text-xs sm:tracking-[0.14em]">
                Approx.
              </span>
              <span className="whitespace-nowrap">{formatINRRounded(shownHeadline)}</span>
            </p>
          ) : (
            <p className="mt-3 text-[24px] font-bold leading-tight sm:text-[28px]">We can't estimate an amount yet</p>
          )}

          <p className="mt-2.5 text-[13px] font-medium leading-5 text-white/85">
            {outcome.eligible
              ? product.family === "wc" || product.family === "turnover"
                ? `${outcome.roi}% p.a. · reviewed every year`
                : `${outcome.roi}% p.a. · ${tenureText(outcome.months)}`
              : "Adjust a detail or two and check again."}
          </p>
        </div>

        <div className="p-6 md:p-7">
          {outcome.eligible && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {summary.map((stat) => (
                <div
                  key={stat.label}
                  className="min-w-0 rounded-xl border border-(--border-subtle) bg-(--surface-muted) px-3.5 py-3"
                >
                  <p className="text-[11px] font-bold uppercase leading-4 tracking-[0.08em] text-slate-500">{stat.label}</p>
                  <p className="mt-1 break-words text-base font-bold tabular-nums text-(--brand-navy)">{stat.value}</p>
                </div>
              ))}
            </div>
          )}

          {outcome.eligible && !outcome.message && caps.length > 1 && product.family !== "turnover" && product.family !== "wc" && (
            <p className="mt-3 text-[13px] leading-5 text-slate-600">
              {capacityCap && securityCap ? (
                capacityCap.value > securityCap.value ? (
                  <>
                    Your income can repay {formatINRRounded(capacityCap.value)}, but the security you offer supports
                    only {formatINRRounded(securityCap.value)}. A bank or NBFC can lend up to the lower figure —{" "}
                    <strong className="font-bold text-(--brand-navy)">{formatINRRounded(shownHeadline)}</strong>.
                  </>
                ) : capacityCap.value < securityCap.value ? (
                  <>
                    The security supports {formatINRRounded(securityCap.value)}, but your income can repay only{" "}
                    {formatINRRounded(capacityCap.value)}. A bank or NBFC can lend up to the lower figure —{" "}
                    <strong className="font-bold text-(--brand-navy)">{formatINRRounded(shownHeadline)}</strong>.
                  </>
                ) : (
                  <>
                    Your income and the security you offer both support{" "}
                    <strong className="font-bold text-(--brand-navy)">{formatINRRounded(shownHeadline)}</strong>, so
                    that is what a bank or NBFC can lend.
                  </>
                )
              ) : (
                "You get the lowest of these — the smallest figure becomes your estimate."
              )}
            </p>
          )}

          {outcome.message && (
            <p className={`text-sm leading-6 text-slate-600 ${outcome.eligible ? "mt-5" : ""}`}>{outcome.message}</p>
          )}

          {outcome.eligible && lowCreditScore && (
            <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-[13px] leading-5 text-red-800">
                As per your income, existing EMI obligations and the security offered, the amount a lender may offer is{" "}
                {formatINRRounded(shownHeadline)}. However, your CIBIL score is below {CREDIT_SCORE_FLOOR}. In such
                cases, the lender may offer a higher interest rate (ROI), reduce the eligible loan amount, or reject the
                application altogether. The final decision rests solely with the bank or NBFC.
              </p>
              <p className="mt-2 text-[13px] font-medium leading-5 text-slate-700">
                Suggestion:{" "}
                <Link
                  to="/how-to-improve-credit-score"
                  className="font-semibold text-(--brand-navy) underline underline-offset-2 hover:text-(--brand-navy-deep)"
                >
                  learn how to improve your credit score
                </Link>
                .
              </p>
            </div>
          )}

          <p className="mt-3 text-xs leading-5 text-slate-500">{basedOn}</p>

          {product.family === "lrd" && (
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Loan eligibility shown is indicative and subject to property valuation, tenant profile, lease
              documentation, lender policies, credit assessment and final approval. Actual loan amount may vary.
            </p>
          )}

          {outcome.eligible && (
            <div className="mt-6 border-t border-(--border-subtle) pt-5">
              <button type="button" onClick={onApply} className={primaryButtonClass}>
                Apply for {product.label}
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          )}

          {outcome.eligible && (
            <p className="mt-4 text-xs leading-5 text-slate-500">
              This is an indicative estimate, not a sanction. Final terms depend on the lender's credit policy, credit
              bureau report and document verification.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default EligibilityResultPanel;
