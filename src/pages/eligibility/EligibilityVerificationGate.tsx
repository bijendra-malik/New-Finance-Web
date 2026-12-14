import { useEffect, useState } from "react";
import { EMAIL_REGEX, MOBILE_REGEX, NAME_REGEX, ageOn } from "../../utils/validation";
import {
  readEligibilityVerificationError,
  requestEligibilityOtp,
  verifyEligibilityOtp,
  type EligibilityContact,
} from "../../api/eligibilityVerification";
import { Card, FieldError, FieldLabel } from "./fieldControls";
import { fieldClass } from "../../utils/formatters";
import { DateOfBirthPicker } from "../../components/form/FormControls";
import { useEmailOtp } from "../../hooks/useEmailOtp";
import CodeBoxes from "../../components/ui/CodeBoxes";

const OTP_LENGTH = 6;

const sendButtonClass =
  "h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl bg-(--brand-navy) px-3 text-[11.5px] font-bold text-white transition-colors hover:bg-(--brand-navy-deep) disabled:cursor-not-allowed disabled:opacity-60";
const verifyButtonClass =
  "cursor-pointer rounded-lg bg-(--brand-navy) px-4 py-2 text-[11.5px] font-bold text-white transition-colors hover:bg-(--brand-navy-deep) disabled:cursor-not-allowed disabled:opacity-60";
const resendButtonClass =
  "cursor-pointer text-[11.5px] font-semibold text-(--brand-navy) underline underline-offset-2 hover:text-(--brand-navy-deep) disabled:cursor-not-allowed disabled:opacity-60";

