import { useEffect, useRef } from "react";

const OTP_LENGTH = 6;

/** Six single-digit boxes for a one-time password, with auto-advance and paste. */
const OtpCodeInput = ({
  id,
  value,
  onChange,
  onComplete,
  error,
  disabled = false,
  label,
}: {
  id: string;
  value: string;
  onChange: (next: string) => void;
  onComplete?: (code: string) => void;
  error?: string;
  disabled?: boolean;
  label: string;
}) => {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const focusOnMount = useRef(true);

  useEffect(() => {
    if (!focusOnMount.current) return;
    focusOnMount.current = false;
    refs.current[0]?.focus();
  }, []);

  const digits = Array.from({ length: OTP_LENGTH }, (_, index) => value[index] ?? "");

  const put = (index: number, raw: string) => {
    const typed = raw.replace(/\D/g, "");
    const chars = digits.slice();
    if (!typed) {
      chars[index] = "";
      onChange(chars.join("").trimEnd());
      return;
    }
    let at = index;
    for (const digit of typed) {
      if (at >= OTP_LENGTH) break;
      chars[at] = digit;
      at += 1;
    }
    const next = chars.join("");
    onChange(next);
    refs.current[Math.min(at, OTP_LENGTH - 1)]?.focus();
    if (next.length === OTP_LENGTH) onComplete?.(next);
  };

  const step = (index: number, delta: number) => {
    refs.current[Math.min(Math.max(index + delta, 0), OTP_LENGTH - 1)]?.focus();
  };

  return (
    <div className="flex items-center gap-2">
      {digits.map((digit, index) => (
        <input
          key={`${id}-${index}`}
          ref={(element) => {
            refs.current[index] = element;
          }}
          id={index === 0 ? id : undefined}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          value={digit}
          disabled={disabled}
          aria-label={`${label}, digit ${index + 1} of ${OTP_LENGTH}`}
          onChange={(event) => put(index, event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !digit) {
              event.preventDefault();
              step(index, -1);
              return;
            }
            if (event.key === "ArrowLeft") step(index, -1);
            if (event.key === "ArrowRight") step(index, 1);
          }}
          onPaste={(event) => {
            event.preventDefault();
            put(index, event.clipboardData.getData("text"));
          }}
          className={`h-11 w-9 rounded-lg border bg-(--surface-muted) text-center text-base font-bold text-slate-900 outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-10 ${
            error
              ? "border-red-300 focus:border-red-400 focus:ring-red-100"
              : "border-slate-200 hover:border-slate-300 focus:border-(--brand-teal) focus:ring-(--brand-teal-33)"
          }`}
        />
      ))}
    </div>
  );
};

export default OtpCodeInput;
