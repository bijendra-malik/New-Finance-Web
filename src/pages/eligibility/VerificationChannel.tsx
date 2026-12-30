import { CheckCircle2 } from "lucide-react";
import CodeBoxes from "../../components/ui/CodeBoxes";
import { fieldClass } from "../../utils/formatters";
import {
  FieldError, FieldLabel, compactPrimaryButtonClass, secondaryButtonClass,
} from "./fieldControls";

interface VerificationChannelProps {
  inputId: string;
  otpIdPrefix: string;
  label: string;
  type: "text" | "email";
  inputMode: "tel" | "email";
  autoComplete: string;
  maxLength?: number;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  verified: boolean;
  sent: boolean;
  sending: boolean;
  verifying: boolean;
  busy: boolean;
  notice: string;
  otpLabel: string;
  otpCode: string;
  onOtpChange: (next: string) => void;
  otpError?: string;
  verifyLabel: string;
  onSend: () => void;
  onVerify: (code?: string) => void;
}

/** One contact field with its Send OTP button and inline code boxes. */
const VerificationChannel = ({
  inputId,
  otpIdPrefix,
  label,
  type,
  inputMode,
  autoComplete,
  maxLength,
  placeholder,
  value,
  onChange,
  error,
  verified,
  sent,
  sending,
  verifying,
  busy,
  notice,
  otpLabel,
  otpCode,
  onOtpChange,
  otpError,
  verifyLabel,
  onSend,
  onVerify,
}: VerificationChannelProps) => (
  <div>
    <FieldLabel htmlFor={inputId} required>
      {label}
    </FieldLabel>
    <div className="flex items-start gap-2">
      <input
        id={inputId}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        maxLength={maxLength}
        placeholder={placeholder}
        value={value}
        disabled={verified}
        aria-invalid={error ? true : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`${fieldClass(error)} min-w-0 flex-1 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500`}
      />
      {verified ? (
        <span className="inline-flex h-10.5 shrink-0 items-center gap-1.5 text-xs font-bold text-(--brand-teal-deep)">
          <CheckCircle2 className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
          Verified
        </span>
      ) : (
        <button type="button" onClick={onSend} disabled={busy} className={secondaryButtonClass}>
          {sending ? "Sending..." : sent ? "Resend" : "Send OTP"}
        </button>
      )}
    </div>
    <FieldError>{error || (!sent ? otpError : "")}</FieldError>

    {sent && !verified && (
      <div className="mt-3">
        <p className="mb-2 text-xs leading-4 text-(--text-muted)" aria-live="polite">
          {notice}
        </p>
        <CodeBoxes
          idPrefix={otpIdPrefix}
          label={otpLabel}
          value={otpCode}
          onChange={onOtpChange}
          onComplete={(code) => onVerify(code)}
          error={otpError}
          disabled={verifying}
        />
        <div className="mt-2.5">
          <button
            type="button"
            onClick={() => onVerify()}
            disabled={busy}
            className={compactPrimaryButtonClass}
          >
            {verifying ? "Verifying..." : verifyLabel}
          </button>
        </div>
      </div>
    )}
  </div>
);

export default VerificationChannel;
