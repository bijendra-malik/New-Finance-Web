import { useState } from "react";
import { Check, ShieldCheck, X } from "lucide-react";
import Modal from "../ui/Modal";
import { CREDIT_BUREAUS, creditBureauById, type CreditBureauId } from "../../constants/creditBureaus";

interface CreditReportModalProps {
  open: boolean;
  onClose: () => void;
  onChoose?: (bureauId: CreditBureauId) => void;
}

const CreditReportModal = ({ open, onClose, onChoose }: CreditReportModalProps) => {
  const [selectedId, setSelectedId] = useState<CreditBureauId | null>(null);
  const selected = creditBureauById(selectedId);

  const handleClose = () => {
    setSelectedId(null);
    onClose();
  };

  const handleContinue = () => {
    if (!selectedId) return;
    onChoose?.(selectedId);
    setSelectedId(null);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      labelledBy="credit-report-modal-title"
      maxWidth="max-w-2xl"
    >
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
                Credit score &amp; report
              </p>
            </div>
            <h2
              id="credit-report-modal-title"
              className="mt-1 text-[20px] font-extrabold leading-tight tracking-tight text-white sm:text-[24px]"
            >
              Choose Your Credit Bureau
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[11.5px] leading-snug text-white/85 sm:text-[12.5px]">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                Soft Enquiry · No Score Impact
              </span>
              <span className="text-white/80">Compare both RBI-licensed bureaus below.</span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute right-3 top-3 shrink-0 cursor-pointer rounded-xl border border-white/25 bg-white/10 p-2 text-white/80 transition-colors hover:border-white/40 hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:right-4 sm:top-4"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50 px-4 py-5">
        <fieldset>
          <legend className="sr-only">Choose a credit bureau</legend>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {CREDIT_BUREAUS.map((bureau, index) => {
              const selected = selectedId === bureau.id;
              return (
                <label key={bureau.id} className="relative block cursor-pointer">
                  <input
                    type="radio"
                    name="credit-bureau"
                    value={bureau.id}
                    checked={selected}
                    onChange={() => setSelectedId(bureau.id)}
                    autoFocus={index === 0}
                    className="peer sr-only"
                  />
                  <div
                    className={`flex h-full flex-col rounded-2xl border-2 bg-white p-4 transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-(--brand-teal) peer-focus-visible:ring-offset-2 sm:p-5 ${selected
                      ? "border-(--brand-teal) shadow-[0_14px_32px_-22px_rgba(15,127,122,0.7)]"
                      : "border-slate-200 hover:border-(--brand-teal)/50"
                      }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.1em] ${selected
                            ? "bg-(--brand-teal) text-white"
                            : "bg-(--brand-teal-14) text-(--brand-navy)"
                            }`}
                        >
                          {bureau.badge}
                        </span>
                        <h3 className="mt-2 text-base font-extrabold leading-tight text-slate-900">
                          {bureau.name}
                        </h3>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                          Price
                        </p>
                        <p className="mt-1 text-2xl font-extrabold leading-none text-(--brand-navy) sm:text-[26px]">
                          {bureau.priceLabel}
                        </p>
                      </div>
                    </div>

                    <p className="mt-2.5 text-[13px] leading-5 text-slate-600">{bureau.summary}</p>

                    <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                      Advantages
                    </p>
                    <ul className="mt-2.5 flex-1 space-y-2">
                      {bureau.advantages.map((advantage) => (
                        <li key={advantage} className="flex items-start gap-2.5 text-[13px] leading-5 text-slate-700">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-(--brand-teal-deep)"
                            strokeWidth={2.8}
                            aria-hidden="true"
                          />
                          {advantage}
                        </li>
                      ))}
                    </ul>

                    <span
                      aria-hidden="true"
                      className={`mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${selected
                        ? "bg-(--brand-teal) text-white"
                        : "bg-slate-100 text-slate-600"
                        }`}
                    >
                      {selected && <Check className="h-3 w-3" strokeWidth={3} />}
                      {selected ? "Selected" : "Select this bureau"}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-4">
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-[13px] font-bold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleContinue}
            disabled={!selectedId}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-44) disabled:cursor-not-allowed disabled:opacity-50"
            style={{ background: "linear-gradient(135deg, var(--brand-teal) 0%, var(--brand-navy) 100%)" }}
          >
            {selected ? `Continue with ${selected.shortName} · ${selected.priceLabel}` : "Choose a bureau"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default CreditReportModal;
