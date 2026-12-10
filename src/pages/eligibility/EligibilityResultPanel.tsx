import { Link } from "react-router-dom";
import {
  CREDIT_SCORE_FLOOR,
  tenureText,
  type EligibilityOutcome,
  type ProductSpec,
} from "./models";
import { formatINRRounded } from "../../utils/formatters";
import { SERIF } from "./formState";
import type { ResultView } from "./assessment";
import OdCcResult from "./OdCcResult";
import WorkingCapitalResult from "./WorkingCapitalResult";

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
    <section id="eligibility-result" className="order-2 w-full scroll-mt-28">
      <div className="mb-3 flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-(--brand-teal-deep) text-[11px] font-black text-white shadow-(--shadow-xs)"
        >
          3
        </span>
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Your Estimate</span>
      </div>
      <div className="overflow-hidden rounded-2xl border border-(--border-subtle) bg-white shadow-[0_12px_32px_-24px_rgba(6,106,156,0.5)]">
        <div
          className="px-6 py-6 text-white md:px-7 md:py-7"
          style={{
            background: outcome.eligible
              ? "linear-gradient(135deg,var(--brand-teal-deep) 0%,#13908a 60%,var(--brand-teal) 100%)"
              : "linear-gradient(135deg,#7c2d12 0%,#b45309 100%)",
          }}
        >
          <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
            {outcome.eligible
              ? product.family === "turnover"
                ? "Best case"
                : shownHeadlineLabel
              : "Your estimate"}
          </p>
          {outcome.eligible ? (
            <p
              className="mt-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-[28px] font-bold leading-none tabular-nums sm:text-[40px]"
              style={SERIF}
            >
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/70 sm:text-[12px] sm:tracking-[0.14em]">
                Approx.
              </span>
              <span className="whitespace-nowrap">{formatINRRounded(shownHeadline)}</span>
            </p>
          ) : (
            <p className="mt-2 text-[26px] font-bold leading-tight">We can't estimate an amount yet</p>
          )}
          <p className="mt-2 text-[13px] text-white/80">
            {outcome.eligible
              ? product.family === "wc" || product.family === "turnover"
                ? `${outcome.roi}% p.a. · reviewed every year`
                : `${outcome.roi}% p.a. · ${tenureText(outcome.months)}`
              : "Adjust a detail or two and check again."}
          </p>
        </div>

        <div className="p-6 md:p-7">
          {product.family === "wc" && outcome.workCapital ? (
            <OdCcResult data={outcome.workCapital} />
          ) : product.family === "turnover" && outcome.wcLoan ? (
            <WorkingCapitalResult data={outcome.wcLoan} />
          ) : (
            outcome.eligible && (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {summary.map((stat) => (
                  <div
                    key={stat.label}
                    className="min-w-0 rounded-xl border border-(--border-subtle) bg-(--surface-muted) px-3.5 py-3"
                  >
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">{stat.label}</p>
                    <p className="mt-1 text-[15px] font-bold tabular-nums text-(--brand-navy)">{stat.value}</p>
                  </div>
                ))}
              </div>
            )
          )}

          {outcome.eligible && !outcome.message && caps.length > 1 && product.family !== "turnover" && product.family !== "wc" && (
            <p className="mt-2.5 text-[12.5px] leading-5 text-slate-600">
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
              <p className="text-[13px] leading-5 text-red-700">
                As per your income, existing EMI obligations and the security offered, the amount a lender may offer is{" "}
                {formatINRRounded(shownHeadline)}. However, your CIBIL score is below {CREDIT_SCORE_FLOOR}. In such
                cases, the lender may offer a higher interest rate (ROI), reduce the eligible loan amount, or reject the
                application altogether. The final decision rests solely with the bank or NBFC.
              </p>
              <p className="mt-2 text-[13px] font-semibold leading-5 text-emerald-700">
                Suggestion:{" "}
                <Link
                  to="/how-to-improve-credit-score"
                  className="underline underline-offset-2 hover:text-emerald-900"
                >
                  need to improve your credit score
                </Link>
                .
              </p>
            </div>
          )}

          {outcome.suggestions.length > 0 && (
            <ul className="mt-3 space-y-1.5 rounded-xl bg-amber-50 p-4 text-[13px] leading-5 text-amber-900">
              {outcome.suggestions.map((suggestion) => (
                <li key={suggestion} className="flex gap-2">
                  <span aria-hidden="true">•</span>
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-3 text-[12px] text-slate-400">{basedOn}</p>

          {product.family === "lrd" && (
            <p className="mt-3 text-[11px] leading-5 text-slate-400">
              Loan eligibility shown is indicative and subject to property valuation, tenant profile, lease
              documentation, lender policies, credit assessment and final approval. Actual loan amount may vary.
            </p>
          )}

          {outcome.eligible && (
            <div className="mt-6 flex flex-col gap-2.5 border-t border-(--border-subtle) pt-5 sm:flex-row">
              <button
                type="button"
                onClick={onApply}
                className="flex-1 cursor-pointer rounded-xl px-5 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
                style={{
                  background: "linear-gradient(135deg,var(--brand-teal-deep) 0%,#13908a 60%,var(--brand-teal) 100%)",
                }}
              >
                Apply for {product.label} →
              </button>
            </div>
          )}

          {outcome.eligible && (
            <p className="mt-4 text-[11px] leading-5 text-slate-400">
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
