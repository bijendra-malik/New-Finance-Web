import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { amountInWords, digitsOnly, fieldClass, formatIndianNumber, placeholderWith } from "../../utils/formatters";

const TOOLTIP_EDGE = 12;

export const primaryButtonClass =
  "inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--brand-navy) px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-16px_rgba(6,106,156,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--brand-navy-deep) hover:shadow-md active:translate-y-0 active:scale-[0.98] active:bg-(--brand-teal-deep) disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:bg-(--brand-navy) disabled:active:scale-100 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

export const secondaryButtonClass =
  "inline-flex h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-(--brand-navy) bg-(--brand-navy) px-3.5 text-xs font-bold text-white shadow-[0_2px_8px_rgba(15,23,42,0.1)] transition-all duration-250 hover:translate-y-[-2px] hover:shadow-[0_4px_16px_rgba(15,23,42,0.3)] hover:border-(--brand-navy-deep) hover:bg-(--brand-navy-deep) hover:text-white disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-(--brand-navy) disabled:hover:bg-(--brand-navy) disabled:hover:text-white active:translate-y-0 active:border-(--brand-teal-deep) active:bg-(--brand-teal-deep) active:text-white motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export const compactPrimaryButtonClass =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-(--brand-navy) px-4 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--brand-navy-deep) hover:shadow-sm active:translate-y-0 active:scale-[0.98] active:bg-(--brand-teal-deep) disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-(--brand-navy) disabled:active:scale-100 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

export const InfoTooltip = ({ label, children }: { label: string; children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const panelId = useId();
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
        aria-expanded={open}
        aria-describedby={open ? panelId : undefined}
        onClick={show}
        onFocus={show}
        onBlur={hide}
        onKeyDown={(event) => {
          if (event.key === "Escape") hide();
        }}
        className={`flex h-5 w-5 cursor-help items-center justify-center rounded-full border text-[10px] font-bold leading-none transition-colors ${
          open ? "border-(--brand-teal) bg-(--surface-tint) text-(--brand-teal-deep)" : "border-slate-300 text-slate-500 hover:border-(--brand-teal) hover:text-(--brand-teal-deep)"
        }`}
      >
        i
      </button>
      <span
        ref={panelRef}
        id={panelId}
        role="tooltip"
        style={{ transform: `translateX(${shift}px)` }}
        className={`pointer-events-none absolute left-0 top-7 z-(--z-popover) w-64 max-w-[calc(100vw-1.5rem)] rounded-xl bg-slate-900 p-3 text-xs font-normal normal-case leading-5 tracking-normal text-white shadow-xl transition-opacity ${
          open ? "visible opacity-100" : "invisible opacity-0"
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
    <label htmlFor={htmlFor} className="block text-xs font-bold uppercase leading-4 tracking-widest text-(--brand-dark)">
      {children}
      {required && <span aria-hidden="true" className="ml-0.5 text-red-500">*</span>}
    </label>
    {tooltip}
  </div>
);

export const FieldError = ({ children }: { children?: string }) =>
  children ? (
    <p role="alert" className="mt-1.5 text-xs font-medium leading-4 text-(--form-error-text)">
      {children}
    </p>
  ) : null;

export const OptionPills = <T extends string | number,>({
  label, value, options, onChange,
}: {
  label: string;
  value: T;
  options: readonly { value: T; label: ReactNode }[];
  onChange: (next: T) => void;
}) => (
  <div>
    <p className="mb-2 text-xs font-bold uppercase leading-4 tracking-widest text-(--brand-dark)">{label}</p>
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap gap-1 rounded-xl border border-(--border-subtle) bg-(--surface-muted) p-1 sm:flex-nowrap"
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={String(option.value)}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            className={`min-h-9 flex-1 grow basis-[calc(50%-0.25rem)] cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors sm:basis-0 ${
              active
                ? "bg-white text-(--brand-navy) shadow-(--shadow-xs) ring-1 ring-slate-900/5"
                : "text-slate-600 hover:bg-white/70 hover:text-(--brand-navy)"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  </div>
);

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
          aria-invalid={error ? true : undefined}
          value={formatIndianNumber(value)}
          onChange={(event) => onChange(digitsOnly(event.target.value))}
          className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-[12.5px] placeholder:font-normal placeholder:text-slate-400"
        />
      </div>
      <FieldError>{error}</FieldError>
      {!error && words && <p className="mt-1 text-xs font-medium leading-4 text-(--brand-navy)">{words}</p>}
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
        aria-invalid={error ? true : undefined}
        autoComplete="off"
        placeholder={placeholderWith(hint, placeholder)}
        maxLength={maxLength}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${fieldClass(error)} placeholder:text-[12.5px]`}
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
    <div className="relative">
      <select
        id={id}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${fieldClass(error)} cursor-pointer appearance-none pr-9`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        strokeWidth={2.2}
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
      />
    </div>
    <FieldError>{error}</FieldError>
  </div>
);

export const Card = ({
  title, note, badge, icon: Icon, footer, children,
}: {
  title: ReactNode; note: string; badge?: string; icon?: LucideIcon; footer?: ReactNode; children: ReactNode;
}) => (
  <section className="flex h-full flex-col overflow-hidden rounded-2xl border border-(--border-subtle) bg-white shadow-(--shadow-xs)">
    <header className="border-b border-(--border-subtle) px-5 py-5 md:px-6">
      <div className="flex items-start gap-3.5">
        {Icon && (
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--surface-tint) text-(--brand-teal-deep) ring-1 ring-inset ring-(--brand-teal-26)"
          >
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <h2 className="text-[17px] font-extrabold leading-tight tracking-tight text-(--text-strong) sm:text-lg">
              {title}
            </h2>
            {badge && (
              <span className="inline-flex max-w-full items-center rounded-full bg-(--brand-navy) px-2.5 py-1 text-[10px] font-bold uppercase leading-tight tracking-widest text-white ring-1 ring-inset ring-(--brand-navy)">
                {badge}
              </span>
            )}
          </div>
          <p className="mt-1.5 text-[13px] leading-5 text-(--text-muted)">{note}</p>
        </div>
      </div>
    </header>

    <div className="flex-1 px-5 py-5 md:px-6 md:py-6">{children}</div>

    {footer && (
      <div className="rounded-b-2xl border-t border-(--border-subtle) bg-(--surface-muted) px-5 py-4 md:px-6">{footer}</div>
    )}
  </section>
);
