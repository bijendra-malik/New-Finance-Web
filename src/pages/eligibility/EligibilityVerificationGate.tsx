import { useState } from "react";
import { EMAIL_REGEX, MOBILE_REGEX } from "../../utils/validation";
import { readEligibilityVerificationError, requestEligibilityOtp, verifyEligibilityOtp } from "../../api/eligibilityVerification";
import { Card, FieldError, FieldLabel } from "./fieldControls";
import { fieldClass } from "./formState";

const OTP_LENGTH = 6;

const primaryButtonClass =
  "w-full cursor-pointer rounded-xl bg-(--brand-navy) px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-16px_rgba(6,106,156,0.9)] transition-all hover:-translate-y-0.5 hover:bg-(--brand-navy-deep) active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const EligibilityVerificationGate = ({
  onVerified,
}: {
  onVerified: (contact: { mobile: string; email: string }) => void;
}) => {
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"details" | "otp">("details");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const busy = sending || verifying;
  const cleanEmail = email.trim();

  const clearError = (key: string) => {
    setErrors((previous) => (previous[key] ? { ...previous, [key]: "" } : previous));
  };

  const sendOtp = async (event?: React.SyntheticEvent<HTMLFormElement>) => {
    event?.preventDefault();
    if (busy) return;

    const next: Record<string, string> = {};
    if (!mobile) next.mobile = "Enter your mobile number";
    else if (!MOBILE_REGEX.test(mobile)) next.mobile = "Enter a valid 10-digit mobile number";
    if (!cleanEmail) next.email = "Enter your email address";
    else if (!EMAIL_REGEX.test(cleanEmail)) next.email = "Enter a valid email address";

    setErrors(next);
    setFormError("");
    if (Object.keys(next).length > 0) return;

    setSending(true);
    try {
      const reply = await requestEligibilityOtp({ mobile, email: cleanEmail });
      setStep("otp");
      setOtp("");
      setNotice(
        reply?.message ||
          `We sent a 6-digit OTP to ${mobile} and ${cleanEmail}.`,
      );
    } catch (error) {
      const failure = readEligibilityVerificationError(error);
      if (failure.fieldErrors) setErrors((previous) => ({ ...previous, ...failure.fieldErrors }));
      setFormError(failure.message);
    } finally {
      setSending(false);
    }
  };

  const verify = async (event?: React.SyntheticEvent<HTMLFormElement>) => {
    event?.preventDefault();
    if (busy) return;

    if (!new RegExp(`^\\d{${OTP_LENGTH}}$`).test(otp)) {
      setErrors({ otp: `Enter the ${OTP_LENGTH}-digit OTP` });
      return;
    }

    setErrors({});
    setFormError("");
    setVerifying(true);
    try {
      await verifyEligibilityOtp({ mobile, email: cleanEmail, otp });
      onVerified({ mobile, email: cleanEmail });
    } catch (error) {
      const failure = readEligibilityVerificationError(error);
      if (failure.fieldErrors) setErrors((previous) => ({ ...previous, ...failure.fieldErrors }));
      setFormError(failure.message);
    } finally {
      setVerifying(false);
    }
  };

  const changeDetails = () => {
    setStep("details");
    setOtp("");
    setErrors({});
    setFormError("");
    setNotice("");
  };

  const messageBlock = formError ? (
    <p
      role="alert"
      className="mb-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] leading-5 text-red-700"
    >
      {formError}
    </p>
  ) : null;

  if (step === "otp") {
    return (
      <Card
        title="Enter the OTP"
        note="We sent a one-time password to your mobile number and email address."
        footer={
          <>
            {messageBlock}
            <button
              type="submit"
              form="eligibility-verify-otp"
              disabled={busy}
              aria-busy={verifying}
              className={primaryButtonClass}
            >
              {verifying ? "Verifying..." : "Verify and continue"}
            </button>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12px] font-semibold">
              <button
                type="button"
                onClick={() => void sendOtp()}
                disabled={busy}
                className="cursor-pointer text-(--brand-navy) underline underline-offset-2 hover:text-(--brand-navy-deep) disabled:cursor-not-allowed disabled:opacity-60"
              >
                Resend OTP
              </button>
              <button
                type="button"
                onClick={changeDetails}
                disabled={busy}
                className="cursor-pointer text-slate-500 underline underline-offset-2 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Change mobile or email
              </button>
            </div>
          </>
        }
      >
        <form id="eligibility-verify-otp" onSubmit={verify} noValidate>
          {notice && (
            <p className="mb-4 rounded-xl border border-(--brand-navy-22) bg-(--brand-navy-14) px-4 py-3 text-[12.5px] leading-5 text-(--brand-dark)">
              {notice}
            </p>
          )}
          <FieldLabel htmlFor="elig-otp" required>
            One-time password
          </FieldLabel>
          <input
            id="elig-otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={OTP_LENGTH}
            placeholder="6-digit OTP"
            value={otp}
            onChange={(event) => {
              setOtp(event.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH));
              clearError("otp");
            }}
            className={`${fieldClass(errors.otp)} tracking-[0.4em] placeholder:tracking-normal placeholder:text-[12px]`}
          />
          <FieldError>{errors.otp}</FieldError>
        </form>
      </Card>
    );
  }

  return (
    <Card
      title="Verify Your Details"
      note="Enter your mobile number and email address. We send a one-time password (OTP) before you can use the calculator."
      footer={
        <>
          {messageBlock}
          <button
            type="submit"
            form="eligibility-request-otp"
            disabled={busy}
            aria-busy={sending}
            className={primaryButtonClass}
          >
            {sending ? "Sending OTP..." : "Send OTP"}
          </button>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11.5px] text-slate-500">
            {["No documents needed", "One-time password by phone and email"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-(--brand-teal)" />
                {item}
              </li>
            ))}
          </ul>
        </>
      }
    >
      <form id="eligibility-request-otp" onSubmit={sendOtp} noValidate className="grid gap-5">
        <div>
          <FieldLabel htmlFor="elig-verified-mobile" required>
            Mobile Number
          </FieldLabel>
          <input
            id="elig-verified-mobile"
            type="text"
            inputMode="tel"
            autoComplete="tel-national"
            maxLength={10}
            placeholder="10-Digit Mobile Number"
            value={mobile}
            onChange={(event) => {
              setMobile(event.target.value.replace(/\D/g, "").slice(0, 10));
              clearError("mobile");
            }}
            className={`${fieldClass(errors.mobile)} placeholder:text-[12px]`}
          />
          <FieldError>{errors.mobile}</FieldError>
        </div>

        <div>
          <FieldLabel htmlFor="elig-verified-email" required>
            Email Address
          </FieldLabel>
          <input
            id="elig-verified-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearError("email");
            }}
            className={`${fieldClass(errors.email)} placeholder:text-[12px]`}
          />
          <FieldError>{errors.email}</FieldError>
        </div>
      </form>
    </Card>
  );
};

export default EligibilityVerificationGate;
