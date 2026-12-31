import type { SubmitEvent } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import type { CreditBureauOption } from "../../constants/creditBureaus";
import type { OrderFormValues } from "./creditReportValidation";

interface CreditReportDetailsFormProps {
  form: OrderFormValues;
  fieldErrors: Record<string, string>;
  submitError: string | null;
  selected: CreditBureauOption | null;
  submitStage: "idle" | "creating" | "redirecting";
  submitting: boolean;
  updateField: <K extends keyof OrderFormValues>(key: K, value: OrderFormValues[K]) => void;
  onBack: () => void;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
}

/** Step 2: applicant details and payment order button. */
const CreditReportDetailsForm = ({
  form,
  fieldErrors,
  submitError,
  selected,
  submitStage,
  submitting,
  updateField,
  onBack,
  onSubmit,
}: CreditReportDetailsFormProps) => (
  <form onSubmit={onSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
    <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50 px-4 py-5 sm:px-6">
      {submitError && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
        >
          {submitError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="credit-order-first-name"
            className="block text-xs font-bold text-slate-700"
          >
            First Name
          </label>
          <input
            id="credit-order-first-name"
            type="text"
            autoComplete="given-name"
            value={form.firstName}
            onChange={(e) => updateField("firstName", e.target.value)}
            placeholder="First Name as per PAN"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-(--brand-teal) focus:outline-none focus:ring-2 focus:ring-(--brand-teal)/20"
          />
          {fieldErrors.firstName && (
            <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.firstName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="credit-order-last-name"
            className="block text-xs font-bold text-slate-700"
          >
            Last Name
          </label>
          <input
            id="credit-order-last-name"
            type="text"
            autoComplete="family-name"
            value={form.lastName}
            onChange={(e) => updateField("lastName", e.target.value)}
            placeholder="Last Name as per PAN"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-(--brand-teal) focus:outline-none focus:ring-2 focus:ring-(--brand-teal)/20"
          />
          {fieldErrors.lastName && (
            <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.lastName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="credit-order-mobile"
            className="block text-xs font-bold text-slate-700"
          >
            Mobile Number
          </label>
          <input
            id="credit-order-mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            autoComplete="tel"
            value={form.mobile}
            onChange={(e) => updateField("mobile", e.target.value.replace(/\D/g, ""))}
            placeholder="10-digit mobile"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-(--brand-teal) focus:outline-none focus:ring-2 focus:ring-(--brand-teal)/20"
          />
          {fieldErrors.mobile && (
            <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.mobile}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="credit-order-email"
            className="block text-xs font-bold text-slate-700"
          >
            Email Address
          </label>
          <input
            id="credit-order-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-(--brand-teal) focus:outline-none focus:ring-2 focus:ring-(--brand-teal)/20"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-xs leading-5 text-slate-600">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => updateField("consent", e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-(--brand-teal)"
        />
        <span>
          I authorise Indexia Finance to fetch my{" "}
          <strong className="font-bold text-slate-800">{selected?.name ?? "credit"}</strong>{" "}
          report using a soft enquiry. This will not affect my credit score.
        </span>
      </label>
      {fieldErrors.consent && (
        <p className="mt-1.5 text-xs font-semibold text-red-600">{fieldErrors.consent}</p>
      )}
    </div>

    <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-4">
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={submitting}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[13px] font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-44) disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            background: "linear-gradient(135deg, var(--brand-teal) 0%, var(--brand-navy) 100%)",
          }}
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {submitStage === "redirecting"
            ? "Opening Payment Gateway…"
            : submitStage === "creating"
              ? "Creating Order…"
              : `Create Order · ${selected?.priceLabel ?? ""}`}
        </button>
      </div>
    </div>
  </form>
);

export default CreditReportDetailsForm;
