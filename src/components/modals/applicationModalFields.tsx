import type { ReactNode } from "react";

export const Field = ({
  label, type, name, value, onChange, placeholder, error, disabled, maxLength, min, max, extraCls = "", containerCls = "", required = true,
}: {
  label: string; type: string; name: string; value: string;
  onChange: (v: string) => void; placeholder?: string; error?: string; disabled?: boolean; maxLength?: number; min?: string; max?: string; extraCls?: string; containerCls?: string; required?: boolean;
}) => (
  <div className={containerCls}>
    <label className={`block text-xs font-semibold mb-1.5 uppercase tracking-wide ${disabled ? "text-slate-400" : "text-(--brand-dark)"}`}>
      {label} {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
    <input
      type={type} name={name} value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder} disabled={disabled} maxLength={maxLength} min={min} max={max}
      className={`w-full px-3.5 py-2.5 border border-(--form-field-border) rounded-lg text-sm transition-all
        focus:outline-none focus:ring-2 focus:ring-(--brand-teal-20) focus:border-(--brand-teal)
        disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed ${extraCls}
        ${error ? "border-red-400" : ""}`}
      style={error ? { borderColor: "#ef4444" } : undefined}
    />
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);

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
}) => (
  <div className={containerCls}>
    <label htmlFor={id} className={`block text-xs font-semibold mb-1.5 uppercase tracking-wide ${disabled ? "text-slate-400" : "text-(--brand-dark)"}`}>
      {label} <span className="text-red-500 ml-0.5">*</span>
    </label>
    <div className="flex items-start gap-2">
      <input
        id={id} name={name} type={type} value={value} placeholder={placeholder}
        disabled={disabled || verified} maxLength={maxLength} inputMode={inputMode} autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className={`min-w-0 flex-1 px-3.5 py-2.5 border rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-(--brand-teal-20) focus:border-(--brand-teal) disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed ${error ? "border-red-400" : "border-(--form-field-border)"} ${extraCls}`}
      />
      {verified ? (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-700">
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          Verified
        </span>
      ) : (
        <button
          type="button"
          onClick={onVerify}
          disabled={disabled || verifyDisabled}
          className="shrink-0 cursor-pointer rounded-lg border border-(--brand-teal) bg-(--brand-teal-14) px-3 py-2.5 text-xs font-bold text-(--brand-navy) transition hover:bg-(--brand-teal-20) disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed"
        >
          {verifyLabel}
        </button>
      )}
    </div>
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    {children}
  </div>
);

export const Select = ({
  label, name, value, onChange, options, placeholder, error, disabled, containerCls = "",
}: {
  label: string; name: string; value: string; onChange: (v: string) => void;
  options: string[]; placeholder: string; error?: string; disabled?: boolean; containerCls?: string;
}) => (
  <div className={containerCls}>
    <label htmlFor={name} className={`block text-xs font-semibold mb-1.5 uppercase tracking-wide ${disabled ? "text-slate-400" : "text-(--brand-dark)"}`}>
      {label} <span className="text-red-500 ml-0.5">*</span>
    </label>
    <select
      id={name}
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className={`w-full px-3.5 py-2.5 border rounded-lg text-sm transition-all
        focus:outline-none focus:ring-2 focus:ring-(--brand-teal-20) focus:border-(--brand-teal)
        disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed
        ${error ? "border-red-400" : "border-(--form-field-border)"}`}
      style={error ? { borderColor: "#ef4444" } : undefined}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);
