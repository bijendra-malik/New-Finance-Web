import FranchiseIcon from "../ui/FranchiseIcon";
import SectionShell from "./SectionShell";
import PayoutShareViz from "./PayoutShareViz";
import { cx } from "../ui/cx";
import { CARD, CARD_HOVER, ICON_TILE, TILE_GRADIENT } from "./franchiseStyles";
import { MAX_PAYOUTS } from "./franchiseData";

const FranchisePayout = () => (
  <SectionShell
    id="payouts"
    eyebrow="Payout Potential"
    title={
      <>
        What a <span className="text-(--brand-teal)">Payout</span> Looks Like
      </>
    }
    subtitle="Payout Rates Are Set by the Lender and the Product. Your Share of an Eligible Payout Is Fixed at the Split Below."
    tone="tint"
  >
    {/* Ceiling rates */}
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      {MAX_PAYOUTS.map((p) => (
        <article
          key={p.id}
          className={cx(CARD, CARD_HOVER, "group relative overflow-hidden p-4 sm:p-5 md:p-6")}
        >
          <div className="absolute inset-x-0 top-0 h-1" style={TILE_GRADIENT} />

          <div className="relative grid grid-cols-1 items-start gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="flex min-w-0 items-center gap-3">
              <span className={cx(ICON_TILE, "h-11 w-11")} style={TILE_GRADIENT}>
                <FranchiseIcon name={p.icon} filled className="h-5.5 w-5.5" />
              </span>
              <h3 className="min-w-0 text-base font-bold leading-tight tracking-tight text-slate-900 sm:text-lg">
                {p.title}
              </h3>
            </div>
            <div className="flex w-full items-center justify-between rounded-xl bg-(--brand-navy-14) px-3 py-2 sm:block sm:w-auto sm:text-right">
              <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">{p.caption}</p>
              <p className="whitespace-nowrap text-[22px] font-extrabold leading-none tracking-tight text-(--brand-navy) sm:mt-0.5 sm:text-[26px]">
                {p.rate}
              </p>
            </div>
          </div>

          <p className="mt-3 text-[13px] leading-relaxed text-slate-600 sm:mt-4 sm:text-sm">{p.desc}</p>
          <p className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5 text-[11.5px] font-medium leading-relaxed text-slate-600 sm:mt-4 sm:px-3.5 sm:text-xs">
            Ceiling rate for eligible cases — not a fixed or guaranteed rate.
          </p>
        </article>
      ))}
    </div>

    {/* The split — bar + worked rupee example, shared with any future partner dashboard. */}
    <div className={cx(CARD, "mt-5 p-4 sm:mt-6 sm:p-6 md:p-8")}>
      <PayoutShareViz />
    </div>
  </SectionShell>
);

export default FranchisePayout;
