import { AADHAAR_REGEX, EMAIL_REGEX, MOBILE_REGEX, PAN_REGEX } from "../../utils/validation";
import Button from "../ui/Button";
import CodeBoxes from "../ui/CodeBoxes";
import { DateOfBirthPicker } from "../form/FormControls";
import CaptchaField from "../ui/CaptchaField";
import { advanceOnEnter } from "../../utils/enterToNext";
import { Field, Select, VerifyField } from "./applicationModalFields";
import type { ApplicationModalForm } from "./useApplicationModalForm";

const STEPS = ["Details", "Location", "Contact"] as const;

const OTP_BUTTON_CLASS =
  "w-full cursor-pointer rounded-lg bg-(--brand-navy) px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";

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
    <form onSubmit={handleDetailsSubmit} onKeyDown={advanceOnEnter} className="space-y-3" noValidate>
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
                  className={`flex items-center justify-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${active
                    ? "bg-(--brand-teal) text-white"
                    : done
                      ? "bg-(--brand-teal-14) text-(--brand-navy)"
                      : "bg-slate-100 text-slate-500"
                    }`}
                >
                  {stepNumber}. {label}
                </span>
              </li>
            );
          })}
        </ol>
      )}

      {isLoginMode && (
        <div className="mt-1">
          <label htmlFor="apply-mobile" className="block text-xs font-semibold mb-1.5 uppercase tracking-wide text-(--brand-dark)">
            Mobile Number <span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            id="apply-mobile"
            type="tel"
            name="mobile"
            autoComplete="tel"
            inputMode="numeric"
            maxLength={10}
            value={mobile}
            onChange={(event) => handleMobileChange(event.target.value)}
            placeholder="10-Digit Mobile Number"
            className={`w-full px-3.5 py-2.5 border rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-(--brand-teal-20) focus:border-(--brand-teal) ${fieldErrors.mobile ? "border-red-400" : "border-(--form-field-border)"}`}
          />
          {fieldErrors.mobile && <p className="text-xs text-red-500 mt-1">{fieldErrors.mobile}</p>}
        </div>
      )}

      {/* Signup fields — one aligned grid: 1 column on phones, 2 on tablets, 3 on large screens */}
      {!isLoginMode && (
        <div className="mt-1 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {/* Step 1 — identity */}
          <Field
            label="Full Name" type="text" name="fullName"
            value={fullName} onChange={(v) => { setFullName(v); setFieldErrors((p) => ({ ...p, fullName: "" })); }}
            placeholder="As Per Your PAN Card" error={fieldErrors.fullName}
            containerCls={stepVisibility(1)}
          />
          <div className={stepVisibility(1)}>
            <label htmlFor="apply-dob-day" className="block text-xs font-semibold mb-1.5 uppercase tracking-wide text-(--brand-dark)">
              Date of Birth <span className="text-red-500 ml-0.5">*</span>
            </label>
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
              <div className="mt-2 space-y-2">
                <CodeBoxes
                  idPrefix="apply-email-otp"
                  label="Email OTP"
                  value={emailOtp}
                  onChange={(v) => { setEmailOtp(v); setEmailOtpError(""); }}
                  invalid={Boolean(emailOtpError)}
                  disabled={emailOtpBusy === "verify"}
                />
                <button
                  type="button"
                  onClick={handleVerifyEmailOtp}
                  disabled={emailOtpBusy === "verify" || emailOtp.length !== 6}
                  className={OTP_BUTTON_CLASS}
                >
                  {emailOtpBusy === "verify" ? "Verifying…" : "Verify Email"}
                </button>
              </div>
            )}
            {emailOtpError && <p className="text-xs text-red-500 mt-1">{emailOtpError}</p>}
            {emailOtpNotice && !emailOtpError && <p className="mt-1 text-xs font-medium text-emerald-600">{emailOtpNotice}</p>}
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
              <div className="mt-2 space-y-2">
                <CodeBoxes
                  idPrefix="apply-mobile-otp"
                  label="Mobile OTP"
                  value={mobileOtp}
                  onChange={(v) => { setMobileOtp(v); setMobileOtpError(""); }}
                  invalid={Boolean(mobileOtpError)}
                  disabled={mobileOtpBusy === "verify"}
                />
                <button
                  type="button"
                  onClick={handleVerifyMobileOtp}
                  disabled={mobileOtpBusy === "verify" || mobileOtp.length < 4}
                  className={OTP_BUTTON_CLASS}
                >
                  {mobileOtpBusy === "verify" ? "Verifying…" : "Verify Mobile"}
                </button>
              </div>
            )}
            {mobileOtpError && <p className="text-xs text-red-500 mt-1">{mobileOtpError}</p>}
            {mobileOtpNotice && !mobileOtpError && <p className="mt-1 text-xs font-medium text-emerald-600">{mobileOtpNotice}</p>}
          </VerifyField>
        </div>
      )}

      <hr className={`my-4 border-t border-(--form-field-border) ${isLoginMode ? "" : "max-sm:hidden"}`} />

      <div className={`mt-4 flex flex-col gap-3 ${isLoginMode ? "" : "sm:flex-row sm:items-center sm:justify-between"}`}>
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
              className="w-full rounded-lg font-semibold sm:hidden"
              onClick={() => setSignupStep((signupStep - 1) as 1 | 2 | 3)}
            >
              ← Back
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            className={`w-full rounded-lg font-semibold ${isLoginMode ? "sm:flex-1" : "sm:w-auto sm:flex-1 sm:min-w-28"}${!isLoginMode && signupStep > 1 ? " max-sm:hidden" : ""}`}
            onClick={handleClose}
          >
            Cancel
          </Button>
          {!isLoginMode && signupStep < 3 && (
            <Button
              type="button"
              className="w-full whitespace-nowrap rounded-lg font-semibold sm:hidden"
              disabled={signupStep === 1 ? !panVerified : !aadhaarVerified}
              onClick={() => setSignupStep((signupStep + 1) as 1 | 2 | 3)}
            >
              Next →
            </Button>
          )}
          <Button
            type="submit"
            className={`w-full whitespace-nowrap rounded-lg font-semibold ${isLoginMode ? "sm:flex-1" : "sm:w-auto sm:flex-1 sm:min-w-32"}${!isLoginMode && signupStep < 3 ? " max-sm:hidden" : ""}`}
            loading={detailsBusy}
          >
            {detailsBusy ? "Sending OTP…" : isLoginMode ? "Log In →" : "Continue →"}
          </Button>
        </div>
      </div>
    </form>
  );
};

export default ApplicationDetailsStep;
