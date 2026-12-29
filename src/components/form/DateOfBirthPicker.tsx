import { memo, useEffect, useRef, useState } from "react";
import type { FocusEvent } from "react";
import { THEME as C } from "../../constants/theme";
import { FORM } from "../../constants/formStyles";
import { toISODate } from "../../utils/formatters";
import { FieldError } from "./FormPrimitives";

const splitBirthDate = (value: string): { day: string; month: string; year: string } => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return match
    ? { year: match[1], month: match[2], day: match[3] }
    : { year: "", month: "", day: "" };
};

const joinBirthDate = (day: string, month: string, year: string): string => {
  if (day.length !== 2 || month.length !== 2 || year.length !== 4) return "";
  const d = Number(day);
  const m = Number(month);
  const y = Number(year);
  // Reject rolled-over dates such as 31 February.
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return "";
  return `${year}-${month}-${day}`;
};

const DOB_PART_CLASS =
  "min-w-0 bg-transparent px-0.5 py-(--form-field-pad-y) text-center text-sm tabular-nums focus:outline-none disabled:cursor-not-allowed";

interface DateOfBirthPickerProps {
  value: string; onChange: (v: string) => void; err?: string; disabled?: boolean;
  id?: string;
  minAge?: number;
  maxAge?: number | null;
  showError?: boolean;
  variant?: "form" | "page";
}

