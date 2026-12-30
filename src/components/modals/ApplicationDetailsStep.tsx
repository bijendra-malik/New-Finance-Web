import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { AADHAAR_REGEX, EMAIL_REGEX, MOBILE_REGEX, PAN_REGEX } from "../../utils/validation";
import Button from "../ui/Button";
import CodeBoxes from "../ui/CodeBoxes";
import { DateOfBirthPicker } from "../form/FormControls";
import CaptchaField from "../ui/CaptchaField";
import { advanceOnEnter } from "../../utils/enterToNext";
import { Field, FieldErrorText, FieldLabel, Select, VerifyField } from "./applicationModalFields";
import type { ApplicationModalForm } from "./useApplicationModalForm";

const STEPS = ["Details", "Location", "Contact"] as const;

const OTP_BUTTON_CLASS =
  "inline-flex min-h-10 w-full cursor-pointer items-center justify-center rounded-xl bg-(--brand-navy) px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-(--brand-navy-deep) active:bg-(--brand-teal-deep) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-40) focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

const InlineOtpPanel = ({
  idPrefix, label, value, onChange, invalid, busy, verifyLabel, onVerify, canVerify,
}: {
  idPrefix: string; label: string; value: string; onChange: (value: string) => void;
  invalid: boolean; busy: boolean; verifyLabel: string; onVerify: () => void; canVerify: boolean;
}) => (
  <div className="mt-2.5 space-y-2">
    <CodeBoxes
      idPrefix={idPrefix}
      label={label}
      value={value}
      onChange={onChange}
      invalid={invalid}
      disabled={busy}
    />
    <button
      type="button"
      onClick={onVerify}
      disabled={busy || !canVerify}
      className={OTP_BUTTON_CLASS}
    >
      {verifyLabel}
    </button>
  </div>
);

