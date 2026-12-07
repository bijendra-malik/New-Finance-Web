import { useState } from "react";
import { UserPlus, X } from "lucide-react";
import type { FormState } from "../formState";
import { AmountField } from "../fieldControls";

interface Props {
  form: FormState;
  set: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
  incomeField: "coApplicantIncome" | "commercialCoApplicant";
  id: string;
  incomeLabel: string;
  incomeHint: string;
  emiLabel: string;
  emiHint: string;
}

const CoApplicantFields = ({ form, set, incomeField, id, incomeLabel, incomeHint, emiLabel, emiHint }: Props) => {
  const [open, setOpen] = useState(false);

  const remove = () => {
    set(incomeField, "");
    set("coApplicantEmi", "");
    setOpen(false);
  };

  // Collapsed: an optional add-on the applicant can choose, not a stray chip.
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex w-full cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white px-3.5 py-3 text-left transition-colors hover:border-(--brand-teal) hover:bg-(--brand-teal-14) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-33)"
      >
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-(--brand-teal-33) bg-(--brand-teal-14) text-(--brand-teal-deep) transition-colors group-hover:bg-white"
        >
          <UserPlus className="h-4 w-4" strokeWidth={2} />
        </span>
        <span className="min-w-0">
          <span className="block text-[12.5px] font-bold text-(--brand-navy)">Add Co-Applicant</span>
          <span className="mt-0.5 block text-[11.5px] leading-4 text-slate-500">
            Optional — their income and EMIs are counted with yours.
          </span>
        </span>
      </button>
    );
  }

  return (
    <fieldset className="rounded-xl border border-(--border-subtle) bg-white p-3.5 shadow-(--shadow-xs) sm:p-4">
      <legend className="sr-only">Co-applicant details</legend>

      <div className="mb-3.5 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(--surface-tint) text-(--brand-teal-deep) ring-1 ring-(--brand-teal-26)"
          >
            <UserPlus className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-bold leading-5 text-(--text-strong)">Co-applicant</p>
            <p className="text-[11.5px] leading-4 text-slate-500">Counted with your income and EMIs.</p>
          </div>
        </div>

        <button
          type="button"
          onClick={remove}
          className="flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-200"
        >
          <X aria-hidden="true" className="h-3 w-3" strokeWidth={2.5} />
          Remove
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <AmountField
          id={id}
          label={incomeLabel}
          value={form[incomeField]}
          onChange={(next) => set(incomeField, next)}
          placeholder="e.g. 60,000"
          hint={incomeHint}
        />
        <AmountField
          id={`${id}-emi`}
          label={emiLabel}
          value={form.coApplicantEmi}
          onChange={(next) => set("coApplicantEmi", next)}
          placeholder="e.g. 5,000"
          hint={emiHint}
        />
      </div>
    </fieldset>
  );
};

export default CoApplicantFields;