export const DateOfBirthPicker = memo(({
  value, onChange, err, disabled = false, id, minAge = 18, maxAge = 65, showError = true,
  variant = "form",
}: DateOfBirthPickerProps) => {
  const initial = splitBirthDate(value);
  const [day, setDay] = useState(initial.day);
  const [month, setMonth] = useState(initial.month);
  const [year, setYear] = useState(initial.year);
  const dayRef = useRef<HTMLInputElement>(null);
  const monthRef = useRef<HTMLInputElement>(null);
  const yearRef = useRef<HTMLInputElement>(null);
  const calendarRef = useRef<HTMLInputElement>(null);
  const emittedRef = useRef(value);

  useEffect(() => {
    if (value === emittedRef.current) return;
    emittedRef.current = value;
    const next = splitBirthDate(value);
    setDay(next.day);
    setMonth(next.month);
    setYear(next.year);
  }, [value]);

  const emit = (nextDay: string, nextMonth: string, nextYear: string) => {
    const iso = joinBirthDate(nextDay, nextMonth, nextYear);
    emittedRef.current = iso;
    onChange(iso);
  };

  const changeDay = (raw: string) => {
    let digits = raw.replace(/\D/g, "").slice(0, 2);
    let advance = false;
    if (digits.length === 1 && Number(digits) > 3) {
      digits = `0${digits}`;
      advance = true;
    } else if (digits.length === 2) {
      advance = true;
    }
    setDay(digits);
    emit(digits, month, year);
    if (advance) monthRef.current?.focus();
  };

  const padDay = (event: FocusEvent<HTMLInputElement>) => {
    const current = event.currentTarget.value;
    if (current.length !== 1) return;
    const next = `0${current}`;
    setDay(next);
    emit(next, month, year);
  };

  const padMonth = (event: FocusEvent<HTMLInputElement>) => {
    const current = event.currentTarget.value;
    if (current.length !== 1) return;
    const next = `0${current}`;
    setMonth(next);
    emit(day, next, year);
  };

  const changeMonth = (raw: string) => {
    let digits = raw.replace(/\D/g, "").slice(0, 2);
    let advance = false;
    if (digits.length === 1 && Number(digits) > 1) {
      digits = `0${digits}`;
      advance = true;
    } else if (digits.length === 2) {
      advance = true;
    }
    setMonth(digits);
    emit(day, digits, year);
    if (advance) yearRef.current?.focus();
  };

  const changeYear = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 4);
    setYear(digits);
    emit(day, month, digits);
  };

  // The calendar only offers dates inside the caller's age window.
  const today = new Date();
  const maxDate = new Date(today.getFullYear() - minAge, today.getMonth(), today.getDate());
  const minDate = maxAge == null
    ? null
    : new Date(today.getFullYear() - maxAge - 1, today.getMonth(), today.getDate() + 1);

  const complete = day.length === 2 && month.length === 2 && year.length === 4;
  const invalidDate = complete && !joinBirthDate(day, month, year);
  const internalError = invalidDate ? "Enter a valid date of birth" : "";
  const shownError = internalError || err;
  const errorId = id ? `${id}-error` : undefined;
  const describedBy = shownError && errorId ? errorId : undefined;

  const onPage = variant === "page";
  const partStyle = onPage ? undefined : { color: C.dark };
  const partTextClass = onPage ? " text-slate-900" : "";

  const openCalendar = () => {
    const input = calendarRef.current;
    if (!input || disabled) return;
    const picker = input as HTMLInputElement & { showPicker?: () => void };
    if (typeof picker.showPicker === "function") {
      try {
        picker.showPicker();
        return;
      } catch {
        // Some browsers reject showPicker() outside a user gesture; fall back to focus + click below.
      }
    }
    input.focus();
    input.click();
  };

  return (
    <div className="relative">
      <div
        role="group"
        aria-label="Date of birth"
        aria-invalid={shownError ? true : undefined}
        aria-describedby={describedBy}
        className={`flex items-center overflow-hidden border pl-3 transition-all focus-within:border-(--brand-teal) focus-within:ring-2 focus-within:ring-(--brand-teal-20) ${
          onPage ? "rounded-xl" : "rounded-(--form-field-radius)"
        } ${
          shownError
            ? onPage ? "border-red-300" : "border-(--form-error)"
            : onPage ? "border-slate-200" : "border-(--form-field-border)"
        } ${disabled ? "cursor-not-allowed" : ""}`}
        style={{ background: disabled ? FORM.fieldBgDisabled : onPage ? "var(--surface-muted)" : FORM.fieldBg }}
      >
        <input
          ref={dayRef}
          id={id}
          value={day}
          onChange={(e) => changeDay(e.target.value)}
          onFocus={(e) => e.currentTarget.select()}
          onBlur={padDay}
          disabled={disabled}
          placeholder="DD"
          inputMode="numeric"
          autoComplete="bday-day"
          aria-label="Day of birth"
          maxLength={2}
          className={`${DOB_PART_CLASS} w-8${partTextClass}`}
          style={partStyle}
        />
        <span aria-hidden="true" className="px-1 text-sm text-slate-400">
          /
        </span>
        <input
          ref={monthRef}
          value={month}
          onChange={(e) => changeMonth(e.target.value)}
          onFocus={(e) => e.currentTarget.select()}
          onBlur={padMonth}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && month === "") {
              e.preventDefault();
              dayRef.current?.focus();
            }
          }}
          disabled={disabled}
          placeholder="MM"
          inputMode="numeric"
          autoComplete="bday-month"
          aria-label="Month of birth"
          maxLength={2}
          className={`${DOB_PART_CLASS} w-9${partTextClass}`}
          style={partStyle}
        />
        <span aria-hidden="true" className="px-1 text-sm text-slate-400">
          /
        </span>
        <input
          ref={yearRef}
          value={year}
          onChange={(e) => changeYear(e.target.value)}
          onFocus={(e) => e.currentTarget.select()}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && year === "") {
              e.preventDefault();
              monthRef.current?.focus();
            }
          }}
          disabled={disabled}
          placeholder="YYYY"
          inputMode="numeric"
          autoComplete="bday-year"
          aria-label="Year of birth"
          maxLength={4}
          className={`${DOB_PART_CLASS} w-12${partTextClass}`}
          style={partStyle}
        />
        <button
          type="button"
          onClick={openCalendar}
          disabled={disabled}
          aria-label="Choose date of birth from the calendar"
          className="ml-auto mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-500 transition-all duration-250 hover:bg-slate-100 hover:text-(--brand-navy) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-33) disabled:cursor-not-allowed disabled:opacity-50"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3.5" y="5" width="17" height="15" rx="2" />
            <path d="M3.5 9.5h17M8 3v4M16 3v4" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <input
        ref={calendarRef}
        type="date"
        value={value}
        min={minDate ? toISODate(minDate) : undefined}
        max={toISODate(maxDate)}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
      />

      {showError
        ? <FieldError msg={shownError} id={errorId} />
        : internalError
          ? <FieldError msg={internalError} id={errorId} />
          : null}
    </div>
  );
});
DateOfBirthPicker.displayName = "DateOfBirthPicker";
