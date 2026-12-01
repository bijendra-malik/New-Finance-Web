import { useState } from "react";
import type { FormState } from "../formState";
import { AddFieldButton, AmountField, RemoveButton } from "../fieldControls";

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

  if (!open) return <AddFieldButton label="Add Co-Applicant" onClick={() => setOpen(true)} />;

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-(--brand-dark)">Co-applicant</p>
        <RemoveButton label="Remove" onClick={remove} />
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
    </div>
  );
};

export default CoApplicantFields;