const EligibilityVerificationGate = ({
  product,
  productLabel,
  onVerified,
}: {
  product: string;
  productLabel: string;
  onVerified: (contact: EligibilityContact, token: string) => void;
}) => {
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  // Mobile code, sent by the eligibility service.
  const [mobileSent, setMobileSent] = useState(false);
  const [mobileCode, setMobileCode] = useState("");
  const [mobileNotice, setMobileNotice] = useState("");
  const [mobileError, setMobileError] = useState("");
  const [sendingMobile, setSendingMobile] = useState(false);
  const [verifyingMobile, setVerifyingMobile] = useState(false);
  const [mobileVerified, setMobileVerified] = useState(false);
  const [token, setToken] = useState("");

  // Email code, sent by this site's own mail service.
  const emailOtp = useEmailOtp({ email, fullName });
  const emailBusy = emailOtp.busy !== "";

  const busy = sendingMobile || verifyingMobile || emailBusy;
  const cleanEmail = email.trim();

  const clearError = (key: string) => {
    setErrors((previous) => (previous[key] ? { ...previous, [key]: "" } : previous));
  };

  const detailErrors = () => {
    const next: Record<string, string> = {};
    const name = fullName.trim();
    if (!name) next.fullName = "Enter your full name";
    else if (!NAME_REGEX.test(name)) next.fullName = "Enter your name as it appears on your PAN card";

    if (!dob) next.dob = "Select your date of birth";
    else {
      const age = ageOn(dob);
      if (age < 0) next.dob = "Select your date of birth";
      else if (age < 18) next.dob = "You must be at least 18 years old";
      else if (age > 65) next.dob = "You must be 65 years or younger";
    }

    if (!mobile) next.mobile = "Enter your mobile number";
    else if (!MOBILE_REGEX.test(mobile)) next.mobile = "Enter a valid 10-digit mobile number";

    if (!cleanEmail) next.email = "Enter your email address";
    else if (!EMAIL_REGEX.test(cleanEmail)) next.email = "Enter a valid email address";

    return next;
  };

  const sendMobileOtp = async () => {
    if (busy || mobileVerified) return;

    const next = detailErrors();
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length > 0) return;

    setSendingMobile(true);
    setMobileError("");
    try {
      const reply = await requestEligibilityOtp(product, { mobile, email: cleanEmail });
      setMobileSent(true);
      setMobileCode("");
      setMobileNotice(reply?.message || `We sent a 6-digit code to ${mobile}.`);
    } catch (error) {
      const failure = readEligibilityVerificationError(error);
      if (failure.fieldErrors) setErrors((previous) => ({ ...previous, ...failure.fieldErrors }));
      setMobileError(failure.message);
    } finally {
      setSendingMobile(false);
    }
  };

  const verifyMobileCode = async (code = mobileCode) => {
    if (busy || mobileVerified) return;

    if (!new RegExp(`^\\d{${OTP_LENGTH}}$`).test(code)) {
      setMobileError(`Enter the ${OTP_LENGTH}-digit code`);
      return;
    }

    setVerifyingMobile(true);
    setMobileError("");
    try {
      const reply = await verifyEligibilityOtp(product, { mobile, email: cleanEmail, otp: code });
      setToken(typeof reply.verificationToken === "string" ? reply.verificationToken : "");
      setMobileVerified(true);
      setMobileNotice("Mobile number verified.");
    } catch (error) {
      const failure = readEligibilityVerificationError(error);
      setMobileError(failure.message);
    } finally {
      setVerifyingMobile(false);
    }
  };

  const sendEmailOtp = async () => {
    if (busy || emailOtp.verified) return;

    const next = detailErrors();
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length > 0) return;

    await emailOtp.send();
  };

  useEffect(() => {
    if (!mobileVerified || !emailOtp.verified || !token) return;
    onVerified(
      { mobile, email: cleanEmail, fullName: fullName.trim(), dob },
      token,
    );
  }, [mobileVerified, emailOtp.verified, token, mobile, cleanEmail, fullName, dob, onVerified]);

  return (
    <Card
      title="Verify Your Details"
      badge={productLabel}
      note="Enter your details below. We send a one-time password (OTP) to your mobile number and to your email address."
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11.5px] font-semibold text-slate-500">
            {mobileVerified && emailOtp.verified
              ? "Both checks are done. Continuing..."
              : "Verify your mobile number and your email address to continue."}
          </p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500">
            {["No documents needed", "Codes expire in 10 minutes"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-(--brand-teal)" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      }
    >
      <form id="eligibility-verify-details" noValidate onSubmit={(event) => event.preventDefault()} className="grid gap-5">
        {formError && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] leading-5 text-red-700">
            {formError}
          </p>
        )}

        {/* Name and date of birth, one row */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="elig-full-name" required>
              Full Name
            </FieldLabel>
            <input
              id="elig-full-name"
              type="text"
              autoComplete="name"
              placeholder="As Per Your PAN Card"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value);
                clearError("fullName");
              }}
              className={fieldClass(errors.fullName)}
            />
            <FieldError>{errors.fullName}</FieldError>
          </div>

          <div>
            <FieldLabel htmlFor="elig-dob" required>
              Date of Birth
            </FieldLabel>
            <DateOfBirthPicker
              id="elig-dob"
              value={dob}
              onChange={(next) => {
                setDob(next);
                clearError("dob");
              }}
              err={errors.dob}
              minAge={18}
              maxAge={65}
              variant="page"
            />
          </div>
        </div>

        {/* Mobile and email, each with its own send button */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="elig-verified-mobile" required>
              Mobile Number
            </FieldLabel>
            <div className="flex items-start gap-2">
              <input
                id="elig-verified-mobile"
                type="text"
                inputMode="tel"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="10-Digit Mobile Number"
                value={mobile}
                disabled={mobileVerified}
                onChange={(event) => {
                  setMobile(event.target.value.replace(/\D/g, "").slice(0, 10));
                  clearError("mobile");
                }}
                className={`${fieldClass(errors.mobile)} min-w-0 flex-1 disabled:cursor-not-allowed disabled:text-slate-500`}
              />
              {mobileVerified ? (
                <span className="flex h-10.5 shrink-0 items-center text-[11.5px] font-bold text-emerald-600">✓ Verified</span>
              ) : (
                <button type="button" onClick={() => void sendMobileOtp()} disabled={busy} className={sendButtonClass}>
                  {sendingMobile ? "Sending..." : mobileSent ? "Resend" : "Send OTP"}
                </button>
              )}
            </div>
            <FieldError>{errors.mobile}</FieldError>

            {mobileSent && (
              <div className="mt-3">
                {mobileVerified ? (
                  <p className="text-[11.5px] font-semibold text-emerald-600">✓ Mobile number verified</p>
                ) : (
                  <>
                    <p className="mb-2 text-[11.5px] leading-4 text-(--text-muted)">
                      {mobileNotice || `Enter the ${OTP_LENGTH}-digit code sent to ${mobile}.`}
                    </p>
                    <CodeBoxes
                      idPrefix="elig-mobile-otp"
                      label="Mobile OTP"
                      value={mobileCode}
                      onChange={(next) => {
                        setMobileCode(next);
                        setMobileError("");
                      }}
                      onComplete={(code) => void verifyMobileCode(code)}
                      error={mobileError}
                      disabled={verifyingMobile}
                    />
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => void verifyMobileCode()}
                        disabled={verifyingMobile}
                        className={verifyButtonClass}
                      >
                        {verifyingMobile ? "Verifying..." : "Verify"}
                      </button>
                      <button type="button" onClick={() => void sendMobileOtp()} disabled={busy} className={resendButtonClass}>
                        Send again
                      </button>
                    </div>
                    {mobileError && <p className="mt-1 text-[11.5px] font-semibold text-red-500">{mobileError}</p>}
                  </>
                )}
              </div>
            )}
          </div>

          <div>
            <FieldLabel htmlFor="elig-verified-email" required>
              Email Address
            </FieldLabel>
            <div className="flex items-start gap-2">
              <input
                id="elig-verified-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                disabled={emailOtp.verified}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearError("email");
                }}
                className={`${fieldClass(errors.email)} min-w-0 flex-1 disabled:cursor-not-allowed disabled:text-slate-500`}
              />
              {emailOtp.verified ? (
                <span className="flex h-10.5 shrink-0 items-center text-[11.5px] font-bold text-emerald-600">✓ Verified</span>
              ) : (
                <button type="button" onClick={() => void sendEmailOtp()} disabled={busy} className={sendButtonClass}>
                  {emailOtp.busy === "send" ? "Sending..." : emailOtp.sent ? "Resend" : "Send OTP"}
                </button>
              )}
            </div>
            <FieldError>{errors.email}</FieldError>

            {emailOtp.sent && (
              <div className="mt-3">
                {emailOtp.verified ? (
                  <p className="text-[11.5px] font-semibold text-emerald-600">✓ Email address verified</p>
                ) : (
                  <>
                    <p className="mb-2 text-[11.5px] leading-4 text-(--text-muted)">
                      {emailOtp.notice || `Enter the ${OTP_LENGTH}-digit code sent to ${cleanEmail}.`}
                    </p>
                    <CodeBoxes
                      idPrefix="elig-email-otp"
                      label="Email OTP"
                      value={emailOtp.code}
                      onChange={(next) => {
                        emailOtp.setCode(next);
                        emailOtp.setError("");
                      }}
                      onComplete={() => void emailOtp.verify()}
                      error={emailOtp.error}
                      disabled={emailOtp.busy === "verify"}
                    />
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => void emailOtp.verify()}
                        disabled={emailBusy}
                        className={verifyButtonClass}
                      >
                        {emailOtp.busy === "verify" ? "Verifying..." : "Verify"}
                      </button>
                      <button type="button" onClick={() => void sendEmailOtp()} disabled={busy} className={resendButtonClass}>
                        Send again
                      </button>
                    </div>
                    {emailOtp.error && <p className="mt-1 text-[11.5px] font-semibold text-red-500">{emailOtp.error}</p>}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </form>
    </Card>
  );
};

export default EligibilityVerificationGate;
