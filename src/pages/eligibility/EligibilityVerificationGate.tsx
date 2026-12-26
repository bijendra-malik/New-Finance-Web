import { useEffect, useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { EMAIL_REGEX, MOBILE_REGEX, NAME_REGEX, ageOn } from "../../utils/validation";
import {
  readEligibilityVerificationError,
  requestEligibilityOtp,
  verifyEligibilityOtp,
} from "../../api/eligibilityVerification";
import type { EligibilityContact } from "../../api/eligibilityTypes";
import { Card, FieldError, FieldLabel } from "./fieldControls";
import VerificationChannel from "./VerificationChannel";
import { fieldClass } from "../../utils/formatters";
import { DateOfBirthPicker } from "../../components/form/FormControls";
import { useEmailOtp } from "../../hooks/useEmailOtp";

const OTP_LENGTH = 6;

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
      icon={ShieldCheck}
      badge={productLabel}
      note="Enter your details below. We send a one-time password (OTP) to your mobile number and to your email address."
      footer={
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          {mobileVerified && emailOtp.verified ? (
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--brand-teal-deep)">
              <CheckCircle2 className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              Both checks are done. Continuing...
            </p>
          ) : (
            <p className="text-xs font-medium leading-4 text-slate-600">
              Verify your mobile number and your email address to continue.
            </p>
          )}
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600">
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
        {/* Name and date of birth, one row */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="elig-full-name" required>
              Full name
            </FieldLabel>
            <input
              id="elig-full-name"
              type="text"
              autoComplete="name"
              placeholder="As Per Your PAN Card"
              value={fullName}
              aria-invalid={errors.fullName ? true : undefined}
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
              Date of birth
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
        <div className="grid gap-5 sm:grid-cols-2">
          <VerificationChannel
            inputId="elig-verified-mobile"
            otpIdPrefix="elig-mobile-otp"
            label="Mobile number"
            type="text"
            inputMode="tel"
            autoComplete="tel-national"
            maxLength={10}
            placeholder="10-Digit Mobile Number"
            value={mobile}
            onChange={(next) => {
              setMobile(next.replace(/\D/g, "").slice(0, 10));
              clearError("mobile");
            }}
            error={errors.mobile}
            verified={mobileVerified}
            sent={mobileSent}
            sending={sendingMobile}
            verifying={verifyingMobile}
            busy={busy}
            notice={mobileNotice || `Enter the ${OTP_LENGTH}-digit code sent to ${mobile}.`}
            otpLabel="Mobile OTP"
            otpCode={mobileCode}
            onOtpChange={(next) => {
              setMobileCode(next);
              setMobileError("");
            }}
            otpError={mobileError}
            verifyLabel="Verify mobile number"
            onSend={() => void sendMobileOtp()}
            onVerify={(code) => void verifyMobileCode(code)}
          />

          <VerificationChannel
            inputId="elig-verified-email"
            otpIdPrefix="elig-email-otp"
            label="Email address"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(next) => {
              setEmail(next);
              clearError("email");
            }}
            error={errors.email}
            verified={emailOtp.verified}
            sent={emailOtp.sent}
            sending={emailOtp.busy === "send"}
            verifying={emailOtp.busy === "verify"}
            busy={busy}
            notice={emailOtp.notice || `Enter the ${OTP_LENGTH}-digit code sent to ${cleanEmail}.`}
            otpLabel="Email OTP"
            otpCode={emailOtp.code}
            onOtpChange={(next) => {
              emailOtp.setCode(next);
              emailOtp.setError("");
            }}
            otpError={emailOtp.error}
            verifyLabel="Verify email address"
            onSend={() => void sendEmailOtp()}
            onVerify={(code) => void emailOtp.verify(code)}
          />
        </div>
      </form>
    </Card>
  );
};

export default EligibilityVerificationGate;
