import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cx } from "../ui/cx";

export const FieldLabel = ({
  htmlFor, disabled = false, children,
}: {
  htmlFor?: string; disabled?: boolean; children: ReactNode;
}) => (
  <label
    htmlFor={htmlFor}
    className={cx(
      "mb-1.5 block text-xs font-bold uppercase tracking-wide",
      disabled ? "text-slate-400" : "text-(--brand-dark)",
    )}
  >
    {children}{" "}
    <span aria-hidden="true" className="ml-0.5 text-(--form-error-text)">*</span>
  </label>
);

export const FieldErrorText = ({ id, children }: { id?: string; children: ReactNode }) => (
  <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-(--form-error-text)">
    {children}
  </p>
);

const CONTROL_CLS =
  "w-full min-w-0 rounded-xl border px-3.5 py-2.5 text-sm text-slate-800 transition-colors " +
  "placeholder:text-slate-400 focus:outline-none focus:border-(--brand-teal) focus:ring-2 focus:ring-(--brand-teal-33) " +
  "disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400";

const controlTone = (error?: string, disabled?: boolean) =>
  disabled
    ? "border-slate-200 bg-slate-100"
    : error
      ? "border-red-400 bg-white"
      : "border-(--form-field-border) bg-white";

export const Field = ({
  label, type, name, value, onChange, placeholder, error, disabled, maxLength, min, max,
  inputMode, autoComplete, extraCls = "", containerCls = "", required = true,
}: {
  label: string; type: string; name: string; value: string;
  onChange: (v: string) => void; placeholder?: string; error?: string; disabled?: boolean;
  maxLength?: number; min?: string; max?: string;
  inputMode?: "numeric" | "email" | "tel" | "text"; autoComplete?: string;
  extraCls?: string; containerCls?: string; required?: boolean;
}) => {
  const inputId = `apply-${name}`;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <div className={containerCls}>
      {required
        ? <FieldLabel htmlFor={inputId} disabled={disabled}>{label}</FieldLabel>
        : (
          <label htmlFor={inputId} className={cx("mb-1.5 block text-xs font-bold uppercase tracking-wide", disabled ? "text-slate-400" : "text-(--brand-dark)")}>
            {label}
          </label>
        )}
      <input
        id={inputId}
        type={type} name={name} value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder} disabled={disabled} maxLength={maxLength} min={min} max={max}
        inputMode={inputMode} autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={cx(CONTROL_CLS, controlTone(error, disabled), extraCls)}
      />
      {error && <FieldErrorText id={errorId}>{error}</FieldErrorText>}
    </div>
  );
};

export const VerifyField = ({
  id, label, name, type = "text", value, onChange, placeholder, error, disabled = false,
  verified = false, verifyLabel, onVerify, verifyDisabled = false,
  maxLength, inputMode, autoComplete, extraCls = "", containerCls = "", children,
}: {
  id: string; label: string; name: string; type?: string; value: string;
  onChange: (v: string) => void; placeholder?: string; error?: string; disabled?: boolean;
  verified?: boolean; verifyLabel: string; onVerify: () => void; verifyDisabled?: boolean;
  maxLength?: number; inputMode?: "numeric" | "email" | "tel" | "text"; autoComplete?: string;
  extraCls?: string; containerCls?: string; children?: ReactNode;
}) => {
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={containerCls}>
      <FieldLabel htmlFor={id} disabled={disabled}>{label}</FieldLabel>
      <div className="flex items-start gap-2">
        <input
          id={id} name={name} type={type} value={value} placeholder={placeholder}
          disabled={disabled || verified} maxLength={maxLength} inputMode={inputMode} autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          onChange={(event) => onChange(event.target.value)}
          className={cx(
            CONTROL_CLS,
            controlTone(error, disabled || verified),
            error ? "border-red-400 bg-white" : "",
            extraCls,
          )}
        />
        {verified ? (
          <span className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-xs font-bold text-emerald-700">
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
            Verified
          </span>
        ) : (
          <button
            type="button"
            onClick={onVerify}
            disabled={disabled || verifyDisabled}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border border-(--brand-teal) bg-(--brand-teal-14) px-3 text-xs font-bold text-(--brand-navy) transition-colors hover:bg-(--brand-teal-20) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-40) disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400"
          >
            {verifyLabel}
          </button>
        )}
      </div>
      {error && <FieldErrorText id={errorId}>{error}</FieldErrorText>}
      {children}
    </div>
  );
};

export const Select = ({
  label, name, value, onChange, options, placeholder, error, disabled, containerCls = "",
}: {
  label: string; name: string; value: string; onChange: (v: string) => void;
  options: string[]; placeholder: string; error?: string; disabled?: boolean; containerCls?: string;
}) => {
  const errorId = error ? `${name}-error` : undefined;
  return (
    <div className={containerCls}>
      <FieldLabel htmlFor={name} disabled={disabled}>{label}</FieldLabel>
      <select
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={cx(CONTROL_CLS, controlTone(error, disabled), value === "" ? "text-slate-500" : "")}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      {error && <FieldErrorText id={errorId}>{error}</FieldErrorText>}
    </div>
  );
};
