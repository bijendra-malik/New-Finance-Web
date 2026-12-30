import { createPortal } from "react-dom";
import { Check } from "lucide-react";
import Button from "../ui/Button";
import ApplicationDetailsStep from "./ApplicationDetailsStep";
import ApplicationOtpStep from "./ApplicationOtpStep";
import { useApplicationModalForm } from "./useApplicationModalForm";
import type { ApplicationModalProps } from "./applicationModalHelpers";

// ── Component ──────────────────────────────────────────────────────────────────

const ApplicationModal = (props: ApplicationModalProps) => {
  const form = useApplicationModalForm(props);
  const {
    navigate,
    productName,
    loanKey,
    mode,
    isLoginMode,
    step,
    panVerified,
    aadhaarVerified,
    emailVerified,
    mobileVerified,
    apiError,
    blockedNotice,
    setBlockedNotice,
    alreadyRegistered,
    handleClose,
    switchMode,
  } = form;

  const verificationSteps = [
    { label: "PAN", verified: panVerified },
    { label: "Aadhaar", verified: aadhaarVerified },
    { label: "Email", verified: emailVerified },
    { label: "Mobile", verified: mobileVerified },
  ];
  const verifiedCount = verificationSteps.filter((item) => item.verified).length;
  const currentVerificationStep = verificationSteps.findIndex((item) => !item.verified);
  const progressSteps = isLoginMode
    ? [
      { label: "Your number", state: step === "otp" ? "done" : "active" },
      { label: "Verify mobile", state: step === "otp" ? "active" : "todo" },
      { label: "Application Form", state: "todo" },
    ]
    : verificationSteps.map((item, index) => ({
      label: item.label,
      state: item.verified ? "done" : index === currentVerificationStep ? "active" : "todo",
    }));

  if (!props.isOpen) return null;

  return createPortal(
    <>
      {/* Backdrop — above the header (z-55) */}
      <div
        className="fixed inset-0 bg-black/70 z-90 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal — single-card eligibility gateway */}
      <div className="fixed inset-0 z-110 flex items-center justify-center p-2 sm:p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          className={`w-full min-w-0 flex flex-col shadow-2xl rounded-xl sm:rounded-2xl overflow-hidden bg-white max-h-[calc(100dvh-1rem)] sm:max-h-[92vh] ${isLoginMode ? "max-w-xl" : "max-w-4xl"}`}
        >

          {/* ── Header band — navy, single column: the Sign up / Sign in panel ── */}
          <div className="relative shrink-0 overflow-hidden bg-linear-to-br from-(--brand-navy) via-(--brand-dark) to-(--brand-navy-deep) text-white">
            <div className="h-1 w-full bg-(--brand-teal)" />
            <div className="px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {/* Sign up / Sign in — the panel's mode switch. */}
                  <div role="tablist" aria-label="Sign up or sign in"
                    className="inline-flex rounded-full bg-white/10 p-1">
                    {([["signup", "Register New Account"], ["signin", "LogIn"]] as const).map(([m, label]) => (
                      <button
                        key={m}
                        type="button"
                        role="tab"
                        aria-selected={mode === m}
                        onClick={() => switchMode(m)}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/70 ${mode === m ? "bg-(--brand-teal) text-white" : "text-white/70 hover:text-white"
                          }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <h2 id="apply-modal-title" className="mt-1.5 text-lg sm:text-xl font-extrabold tracking-tight">
                    {mode === "signin" ? "Welcome Back" : loanKey ? productName : "Create Your Account"}
                  </h2>
                  <p className="mt-0.5 text-xs sm:text-sm text-white/70">
                    {mode === "signin"
                      ? <>Login with the mobile number registered with us. To create a new account, switch to <span className="uppercase font-mono font-bold">Register New Account</span> above.</>
                      : "Add your contact and identity details to start your application."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close"
                  className="shrink-0 rounded-lg border border-white/25 bg-white/10 p-1.5 text-white/80 hover:bg-white/20 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-white/70 cursor-pointer"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              {/* Step rail */}
              <div className="mt-2.5 flex items-center gap-3">
                <ol
                  aria-label={isLoginMode ? "Login progress" : "Verification progress"}
                  className="-m-1 flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto p-1 sm:gap-2"
                >
                  {progressSteps.map((s, i, arr) => {
                    const isDone = s.state === "done";
                    const isActive = s.state === "active";
                    return (
                      <li
                        key={s.label}
                        aria-current={isActive ? "step" : undefined}
                        className="flex min-w-0 shrink-0 items-center gap-1.5 sm:flex-1 sm:gap-2"
                      >
                        <span className="inline-flex shrink-0 items-center gap-1.5">
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold transition-colors ${isDone
                              ? "bg-(--brand-teal) text-white"
                              : isActive
                                ? "bg-(--brand-yellow) text-(--brand-navy-deep) ring-2 ring-(--brand-yellow)/30"
                                : "border border-white/25 bg-white/10 text-white/55"
                              }`}
                          >
                            {isDone ? (
                              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                            ) : (
                              i + 1
                            )}
                          </span>
                          <span
                            className={`whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.08em] sm:text-[11px] ${isDone
                              ? "text-white"
                              : isActive
                                ? "text-(--brand-yellow)"
                                : "text-white/50"
                              }`}
                          >
                            {s.label}
                          </span>
                        </span>
                        {i < arr.length - 1 && (
                          <span
                            aria-hidden="true"
                            className={`h-px w-3 shrink-0 sm:w-auto sm:flex-1 ${isDone ? "bg-(--brand-teal)" : "bg-white/20"
                              }`}
                          />
                        )}
                      </li>
                    );
                  })}
                </ol>
                {!isLoginMode && (
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-bold tabular-nums text-white/85">
                    {verifiedCount}/{verificationSteps.length}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex-1 w-full min-w-0 min-h-0 flex flex-col bg-white overflow-hidden">

            {/* Body (scrolls when taller than the card) */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3 sm:px-5 sm:py-3.5 md:px-6 md:py-4">

              {/* API-level error */}
              {apiError && (
                <div className="mb-4 bg-(--form-error-bg) border border-red-200 rounded-lg px-4 py-3
                  text-sm text-red-600 flex gap-2.5 items-start">
                  <span className="shrink-0 text-base">⚠️</span>
                  <span>{apiError}</span>
                </div>
              )}

              {/* An earlier application for this product still blocks a new one. */}
              {blockedNotice && (
                <div
                  role="status"
                  className={`mb-4 rounded-xl border px-4 py-3 ${blockedNotice.kind === "rejected"
                    ? "border-amber-200 bg-amber-50"
                    : "border-slate-200 bg-slate-50"
                    }`}
                >
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${blockedNotice.kind === "rejected" ? "text-amber-700" : "text-slate-500"
                      }`}
                  >                      {blockedNotice.title}
                  </p>
                  <p
                    className={`mt-1 text-sm leading-6 ${blockedNotice.kind === "rejected" ? "text-amber-900" : "text-slate-700"
                      }`}
                  >
                    {blockedNotice.body}
                  </p>
                  {blockedNotice.detail && (
                    <p
                      className={`mt-1.5 text-xs leading-5 ${blockedNotice.kind === "rejected" ? "text-amber-800" : "text-slate-500"
                        }`}
                    >
                      {blockedNotice.detail}
                    </p>
                  )}
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                    <Button
                      variant="outline"
                      className="w-full rounded-lg font-semibold sm:w-auto"
                      onClick={() => {
                        setBlockedNotice(null);
                        if (step === "otp") form.setStep("details");
                      }}
                    >
                      Got it
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full rounded-lg font-semibold sm:w-auto"
                      onClick={() => {
                        setBlockedNotice(null);
                        handleClose();
                        navigate("/applications");
                      }}
                    >
                      View my applications
                    </Button>
                    {blockedNotice.kind === "rejected" && (
                      <Button
                        variant="ghost"
                        className="w-full rounded-lg font-semibold sm:w-auto"
                        onClick={() => {
                          setBlockedNotice(null);
                          handleClose();
                          navigate("/how-to-improve-credit-score");
                        }}
                      >
                        How to improve your credit score
                      </Button>
                    )}
                  </div>
                </div>
              )}

              {alreadyRegistered && (
                <div role="status" className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Already in our system</p>
                  <p className="mt-1 text-sm text-emerald-800">
                    This mobile number is already registered with us, so we have moved you to
                    sign in. The OTP for {productName} has been sent to this number — enter it
                    below to continue.
                  </p>
                </div>
              )}

              {step === "details" && <ApplicationDetailsStep form={form} />}

              {step === "otp" && blockedNotice?.kind !== "rejected" && <ApplicationOtpStep form={form} />}

            </div>
          </div>
        </div>
      </div>

    </>,
    document.body
  );
};

export default ApplicationModal;
