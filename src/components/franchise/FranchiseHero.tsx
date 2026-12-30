import { Link } from "react-router-dom";
import Button from "../ui/Button";
import FranchiseIcon from "../ui/FranchiseIcon";

interface FranchiseHeroProps {
  /** Opens the Franchisee application popup. */
  onApply: () => void;
}

const FranchiseHero = ({ onApply }: FranchiseHeroProps) => {
  return (
    <section
      className="franchise-hero relative mt-(--header-h) flex w-full items-center overflow-hidden px-6 py-12 md:px-8 md:py-20"
      style={{ background: "linear-gradient(125deg,#0b1730 0%,#123f6b 46%,#0f7ba8 78%,#17a08a 100%)" }}
    >
      {/* Decorative rings + glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-32 border-white/5" />
      <div className="pointer-events-none absolute -bottom-40 left-1/5 h-96 w-96 rounded-full border-40 border-white/5" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(242,242,49,0.55),transparent)" }}
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] lg:items-center lg:gap-14">
          {/* Copy — left */}
          <div>
            <span
              className="mx-auto flex w-fit items-center justify-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] lg:inline-flex lg:items-center"
              style={{ background: "rgba(38,174,144,0.18)", color: "#7fe3cb", border: "1px solid rgba(38,174,144,0.35)" }}
            >
              <FranchiseIcon name="handshake" className="h-3.5 w-3.5" />
              Franchise Opportunity
            </span>

            <h1 className="mt-5 text-[28px] font-extrabold leading-[1.1] tracking-tight text-white md:text-[48px] text-center lg:text-left">
              Build Your Own Financial Service Business with{" "}
              <span style={{ color: "var(--brand-yellow)" }}>Indexia Finance</span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/75 text-center md:mx-auto md:text-base lg:mx-0 lg:text-left">
              Earn among the highest payouts on secured and unsecured loans, investment products and FDI — with
              partner banks and NBFCs behind every case.
            </p>
          </div>

          {/* Actions — right */}
          <div className="flex flex-col gap-3 lg:items-stretch md:flex-row lg:flex-col">
            <Button
              size="lg"
              onClick={onApply}
              className="w-full justify-center shadow-lg"
              style={{ background: "var(--brand-yellow)", color: "#0b1730" }}
            >
              Apply to be a Franchisee
            </Button>
            <Link
              to="/contact"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-6 py-3 text-[15px] font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 active:translate-y-0 active:scale-[0.98] active:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FranchiseHero;
