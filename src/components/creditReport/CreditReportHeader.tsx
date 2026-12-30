import { ShieldCheck, X } from "lucide-react";
import type { CreditBureauOption } from "../../constants/creditBureaus";
import type { ModalStep } from "./creditReportValidation";

interface CreditReportHeaderProps {
  step: ModalStep;
  selected: CreditBureauOption | null;
  onClose: () => void;
}

/** Gradient header of the credit report modal. */
const CreditReportHeader = ({ step, selected, onClose }: CreditReportHeaderProps) => (
  <div
    className="relative shrink-0 overflow-hidden px-4 py-4 pr-14 text-white sm:px-7 sm:py-5 sm:pr-16"
    style={{ background: "linear-gradient(125deg,#0b1730 0%,#123f6b 50%,#0f7ba8 78%,#17a08a 100%)" }}
  >
    <div className="flex min-w-0 items-start gap-3.5 sm:items-center sm:gap-4">
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/12 shadow-inner shadow-white/10 backdrop-blur-sm sm:h-12 sm:w-12"
        aria-hidden="true"
      >
        <ShieldCheck className="h-5 w-5 text-(--brand-yellow) sm:h-6 sm:w-6" strokeWidth={2.2} />
      </span>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-(--brand-yellow)" aria-hidden="true" />
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-(--brand-yellow) sm:text-[11px]">
            {step === "bureau" ? "Credit score & report" : `Step 2 of 2 · ${selected?.shortName ?? ""}`}
          </p>
        </div>
        <h2
          id="credit-report-modal-title"
          className="mt-1 text-[20px] font-extrabold leading-tight tracking-tight text-white sm:text-[24px]"
        >
          {step === "bureau" ? "Choose Your Credit Bureau" : "Enter Your Details"}
        </h2>
        <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[11.5px] leading-snug text-white/85 sm:text-[12.5px]">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
            Soft Enquiry · No Score Impact
          </span>
          <span className="text-white/80">
            {step === "bureau"
              ? "Compare both RBI-licensed bureaus below."
              : `${selected?.name ?? "Selected bureau"} · ${selected?.priceLabel ?? ""}`}
          </span>
        </div>
      </div>
    </div>
    <button
      type="button"
      onClick={onClose}
      aria-label="Close"
      className="absolute right-3 top-3 shrink-0 cursor-pointer rounded-xl border border-white/25 bg-white/10 p-2 text-white/80 transition-colors hover:border-white/40 hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:right-4 sm:top-4"
    >
      <X className="h-4 w-4" aria-hidden="true" />
    </button>
  </div>
);

export default CreditReportHeader;
