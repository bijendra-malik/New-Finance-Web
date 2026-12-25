import { UserPlus } from "lucide-react";
import type { FormState, FormSetter } from "../formState";
import { AmountField } from "../fieldControls";

interface Props {
  form: FormState;
  set: FormSetter;
  incomeField: "coApplicantIncome" | "commercialCoApplicant" | "monthlyIncome";
  emiField?: "coApplicantEmi" | "existingEmi";
  title?: string;
  id: string;
  incomeLabel: string;
  incomeHint: string;
  emiLabel: string;
  emiHint: string;
  errors?: Record<string, string>;
}

const CoApplicantFields = ({
  form,
  set,
  incomeField,
  emiField = "coApplicantEmi",
  title = "Co-Applicant",
  id,
  incomeLabel,
  incomeHint,
  emiLabel,
  emiHint,
  errors,
}: Props) => {
  return (
    <fieldset className="rounded-2xl border border-(--border-subtle) bg-white p-4 sm:p-5">
      <legend className="sr-only">{title} details</legend>

      <div className="mb-4 flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--surface-tint) text-(--brand-teal-deep) ring-1 ring-inset ring-(--brand-teal-26)"
        >
          <UserPlus className="h-4 w-4" strokeWidth={1.9} />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-bold leading-5 text-(--text-strong)">
            {title}
            <span className="ml-1 text-red-600" aria-hidden="true">
              *
            </span>
          </p>
          <p className="mt-0.5 text-xs leading-4 text-slate-500">
            Required — add the {title.toLowerCase()}'s income and existing EMIs.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <AmountField
          id={id}
          label={incomeLabel}
          value={form[incomeField]}
          onChange={(next) => set(incomeField, next)}
          placeholder="e.g. 60,000"
          hint={incomeHint}
          error={errors?.[incomeField]}
          required
        />
        <AmountField
          id={`${id}-emi`}
          label={emiLabel}
          value={form[emiField]}
          onChange={(next) => set(emiField, next)}
          placeholder="e.g. 5,000"
          hint={emiHint}
          error={errors?.[emiField]}
          required
        />
      </div>
    </fieldset>
  );
};

export default CoApplicantFields;
