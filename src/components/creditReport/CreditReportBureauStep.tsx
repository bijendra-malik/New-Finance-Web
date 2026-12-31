import { Check, Loader2 } from "lucide-react";
import type { CreditBureauOption } from "../../constants/creditBureaus";

interface CreditReportBureauStepProps {
  liveBureaus: readonly CreditBureauOption[];
  productsLoading: boolean;
  selectedId: string | null;
  selected: CreditBureauOption | null;
  onSelect: (id: CreditBureauOption["id"]) => void;
  onClose: () => void;
  onNext: () => void;
}

/** Step 1: choose a credit bureau. */
const CreditReportBureauStep = ({
  liveBureaus,
  productsLoading,
  selectedId,
  selected,
  onSelect,
  onClose,
  onNext,
}: CreditReportBureauStepProps) => (
  <>
    <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50 px-4 py-5">
      {productsLoading && (
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-(--brand-navy)" aria-hidden="true" />
          Loading latest bureau pricing…
        </p>
      )}
      <fieldset>
        <legend className="sr-only">Choose a Credit Bureau</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {liveBureaus.map((bureau, index) => {
            const isSelected = selectedId === bureau.id;
            return (
              <label key={bureau.id} className="relative block cursor-pointer">
                <input
                  type="radio"
                  name="credit-bureau"
                  value={bureau.id}
                  checked={isSelected}
                  onChange={() => onSelect(bureau.id)}
                  autoFocus={index === 0}
                  className="peer sr-only"
                />
                <div
                  className={`flex h-full flex-col rounded-2xl border-2 bg-white p-3.5 transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-(--brand-teal) peer-focus-visible:ring-offset-2 sm:p-5 ${isSelected
                      ? "border-(--brand-teal) shadow-[0_14px_32px_-22px_rgba(15,127,122,0.7)]"
                      : "border-slate-200 hover:border-(--brand-teal)/50"
                    }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.1em] sm:px-2.5 sm:text-[10px] ${isSelected
                            ? "bg-(--brand-teal) text-white"
                            : "bg-(--brand-teal-14) text-(--brand-navy)"
                          }`}
                      >
                        {bureau.badge}
                      </span>
                      <h3 className="mt-2 text-[15px] font-extrabold leading-tight text-slate-900 sm:text-base">
                        {bureau.name}
                      </h3>
                    </div>
                    <div className="w-[58px] shrink-0 text-right sm:w-auto">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        Report Price
                      </p>
                      <p className="mt-0.5 text-[23px] font-extrabold leading-none text-(--brand-navy) sm:text-[26px]">
                        {bureau.priceLabel}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2 text-[12.5px] leading-5 text-slate-500">{bureau.summary}</p>

                  <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
                    Advantages
                  </p>
                  <ul className="mt-2 flex-1 space-y-2">
                    {bureau.advantages.map((advantage) => (
                      <li
                        key={advantage}
                        className="flex items-start gap-2 text-[12.5px] leading-5 text-slate-700"
                      >
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-(--brand-teal-deep)"
                          strokeWidth={2.8}
                          aria-hidden="true"
                        />
                        {advantage}
                      </li>
                    ))}
                  </ul>

                  <span
                    aria-hidden="true"
                    className={`mt-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-extrabold ${isSelected ? "bg-(--brand-teal) text-white" : "bg-slate-100 text-slate-600"
                      }`}
                  >
                    {isSelected ? "Selected" : "Select this bureau"}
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
          onClick={onClose}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-[13px] font-bold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/40"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!selectedId}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-44) disabled:cursor-not-allowed disabled:opacity-50"
          style={{
            background: "linear-gradient(135deg, var(--brand-teal) 0%, var(--brand-navy) 100%)",
          }}
        >
          {selected ? `Continue with ${selected.shortName} · ${selected.priceLabel}` : "Choose a Bureau"}
        </button>
      </div>
    </div>
  </>
);

export default CreditReportBureauStep;
