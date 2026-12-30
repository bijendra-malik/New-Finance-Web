import { Link } from "react-router-dom";
import FranchiseIcon from "../ui/FranchiseIcon";

interface FranchiseCTAProps {
  onApply: () => void;
}

const FranchiseCTA = ({ onApply }: FranchiseCTAProps) => {
  return (
    <section
      id="become-a-franchisor"
      className="franchise-anchor relative w-full overflow-hidden px-6 py-14 md:px-8 md:py-20"
      style={{ background: "linear-gradient(125deg,#0b1730 0%,#123f6b 50%,#0f7ba8 78%,#17a08a 100%)" }}
    >
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full border-24 border-white/5" />
      <div className="pointer-events-none absolute -right-28 bottom-0 h-80 w-80 rounded-full border-32 border-white/5" />

      <div className="relative mx-auto max-w-3xl text-center">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em]"
          style={{ background: "rgba(242,242,49,0.14)", color: "var(--brand-yellow)", border: "1px solid rgba(242,242,49,0.4)" }}
        >
          <FranchiseIcon name="scale" className="h-3.5 w-3.5" />
          Take the Next Step
        </span>

        <h2 className="mt-5 text-[30px] font-extrabold leading-[1.12] tracking-tight text-white md:text-[42px]">
          Ready to Build Your Financial Services Business?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75 md:text-base">
          Choose your franchise plan and take the first step toward building your customer network with Indexia
          Finance.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onApply}
            className="min-h-12 cursor-pointer rounded-xl px-7 py-3.5 text-[15px] font-bold shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            style={{ background: "var(--brand-yellow)", color: "#0b1730" }}
          >
            Apply for a Franchisee
          </button>
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/30 bg-white/5 px-7 py-3.5 text-[15px] font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 active:translate-y-0 active:scale-[0.98] active:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FranchiseCTA;
