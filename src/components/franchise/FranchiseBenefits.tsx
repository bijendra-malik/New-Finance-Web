import FranchiseIcon from "../ui/FranchiseIcon";
import SectionShell from "./SectionShell";
import { cx } from "../ui/cx";
import { CARD, CARD_HOVER, ICON_TILE, TILE_GRADIENT } from "./franchiseStyles";
import { BENEFITS } from "./franchiseData";

/** Section 6 — eight benefit cards. */
const FranchiseBenefits = () => (
  <SectionShell
    id="benefits"
    eyebrow="Why Indexia"
    title={
      <>
        Why Become an <span className="text-(--brand-teal)">Indexia Franchisee?</span>
      </>
    }
    subtitle="What you actually get from the franchise — no income projections and no approval guarantees, just the working arrangement."
  >
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {BENEFITS.map((b) => (
        <article key={b.title} className={cx(CARD, CARD_HOVER, "group relative overflow-hidden p-5")}>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-0.75 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
            style={TILE_GRADIENT}
          />
          <span className={cx(ICON_TILE, "h-11 w-11")} style={TILE_GRADIENT}>
            <FranchiseIcon name={b.icon} filled className="h-5 w-5" />
          </span>
          <h3 className="mt-4 text-[15px] font-bold leading-snug tracking-tight text-slate-900">{b.title}</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{b.desc}</p>
        </article>
      ))}
    </div>
  </SectionShell>
);

export default FranchiseBenefits;
