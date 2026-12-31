import FranchiseIcon from "../ui/FranchiseIcon";
import SectionShell from "./SectionShell";
import { cx } from "../ui/cx";
import {
  CARD,
  CARD_HOVER,
  ICON_TILE,
  TILE_GRADIENT,
  TILE_GRADIENT_NAVY,
} from "./franchiseStyles";
import { JOURNEY_STEPS } from "./franchiseData";

const LANES = [
  {
    title: "You Build the Customer Side",
    desc: "Your market, your customer relationships and the leads you submit.",
  },
  {
    title: "Indexia Runs the Lender Side",
    desc: "Product fit, lender coordination, documentation and processing through partner banks and NBFCs.",
  },
];

const FranchiseJourney = () => (
  <SectionShell
    id="how-it-works"
    eyebrow="The Model"
    title={
      <>
        How the <span className="text-(--brand-teal)">Franchise Model Works</span>
      </>
    }
    subtitle="Six Steps from Application to Payout. Step 5 Depends on the Customer and the Lender, Not on the Franchisee."
    tone="tint"
  >
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {JOURNEY_STEPS.map((step) => (
        <li
          key={step.id}
          className={cx(
            "group relative flex flex-col rounded-2xl bg-white p-5",
            step.external
              ? "border border-dashed border-(--brand-navy-44)"
              : cx(CARD_HOVER, "ring-1 ring-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"),
          )}
        >
          <div className="mb-4 flex items-center justify-between">
            <span
              className={cx(ICON_TILE, "h-11 w-11")}
              style={step.external ? TILE_GRADIENT_NAVY : TILE_GRADIENT}
            >
              <FranchiseIcon name={step.icon} filled className="h-5 w-5" />
            </span>
            <span
              className="text-[26px] font-extrabold leading-none tracking-tight"
              style={{ color: "var(--brand-navy-22)" }}
            >
              {step.id}
            </span>
          </div>

          <h3 className="text-[15.5px] font-bold leading-snug tracking-tight text-slate-900">{step.title}</h3>
          <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate-600">{step.desc}</p>

          {step.external && (
            <p className="mt-4 inline-flex w-fit items-center rounded-full bg-(--brand-navy-14) px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-(--brand-navy)">
              Outside the Franchisee&apos;s Control
            </p>
          )}
        </li>
      ))}
    </ol>

    <div
      aria-hidden="true"
      className="mt-5 h-1 w-full rounded-full"
      style={{ background: "linear-gradient(90deg, transparent 0%, var(--brand-teal) 18%, var(--brand-navy) 82%, transparent 100%)" }}
    />

    <div className="mt-5 grid gap-4 md:grid-cols-2">
      {LANES.map((lane, i) => (
        <div key={lane.title} className={cx(CARD, "flex items-start gap-3.5 p-5")}>
          <span className={cx(ICON_TILE, "h-10 w-10")} style={TILE_GRADIENT}>
            <FranchiseIcon name={i === 0 ? "user" : "network"} filled className="h-4.5 w-4.5" />
          </span>
          <div>
            <h3 className="text-[14.5px] font-bold leading-snug tracking-tight text-slate-900">{lane.title}</h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{lane.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </SectionShell>
);

export default FranchiseJourney;
