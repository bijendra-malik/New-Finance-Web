import { ChevronDown } from "lucide-react";
import type { LeadFieldConfig } from "./leadFormConfig";

const FIELD_BASE =
  "w-full rounded-xl border bg-white px-4 text-sm text-slate-800 placeholder:text-slate-400 transition-all focus:outline-none focus:ring-4";

const fieldState = (hasError: boolean) =>
  hasError
    ? "border-red-300 focus:border-red-400 focus:ring-red-100"
    : "border-(--form-field-border) hover:border-(--form-field-border-strong) focus:border-(--brand-teal) focus:ring-(--brand-teal-20)";

const AUTOCOMPLETE: Record<string, string> = {
  name: "name",
  phone: "tel",
  email: "email",
  company: "organization",
  message: "off",
};

interface LeadFieldProps {
  field: LeadFieldConfig;
  value: string;
  error?: string;
  onChange: (name: string, value: string) => void;
}

/** One labelled field of LeadForm: input, select or textarea, with its error text. */
const LeadField = ({ field: f, value, error, onChange }: LeadFieldProps) => {
  const id = `lead-${f.name}`;
  const errorId = `${id}-error`;
  const hasError = Boolean(error);
  const fieldClass = `${FIELD_BASE} ${fieldState(hasError)}`;
  const describedBy = hasError ? errorId : undefined;

  return (
    <div className={f.half === false || f.type === "textarea" ? "md:col-span-2" : ""}>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center gap-1 text-[13px] font-semibold text-slate-700"
      >
        {f.label}
        {f.required && (
          <span className="text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {f.type === "textarea" ? (
        <textarea
          id={id}
          rows={5}
          value={value}
          onChange={(e) => onChange(f.name, e.target.value)}
          placeholder={f.placeholder}
          autoComplete={AUTOCOMPLETE[f.name]}
          aria-invalid={hasError}
          aria-describedby={describedBy}
          className={`${fieldClass} min-h-32 resize-y py-3 leading-relaxed`}
        />
      ) : f.type === "select" ? (
        <div className="relative">
          <select
            id={id}
            value={value}
            onChange={(e) => onChange(f.name, e.target.value)}
            aria-invalid={hasError}
            aria-describedby={describedBy}
            className={`${fieldClass} h-11 cursor-pointer appearance-none pr-10 ${value ? "" : "text-slate-400"}`}
          >
            <option value="">{f.placeholder ?? "Select an option"}</option>
            {f.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
        </div>
      ) : (
        <input
          id={id}
          type={f.type ?? "text"}
          value={value}
          onChange={(e) =>
            onChange(f.name, f.type === "tel" ? e.target.value.replace(/\D/g, "") : e.target.value)
          }
          placeholder={f.placeholder}
          maxLength={f.type === "tel" ? 10 : undefined}
          inputMode={f.type === "tel" ? "numeric" : undefined}
          autoComplete={AUTOCOMPLETE[f.name]}
          aria-invalid={hasError}
          aria-describedby={describedBy}
          className={`${fieldClass} h-11`}
        />
      )}

      {hasError && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default LeadField;
