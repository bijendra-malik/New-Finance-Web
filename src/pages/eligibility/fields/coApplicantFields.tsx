import { UserPlus } from "lucide-react";
import { OCCUPATIONS, incomeIsAnnual, type FormState } from "../formState";
import { AmountField } from "../fieldControls";
import OccupationFilter from "./OccupationFilter";

interface Props {
  form: FormState;
  set: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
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
  const annual = incomeIsAnnual(form.coApplicantOccupation);
  const resolvedIncomeLabel = annual ? incomeLabel.replace(/monthly/gi, "Annual") : incomeLabel;
  const resolvedIncomeHint = annual ? "Net Profit After Tax Deduction" : incomeHint;

  return (
  <fieldset className="rounded-xl border border-(--border-subtle) bg-white p-3.5 shadow-(--shadow-xs) sm:p-4">
    <legend className="sr-only">{title} details</legend>

    <div className="mb-3.5 flex items-start gap-2.5">
      <span
        aria-hidden="true"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(--surface-tint) text-(--brand-teal-deep) ring-1 ring-(--brand-teal-26)"
      >
        <UserPlus className="h-3.5 w-3.5" strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <p className="text-[12.5px] font-bold leading-5 text-(--text-strong)">
          {title}
          <span className="ml-1 text-red-600" aria-hidden="true">
            *
          </span>
        </p>
        <p className="text-[11.5px] leading-4 text-slate-500">
          Required — add the {title.toLowerCase()}'s income and existing EMIs.
        </p>
      </div>
    </div>

    <div className="mb-4">
      <OccupationFilter
        value={form.coApplicantOccupation}
        options={OCCUPATIONS}
        onChange={(next) => set("coApplicantOccupation", next)}
        label={`${title} Occupation`}
      />
    </div>

    <div className="grid gap-4 sm:grid-cols-2">
      <AmountField
        id={id}
        label={resolvedIncomeLabel}
        value={form[incomeField]}
        onChange={(next) => set(incomeField, next)}
        placeholder={annual ? "e.g. 12,00,000" : "e.g. 60,000"}
        hint={resolvedIncomeHint}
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
