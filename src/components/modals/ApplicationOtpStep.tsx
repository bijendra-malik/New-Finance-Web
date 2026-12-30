import { ArrowLeft, Smartphone } from "lucide-react";
import Button from "../ui/Button";
import CodeBoxes from "../ui/CodeBoxes";
import { FieldErrorText, FieldLabel } from "./applicationModalFields";
import type { ApplicationModalForm } from "./useApplicationModalForm";

/** Step 2 — the mobile OTP verify screen (apply or sign-in). */
const ApplicationOtpStep = ({ form }: { form: ApplicationModalForm }) => {
  const {
    isLoginMode,
    productName,
    mobile,
    otp,
    setOtp,
    otpError,
    setOtpError,
    otpBusy,
    resendNotice,
    setResendNotice,
    resending,
    handleOtpVerify,
    handleOtpResend,
    setStep,
  } = form;

  return (
    <form onSubmit={handleOtpVerify} className="space-y-4" noValidate>
      {!isLoginMode && (
        <div className="rounded-xl border border-(--brand-navy-22) bg-(--brand-navy-14) px-4 py-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-(--text-muted)">Product</p>
          <p className="mt-0.5 truncate text-sm font-bold text-(--text-strong)">{productName}</p>
        </div>
      )}

      <div className="pt-1 text-center">
        <div className="mx-auto mb-2.5 flex h-12 w-12 items-center justify-center rounded-full border border-(--brand-navy-22) bg-(--brand-navy-14)">
          <Smartphone className="h-5 w-5 text-(--brand-navy)" aria-hidden="true" />
        </div>
        <p className="text-sm text-(--text-muted)">One-time password sent to</p>
        <p className="mt-0.5 text-base font-bold tabular-nums text-(--text-strong)">+91 {mobile}</p>
      </div>

      <div>
        <FieldLabel htmlFor="apply-otp-0">Enter OTP</FieldLabel>
        <CodeBoxes
          idPrefix="apply-otp"
          label="Enter OTP"
          value={otp}
          onChange={(v) => { setOtp(v); setOtpError(""); }}
          autoFocus
          disabled={otpBusy}
          invalid={Boolean(otpError)}
        />
        {otpError && <FieldErrorText>{otpError}</FieldErrorText>}
        {resendNotice && (
          <p role="status" className="mt-1.5 text-xs font-medium text-emerald-600">{resendNotice}</p>
        )}
      </div>

      <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:gap-3">
        <Button
          variant="outline"
          className="w-full font-semibold sm:flex-1"
          disabled={otpBusy}
          onClick={() => { setStep("details"); setOtp(""); setOtpError(""); setResendNotice(""); }}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Button>
        <Button type="submit" className="w-full font-semibold sm:flex-1" loading={otpBusy}>
          {otpBusy
            ? "Verifying…"
            : isLoginMode
              ? "Verify & Sign In"
              : "Verify & Continue"}
        </Button>
      </div>

      <p className="text-center text-xs text-(--text-muted)">
        Didn&apos;t get it?{" "}
        <button
          type="button"
          onClick={handleOtpResend}
          disabled={resending || otpBusy}
          className="font-semibold text-(--brand-navy) hover:underline disabled:opacity-40"
        >
          {resending ? "Resending…" : "Resend OTP"}
        </button>
      </p>
    </form>
  );
};

export default ApplicationOtpStep;
