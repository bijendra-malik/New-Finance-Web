import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const labelCls = "mb-1.5 block text-xs font-bold uppercase tracking-wide text-(--brand-dark)";

const controlCls = (invalid: boolean) =>
  `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 transition-colors placeholder:text-slate-400 focus:outline-none focus:border-(--brand-teal) focus:ring-2 focus:ring-(--brand-teal-33) disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 disabled:hover:border-(--form-field-border) ${
    invalid ? "border-red-400" : "border-(--form-field-border) hover:border-slate-300"
  }`;

const describedBy = (id: string, error: string | undefined, extra: string | undefined) =>
  [extra, error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

export const FieldLabel = ({ htmlFor, children }: { htmlFor: string; children: ReactNode }) => (
  <label htmlFor={htmlFor} className={labelCls}>
    {children} <span aria-hidden="true" className="ml-0.5 text-(--form-error-text)">*</span>
  </label>
);

export const FieldError = ({ id, children }: { id?: string; children: ReactNode }) => (
  <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-(--form-error-text)">
    {children}
  </p>
);

export const TextInput = ({
  id, error, "aria-describedby": ariaDescribedBy, ...rest
}: InputHTMLAttributes<HTMLInputElement> & { id: string; error?: string }) => (
  <>
    <input
      id={id}
      {...rest}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(id, error, ariaDescribedBy)}
      className={controlCls(Boolean(error))}
    />
    {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
  </>
);

export const SelectInput = ({
  id, error, children, "aria-describedby": ariaDescribedBy, ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & { id: string; error?: string; children: ReactNode }) => (
  <>
    <select
      id={id}
      {...rest}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(id, error, ariaDescribedBy)}
      className={controlCls(Boolean(error))}
    >
      {children}
    </select>
    {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
  </>
);

export const TextAreaInput = ({
  id, error, "aria-describedby": ariaDescribedBy, ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { id: string; error?: string }) => (
  <>
    <textarea
      id={id}
      {...rest}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(id, error, ariaDescribedBy)}
      className={`${controlCls(Boolean(error))} resize-y`}
    />
    {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
  </>
);
