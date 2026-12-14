import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { amountInWords, digitsOnly, fieldClass, formatIndianNumber, placeholderWith } from "../../utils/formatters";

const TOOLTIP_EDGE = 12;

export const InfoTooltip = ({ label, children }: { label: string; children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLSpanElement>(null);

  // Sit the panel beside its icon, nudging it left only as far as needed to stay on screen.
  const place = useCallback(() => {
    const anchor = anchorRef.current;
    const panel = panelRef.current;
    if (!anchor || !panel) return;
    const width = panel.offsetWidth;
    const button = anchor.getBoundingClientRect();
    // Stay inside the card when there is one, and always inside the screen.
    const card = anchor.closest("section")?.getBoundingClientRect();
    const viewportRight = window.innerWidth - TOOLTIP_EDGE;
    const viewportLeft = TOOLTIP_EDGE;
    const minLeft = card ? Math.max(viewportLeft, card.left + TOOLTIP_EDGE) : viewportLeft;
    const maxRight = card ? Math.min(viewportRight, card.right - TOOLTIP_EDGE) : viewportRight;
    let left = button.left;
    if (left + width > maxRight) left = button.right - width;
    if (left < minLeft) left = minLeft;
    if (left + width > maxRight) left = Math.max(viewportLeft, maxRight - width);
    setShift(Math.round(left - button.left));
  }, []);

  const show = () => {
    place();
    setOpen(true);
  };
  const hide = () => {
    setOpen(false);
    setShift(0);
  };

  useEffect(() => {
    if (!open) return;
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open, place]);

  return (
    <span ref={anchorRef} className="relative inline-flex" onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        aria-label={label}
        onClick={show}
        onFocus={show}
        onBlur={hide}
        onKeyDown={(event) => {
          if (event.key === "Escape") hide();
        }}
        className={`flex h-4 w-4 cursor-help items-center justify-center rounded-full border text-[9px] font-bold leading-none transition-colors ${open ? "border-(--brand-teal) text-(--brand-teal)" : "border-slate-300 text-slate-500"
          }`}
      >
        i
      </button>
      <span
        ref={panelRef}
        role="tooltip"
        style={{ transform: `translateX(${shift}px)` }}
        className={`pointer-events-none absolute left-0 top-6 z-20 w-64 max-w-[calc(100vw-1.5rem)] rounded-xl bg-slate-900 p-3 text-[11.5px] font-normal normal-case leading-4 tracking-normal text-white shadow-xl transition-opacity ${open ? "opacity-100" : "opacity-0"
          }`}
      >
        {children}
      </span>
    </span>
  );
};

export const FieldLabel = ({
  htmlFor, children, required, tooltip,
}: { htmlFor: string; children: ReactNode; required?: boolean; tooltip?: ReactNode }) => (
  <div className="mb-1.5 flex items-center gap-1.5">
    <label htmlFor={htmlFor} className="block text-[11px] font-bold uppercase tracking-[0.14em] text-(--brand-dark)">
      {children}
      {required && <span aria-hidden="true" className="ml-0.5 text-red-500">*</span>}
    </label>
    {tooltip}
  </div>
);

export const FieldError = ({ children }: { children?: string }) =>
  children ? <p className="mt-1 text-[11.5px] font-semibold text-red-500">{children}</p> : null;

export const AmountField = ({
  id, label, value, onChange, hint, error, placeholder, required = false, tooltip,
}: {
  id: string; label: string; value: string; onChange: (next: string) => void;
  hint?: string; error?: string; placeholder?: string; required?: boolean; tooltip?: ReactNode;
}) => {
  const words = amountInWords(Number(digitsOnly(value)));
  return (
    <div>
      <FieldLabel htmlFor={id} required={required} tooltip={tooltip}>{label}</FieldLabel>
      <div className={`flex items-center gap-1 rounded-xl border bg-(--surface-muted) px-3 py-2.5 transition focus-within:ring-2 ${error
        ? "border-red-300 focus-within:border-red-400 focus-within:ring-red-100"
        : "border-slate-200 hover:border-slate-300 focus-within:border-(--brand-teal) focus-within:ring-(--brand-teal-33)"
        }`}>
        <span aria-hidden="true" className="text-sm font-bold text-slate-400">₹</span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={placeholderWith(hint, placeholder)}
          aria-required={required || undefined}
          value={formatIndianNumber(value)}
          onChange={(event) => onChange(digitsOnly(event.target.value))}
          className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-[12px]"
        />
      </div>
      <FieldError>{error}</FieldError>
      {!error && words && <p className="mt-1 text-[11px] font-medium leading-4 text-(--brand-navy)">{words}</p>}
    </div>
  );
};

export const PlainField = ({
  id, label, value, onChange, inputMode = "text", placeholder, maxLength, error, hint, required = false,
}: {
  id: string; label: string; value: string; onChange: (next: string) => void;
  inputMode?: "text" | "tel" | "email"; placeholder?: string; maxLength?: number; error?: string; hint?: string;
  required?: boolean;
}) => {
  return (
    <div>
      <FieldLabel htmlFor={id} required={required}>{label}</FieldLabel>
      <input
        id={id}
        type="text"
        inputMode={inputMode}
        aria-required={required || undefined}
        autoComplete="off"
        placeholder={placeholderWith(hint, placeholder)}
        maxLength={maxLength}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${fieldClass(error)} placeholder:text-[12px]`}
      />
      <FieldError>{error}</FieldError>
    </div>
  );
};

export const SelectField = ({
  id, label, value, onChange, options, error, required = false,
}: {
  id: string; label: string; value: string; onChange: (next: string) => void;
  options: readonly { value: string; label: string }[]; error?: string; required?: boolean;
}) => (
  <div>
    <FieldLabel htmlFor={id} required={required}>{label}</FieldLabel>
    <select
      id={id}
      aria-required={required || undefined}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={`${fieldClass(error, "bg-(--brand-navy-14)")} cursor-pointer`}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    <FieldError>{error}</FieldError>
  </div>
);

export const Card = ({
  title, note, badge, step, footer, children,
}: {
  title: ReactNode; note: string; badge?: string; step?: number; footer?: ReactNode; children: ReactNode;
}) => (
  <section className="flex h-full flex-col rounded-2xl border border-(--border-subtle) bg-white shadow-(--shadow-xs)">
    <header className="rounded-t-2xl border-b border-(--border-subtle) bg-(--surface-tint) px-5 py-4 md:px-6">
      {/* Phone — a soft chip above the title keeps the header tidy */}
      {badge && (
        <span className="mb-2 inline-flex max-w-full items-center rounded-full border border-(--brand-navy-22) bg-white px-2.5 py-1 text-[9px] font-bold uppercase leading-tight tracking-[
        0.1em] text-(--brand-navy) sm:hidden">
          {badge}
        </span>
      )}
      {/* Title row — from the sm breakpoint the badge sits at the right end */}
      <div className="flex flex-wrap items-start gap-x-3 gap-y-2 sm:flex-nowrap sm:gap-3.5">
        {step !== undefined && (
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-(--brand-teal-deep) text-[11px] font-black text-white shadow-(--shadow-xs)"
          >
            {step}
          </span>
        )}
        <h2 className="min-w-0 grow basis-[60%] text-[16.5px] font-extrabold leading-tight tracking-tight text-(--text-strong) sm:basis-0">
          {title}
        </h2>
        {badge && (
          <span className="ml-auto hidden shrink-0 rounded-full border border-(--brand-navy-22) px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-(--brand-navy) text-white sm:inline-flex">
            {badge}
          </span>
        )}
      </div>
      {/* Note keeps the full card width, so it stays easy to read on a phone */}
      <p className={`mt-1 text-[12.5px] leading-5 text-(--text-muted) ${step !== undefined ? "pl-11.5" : ""}`}>
        {note}
      </p>
    </header>

    <div className="flex-1 px-5 py-5 md:px-6 md:py-6">{children}</div>

    {footer && (
      <div className="rounded-b-2xl border-t border-(--border-subtle) bg-white px-5 py-4 md:px-6">{footer}</div>
    )}
  </section>
);