const ApplicationDetailsStep = ({ form }: { form: ApplicationModalForm }) => {
  const {
    isLoginMode,
    signupStep,
    setSignupStep,
    fullName,
    setFullName,
    mobile,
    handleMobileChange,
    email,
    handleEmailChange,
    dob,
    setDob,
    pan,
    setPan,
    cleanEmail,
    continent,
    selectContinent,
    country,
    selectCountry,
    stateName,
    selectState,
    aadhaar,
    handleAadhaarChange,
    continentOptions,
    continentsLoading,
    countryOptions,
    countriesLoading,
    stateOptions,
    statesLoading,
    fieldErrors,
    setFieldErrors,
    panVerified,
    panVerifyBusy,
    handleVerifyPan,
    aadhaarVerified,
    handleVerifyAadhaar,
    emailVerified,
    emailOtp,
    setEmailOtp,
    emailOtpBusy,
    emailOtpError,
    setEmailOtpError,
    emailOtpNotice,
    emailOtpSent,
    handleSendEmailOtp,
    handleVerifyEmailOtp,
    mobileVerified,
    mobileOtp,
    setMobileOtp,
    mobileOtpBusy,
    mobileOtpError,
    setMobileOtpError,
    mobileOtpNotice,
    mobileOtpSent,
    handleSendMobileOtp,
    handleVerifyMobileOtp,
    detailsBusy,
    handleDetailsSubmit,
    handleLoginCaptchaVerified,
    handleClose,
    captcha,
  } = form;

  const stepVisibility = (stepNumber: 1 | 2 | 3) =>
    !isLoginMode && signupStep !== stepNumber ? "max-sm:hidden" : "";

  return (
    <form onSubmit={handleDetailsSubmit} onKeyDown={advanceOnEnter} className="space-y-4" noValidate>
      {/* Small-screen step rail */}
      {!isLoginMode && (
        <ol className="flex items-center gap-1.5 sm:hidden" aria-label="Registration steps">
          {STEPS.map((label, index) => {
            const stepNumber = (index + 1) as 1 | 2 | 3;
            const active = signupStep === stepNumber;
            const done = signupStep > stepNumber;
            return (
              <li key={label} className="min-w-0 flex-1">
                <span
                  aria-current={active ? "step" : undefined}
                  className={`flex items-center justify-center gap-1 rounded-full px-2 py-1.5 text-[11px] font-bold uppercase tracking-wide ${active
                    ? "bg-(--brand-teal) text-white"
                    : done
                      ? "bg-(--brand-teal-14) text-(--brand-navy)"
                      : "bg-slate-100 text-slate-500"
                    }`}
                >
                  {done
                    ? <Check className="h-3 w-3 shrink-0" strokeWidth={3} aria-hidden="true" />
                    : <span aria-hidden="true">{stepNumber}.</span>}
                  <span className="truncate">{label}</span>
                </span>
              </li>
            );
          })}
        </ol>
      )}

      {isLoginMode && (
        <Field
          label="Mobile Number"
          type="tel"
          name="mobile"
          value={mobile}
          onChange={handleMobileChange}
          placeholder="10-Digit Mobile Number"
          error={fieldErrors.mobile}
          inputMode="numeric"
          autoComplete="tel"
          maxLength={10}
        />
      )}

      {/* Signup fields — one aligned grid: 1 column on phones, 2 on tablets, 3 on large screens */}
      {!isLoginMode && (
        <div className="grid grid-cols-1 gap-x-4 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Step 1 — identity */}
          <Field
            label="Full Name" type="text" name="fullName"
            value={fullName} onChange={(v) => { setFullName(v); setFieldErrors((p) => ({ ...p, fullName: "" })); }}
            placeholder="As Per Your PAN Card" error={fieldErrors.fullName}
            containerCls={stepVisibility(1)}
          />
          <div className={stepVisibility(1)}>
            <FieldLabel htmlFor="apply-dob-day">Date of Birth</FieldLabel>
            <DateOfBirthPicker
              id="apply-dob-day"
              value={dob}
              onChange={(v) => { setDob(v); setFieldErrors((p) => ({ ...p, dob: "" })); }}
              err={fieldErrors.dob}
            />
          </div>
          <VerifyField
            id="apply-pan" label="PAN Number" name="pan" value={pan} maxLength={10}
            onChange={setPan} placeholder="ABCDE1234F" error={fieldErrors.pan}
            extraCls="uppercase tracking-wider"
            containerCls={stepVisibility(1)}
            verified={panVerified}
            verifyLabel={panVerifyBusy ? "Verifying…" : "Verify PAN"}
            onVerify={handleVerifyPan}
            verifyDisabled={panVerifyBusy || !PAN_REGEX.test(pan)}
          />

          {/* Step 2 — location and Aadhaar (unlocked by a verified PAN) */}
          <Select
            label="Continent" name="continent"
            value={continent}
            options={continentOptions.map((c) => c.name)}
            placeholder={!panVerified ? "Verify PAN first" : continentsLoading ? "Loading…" : "Select continent"}
            disabled={!panVerified || continentsLoading}
            onChange={selectContinent}
            error={fieldErrors.continent}
            containerCls={stepVisibility(2)}
          />
          <Select
            label="Country" name="country"
            value={country}
            options={countryOptions.map((c) => c.name)}
            placeholder={
              !panVerified ? "Verify PAN first"
                : !continent ? "Select a continent first"
                  : countriesLoading ? "Loading…" : "Select country"
            }
            disabled={!panVerified || !continent || countriesLoading}
            onChange={selectCountry}
            error={fieldErrors.country}
            containerCls={stepVisibility(2)}
          />
          <Select
            label="State" name="state"
            value={stateName}
            options={stateOptions}
            placeholder={
              !panVerified ? "Verify PAN first"
                : !country ? "Select a country first"
                  : statesLoading ? "Loading…" : "Select state"
            }
            disabled={!panVerified || !country || statesLoading}
            onChange={selectState}
            error={fieldErrors.state}
            containerCls={stepVisibility(2)}
          />
          <VerifyField
            id="apply-aadhaar" label="Aadhaar Number" name="aadhaar" value={aadhaar}
            onChange={handleAadhaarChange} placeholder="12-Digit Aadhaar"
            inputMode="numeric" maxLength={12} error={fieldErrors.aadhaar}
            extraCls="tracking-wider"
            containerCls={stepVisibility(2)}
            disabled={!panVerified}
            verified={aadhaarVerified}
            verifyLabel="Verify Aadhaar"
            onVerify={handleVerifyAadhaar}
            verifyDisabled={!panVerified || !AADHAAR_REGEX.test(aadhaar)}
          />

          {/* Step 3 — email and phone OTP (unlocked by a verified Aadhaar) */}
          <VerifyField
            id="apply-email" label="Email Address" name="email" type="email"
            value={email} onChange={handleEmailChange} placeholder="you@example.com"
            autoComplete="email" error={fieldErrors.email}
            containerCls={stepVisibility(3)}
            disabled={!aadhaarVerified}
            verified={emailVerified}
            verifyLabel={emailOtpBusy === "send" ? "Sending…" : emailOtpSent ? "Resend OTP" : "Get OTP"}
            onVerify={handleSendEmailOtp}
            verifyDisabled={!aadhaarVerified || emailOtpBusy === "send" || !EMAIL_REGEX.test(cleanEmail)}
          >
            {emailOtpSent && (
              <InlineOtpPanel
                idPrefix="apply-email-otp"
                label="Email OTP"
                value={emailOtp}
                onChange={(v) => { setEmailOtp(v); setEmailOtpError(""); }}
                invalid={Boolean(emailOtpError)}
                busy={emailOtpBusy === "verify"}
                verifyLabel={emailOtpBusy === "verify" ? "Verifying…" : "Verify Email"}
                onVerify={handleVerifyEmailOtp}
                canVerify={emailOtp.length === 6}
              />
            )}
            {emailOtpError && <FieldErrorText>{emailOtpError}</FieldErrorText>}
            {emailOtpNotice && !emailOtpError && (
              <p role="status" className="mt-1.5 text-xs font-medium text-emerald-600">{emailOtpNotice}</p>
            )}
          </VerifyField>

          <VerifyField
            id="apply-mobile" label="Phone Number" name="mobile" type="tel"
            value={mobile} onChange={handleMobileChange} placeholder="10-Digit Mobile Number"
            autoComplete="tel" inputMode="numeric" maxLength={10} error={fieldErrors.mobile}
            containerCls={stepVisibility(3)}
            disabled={!aadhaarVerified}
            verified={mobileVerified}
            verifyLabel={mobileOtpBusy === "send" ? "Sending…" : mobileOtpSent ? "Resend OTP" : "Get OTP"}
            onVerify={handleSendMobileOtp}
            verifyDisabled={!aadhaarVerified || mobileOtpBusy === "send" || !MOBILE_REGEX.test(mobile)}
          >
            {mobileOtpSent && (
              <InlineOtpPanel
                idPrefix="apply-mobile-otp"
                label="Mobile OTP"
                value={mobileOtp}
                onChange={(v) => { setMobileOtp(v); setMobileOtpError(""); }}
                invalid={Boolean(mobileOtpError)}
                busy={mobileOtpBusy === "verify"}
                verifyLabel={mobileOtpBusy === "verify" ? "Verifying…" : "Verify Mobile"}
                onVerify={handleVerifyMobileOtp}
                canVerify={mobileOtp.length >= 4}
              />
            )}
            {mobileOtpError && <FieldErrorText>{mobileOtpError}</FieldErrorText>}
            {mobileOtpNotice && !mobileOtpError && (
              <p role="status" className="mt-1.5 text-xs font-medium text-emerald-600">{mobileOtpNotice}</p>
            )}
          </VerifyField>
        </div>
      )}

      <hr className={`border-t border-(--form-field-border) ${isLoginMode ? "" : "max-sm:hidden"}`} />

      <div className={`flex flex-col gap-3 ${isLoginMode ? "" : "sm:flex-row sm:items-end sm:justify-between"}`}>
        <CaptchaField
          captcha={captcha}
          idPrefix="apply-captcha"
          onVerified={isLoginMode ? () => void handleLoginCaptchaVerified() : undefined}
          className={`sm:shrink-0${!isLoginMode && signupStep !== 3 ? " max-sm:hidden" : ""}`}
        />
        <div className={`flex w-full flex-col gap-2 sm:gap-3 ${isLoginMode ? "sm:flex-row" : "sm:w-auto sm:shrink-0 sm:flex-row"}`}>
          {!isLoginMode && signupStep > 1 && (
            <Button
              type="button"
              variant="outline"
              className="w-full sm:hidden"
              onClick={() => setSignupStep((signupStep - 1) as 1 | 2 | 3)}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            className={`w-full ${isLoginMode ? "sm:flex-1" : "sm:w-auto sm:min-w-28"}${!isLoginMode && signupStep > 1 ? " max-sm:hidden" : ""}`}
            onClick={handleClose}
          >
            Cancel
          </Button>
          {!isLoginMode && signupStep < 3 && (
            <Button
              type="button"
              className="w-full whitespace-nowrap sm:hidden"
              disabled={signupStep === 1 ? !panVerified : !aadhaarVerified}
              onClick={() => setSignupStep((signupStep + 1) as 1 | 2 | 3)}
            >
              Next
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
          <Button
            type="submit"
            className={`w-full whitespace-nowrap ${isLoginMode ? "sm:flex-1" : "sm:w-auto sm:min-w-32"}${!isLoginMode && signupStep < 3 ? " max-sm:hidden" : ""}`}
            loading={detailsBusy}
          >
            {detailsBusy ? "Sending OTP…" : isLoginMode ? "Log In" : "Continue"}
            {!detailsBusy && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </Button>
        </div>
      </div>
    </form>
  );
};

export default ApplicationDetailsStep;
