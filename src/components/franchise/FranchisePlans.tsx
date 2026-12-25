import FranchiseIcon from "../ui/FranchiseIcon";
import SectionShell from "./SectionShell";
import { cx } from "../ui/cx";
import { ICON_TILE, TILE_GRADIENT_NAVY } from "./franchiseStyles";
import {
  AGREEMENT_FEE,
  AGREEMENT_FEE_NOTE,
  type FranchisePlan,
} from "./franchiseData";

interface FranchisePlansProps {
  plans: FranchisePlan[];
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  selectedPlanId: string | null;
  onSelectPlan: (plan: FranchisePlan) => void;
}

const Check = () => (
  <span className="flex h-4 w-4 shrink-0 items-center justify-center text-(--brand-teal-deep)">
    <FranchiseIcon name="check" className="h-3.5 w-3.5" strokeWidth={2.8} />
  </span>
);

const SKELETON_CARD =
  "flex min-h-72 flex-col rounded-2xl bg-white p-5 ring-1 ring-slate-200/80";

const FranchisePlans = ({
  plans,
  loading = false,
  error = "",
  onRetry,
  selectedPlanId,
  onSelectPlan,
}: FranchisePlansProps) => (
  <SectionShell
    id="plans"
    eyebrow="Franchise Investment"
    title={
      <>
        Choose a Plan That <span className="text-(--brand-teal)">Fits Your Business</span>
      </>
    }
    subtitle="Every plan is published with its fee, validity period and renewal terms. The longest tenure carries the lowest effective monthly cost; prices are exclusive of GST."
  >
    {loading && (
      <div
        className="grid gap-5 sm:grid-cols-3 xl:grid-cols-5"
        aria-busy="true"
        aria-label="Loading franchise plans"
      >
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className={SKELETON_CARD}>
            <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
            <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-slate-100" />
            <div className="mt-6 h-7 w-3/5 animate-pulse rounded bg-slate-100" />
            <div className="mt-6 space-y-2 border-t border-dashed border-slate-200 pt-4">
              <div className="h-3 w-4/5 animate-pulse rounded bg-slate-100" />
              <div className="h-3 w-3/5 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    )}

    {!loading && error && plans.length === 0 && (
      <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-5 py-6 text-center">
        <p className="text-sm font-semibold text-red-600">{error}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 cursor-pointer rounded-lg bg-(--brand-navy) px-4 py-2 text-[13px] font-bold text-white transition hover:bg-(--brand-navy-deep) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)"
          >
            Retry
          </button>
        )}
      </div>
    )}

    {!loading && plans.length > 0 && (
      <div className="grid gap-5 sm:grid-cols-3 xl:grid-cols-5">
        {plans.map((plan) => {
          const selected = selectedPlanId === plan.id;
          const accent = plan.recommended || selected;

          return (
            <article
              key={plan.id}
              className={cx(
                "relative flex flex-col rounded-2xl bg-white p-5 transition-all duration-300",
                accent
                  ? "ring-2 ring-(--brand-teal) shadow-[0_18px_36px_-22px_rgba(38,174,144,0.55)]"
                  : "ring-1 ring-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:-translate-y-1 hover:ring-(--brand-teal-33) hover:shadow-[0_18px_36px_-20px_rgba(6,106,156,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
              )}
            >
              {plan.badge && (
                <span
                  className="absolute -top-3 left-5 whitespace-nowrap rounded-full px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-widest text-white shadow-sm md:left-1/2 md:-translate-x-1/2"
                  style={TILE_GRADIENT_NAVY}
                >
                  {plan.badge} — {plan.duration}
                </span>
              )}

              <div className={plan.badge ? "pt-3" : ""}>
                <h3 className="text-base font-extrabold tracking-tight text-slate-900">{plan.name}</h3>
                <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-(--brand-navy)">
                  <FranchiseIcon name="clock" className="h-3.5 w-3.5" strokeWidth={2.2} />
                  {plan.duration}
                </div>
              </div>

              <p className="mt-4 flex flex-wrap items-baseline gap-x-1.5 text-[26px] font-extrabold leading-none tracking-tight text-slate-900">
                {plan.fee.split(" + GST")[0]}
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  + GST
                </span>
              </p>

              <ul className="mt-4 flex-1 space-y-2 border-t border-dashed border-slate-200 pt-4 text-[13px] leading-relaxed text-slate-600">
                <li className="flex items-start gap-2">
                  <Check />
                  <span>Franchise access for {plan.duration.toLowerCase()}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check />
                  <span>Renewal: {plan.renewal}</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => onSelectPlan(plan)}
                className={cx(
                  "mt-5 w-full cursor-pointer rounded-xl py-2.5 text-center text-[13px] font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2",
                  selected
                    ? "bg-(--brand-navy) text-white shadow-sm hover:bg-(--brand-navy-deep)"
                    : accent
                      ? "bg-(--brand-teal-14) text-(--brand-navy) hover:bg-(--brand-teal-20)"
                      : "border border-slate-300 bg-white text-(--brand-navy) hover:border-(--brand-teal) hover:bg-(--brand-teal-14)",
                )}
              >
                {selected ? "Selected ✓" : "Select this plan"}
              </button>
            </article>
          );
        })}
      </div>
    )}

    <p className="mt-5 text-[13px] leading-relaxed text-slate-500">
      All fees are exclusive of GST. Renewal charges for the shorter plans are as communicated at the time of
      renewal.
    </p>

    {/* Agreement fee */}
    <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-dashed border-(--brand-navy-44) bg-(--brand-navy-14) p-5 md:flex-row md:items-center md:justify-between md:p-6">
      <div className="flex items-start gap-4">
        <span className={cx(ICON_TILE, "h-11 w-11")} style={TILE_GRADIENT_NAVY}>
          <FranchiseIcon name="doc" filled className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-(--brand-navy)">
            Franchisee Agreement Fee
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{AGREEMENT_FEE_NOTE}</p>
        </div>
      </div>
      <p className="shrink-0 text-[26px] font-extrabold tracking-tight text-(--brand-navy)">{AGREEMENT_FEE}</p>
    </div>
  </SectionShell>
);

export default FranchisePlans;
