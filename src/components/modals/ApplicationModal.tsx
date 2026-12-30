import { createPortal } from "react-dom";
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
    apiError,
    blockedNotice,
    setBlockedNotice,
    alreadyRegistered,
    handleClose,
    switchMode,
  } = form;

  if (!props.isOpen) return null;

  return createPortal(
    <>
      {/* Backdrop — above the header (z-55) */}
      <div
        className="fixed inset-0 bg-black/70 z-90 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal — single-card eligibility gateway */}
      <div className="fixed inset-0 z-110 flex items-center justify-center p-3 sm:p-4">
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
                    {mode === "signin" ? "Welcome back" : loanKey ? productName : "Create your account"}
                  </h2>
                  <p className="mt-0.5 text-xs sm:text-sm text-white/70">
                    {mode === "signin"
                      ? `Login with the mobile number registered with us. To create a new account, switch to Register New Account above.`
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
              <ol className={`mt-3 flex-wrap items-center gap-x-2 gap-y-1.5 ${isLoginMode ? "flex" : "hidden sm:flex"}`}>

                {[
                  { label: isLoginMode ? "Your number" : "Your details", state: step === "otp" ? "done" : "active" },
                  { label: "Verify mobile", state: step === "otp" ? "active" : "todo" },
                  { label: isLoginMode ? "Application Form" : "Application form", state: "todo" },
                ].map((s, i, arr) => (
                  <li key={s.label} className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1
                      text-[11px] font-bold uppercase tracking-wider transition-all
                      ${s.state === "active"
                        ? "bg-(--brand-teal) text-white shadow-(--brand-teal-44)"
                        : s.state === "done"
                          ? "bg-white/20 text-white border border-white/25"
                          : "bg-white/10 text-white/55 border border-white/15"}`}>
                      {s.state !== "todo" && (
                        <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                      {i + 1}. {s.label}
                    </span>
                    {i < arr.length - 1 && (
                      <span aria-hidden className="text-white/30 text-xs">→</span>
                    )}
                  </li>
                ))}
              </ol>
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

              {/* Feature 1 — the number is already registered, so the panel has
                  switched itself to LogIn. Informational only: the shift needs no
                  click, and the tab pills above still allow going back. */}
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

              {/* Capture applicant identity before opening the loan form. */}
              {step === "details" && <ApplicationDetailsStep form={form} />}

              {/* Step 2 — the OTP from POST /auth/{loanKey} (apply) or
                  POST /auth/login/request-otp (sign-in). A refused application
                  is told when the API reopens it, so the OTP form itself is
                  withheld while that notice stands. */}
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
