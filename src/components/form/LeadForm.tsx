import { useState, type SyntheticEvent } from "react";
import { ArrowRight, Check, CircleAlert, LoaderCircle } from "lucide-react";
import { type LeadFieldConfig, validateLeadValues } from "./leadFormConfig";
import LeadField from "./LeadField";
import { advanceOnEnter } from "../../utils/enterToNext";

interface LeadFormProps {
  fields: readonly LeadFieldConfig[];
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  onSubmit?: (values: Record<string, string>) => Promise<string | void>;
  submitErrorMessage?: string;
}

/** Enquiry form shared by the Contact and Advertise With Us pages. */
const LeadForm = ({
  fields,
  submitLabel,
  successTitle,
  successMessage,
  onSubmit,
  submitErrorMessage,
}: LeadFormProps) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [resultMessage, setResultMessage] = useState("");

  const setField = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    event.preventDefault();

    const nextErrors = validateLeadValues(fields, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!onSubmit) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      const message = await onSubmit(values);
      if (typeof message === "string" && message.trim()) setResultMessage(message.trim());
      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : submitErrorMessage || "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-(--brand-teal-26) bg-(--surface-tint) px-6 py-12 text-center"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-(--brand-teal) shadow-sm">
          <Check className="h-7 w-7 text-white" strokeWidth={2.5} aria-hidden="true" />
        </div>
        <h3 className="mb-2 text-xl font-extrabold tracking-tight text-(--text-strong)">
          {successTitle}
        </h3>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-(--text-body)">
          {resultMessage || successMessage}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} onKeyDown={advanceOnEnter} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">
        {fields.map((field) => (
          <LeadField
            key={field.name}
            field={field}
            value={values[field.name] ?? ""}
            error={errors[field.name]}
            onChange={setField}
          />
        ))}
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-(--brand-navy) px-6 text-sm font-bold text-white shadow-sm transition-all hover:bg-(--brand-navy-deep) active:scale-[0.995] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100"
      >
        {submitting ? (
          <>
            <LoaderCircle className="h-4 w-4 motion-safe:animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            {submitLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </>
        )}
      </button>
    </form>
  );
};

export default LeadForm;
