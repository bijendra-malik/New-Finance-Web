import { createPortal } from "react-dom";
import ApplicationDetailsStep from "./ApplicationDetailsStep";
import ApplicationModalHeader from "./ApplicationModalHeader";
import ApplicationModalNotices from "./ApplicationModalNotices";
import ApplicationOtpStep from "./ApplicationOtpStep";
import { useApplicationModalFocus } from "./useApplicationModalFocus";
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
  const dialogRef = useApplicationModalFocus();

  if (!props.isOpen) return null;

  const title = mode === "signin" ? "Welcome Back" : loanKey ? productName : "Create Your Account";

  return createPortal(
    <>
      <div
        aria-hidden="true"
        className="modal-backdrop-in fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
        style={{ zIndex: "var(--z-backdrop)" }}
        onClick={handleClose}
      />

      {/* Modal — single-card eligibility gateway */}
      <div
        className="fixed inset-0 flex items-center justify-center p-2 sm:p-4"
        style={{ zIndex: "var(--z-modal)" }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          aria-describedby="apply-modal-desc"
          tabIndex={-1}
          className={`modal-dialog-in flex max-h-[calc(100dvh-1rem)] w-full min-w-0 flex-col overflow-hidden rounded-2xl bg-white shadow-2xl outline-none sm:max-h-[92vh] ${isLoginMode ? "max-w-xl" : "max-w-4xl"}`}
        >
          <ApplicationModalHeader
            mode={mode}
            title={title}
            isLoginMode={isLoginMode}
            step={step}
            panVerified={panVerified}
            aadhaarVerified={aadhaarVerified}
            emailVerified={emailVerified}
            mobileVerified={mobileVerified}
            onSwitchMode={switchMode}
            onClose={handleClose}
          />

          <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-hidden bg-white">

            {/* Body (scrolls when taller than the card) */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5 sm:py-4 md:px-6 md:py-5">
              <ApplicationModalNotices
                apiError={apiError}
                blockedNotice={blockedNotice}
                alreadyRegistered={alreadyRegistered}
                productName={productName}
                onDismissBlocked={() => {
                  setBlockedNotice(null);
                  if (step === "otp") form.setStep("details");
                }}
                onViewApplications={() => {
                  setBlockedNotice(null);
                  handleClose();
                  navigate("/applications");
                }}
                onImproveCreditScore={() => {
                  setBlockedNotice(null);
                  handleClose();
                  navigate("/how-to-improve-credit-score");
                }}
              />

              <div key={step} className="modal-step-in">
                {step === "details" && <ApplicationDetailsStep form={form} />}

                {step === "otp" && blockedNotice?.kind !== "rejected" && <ApplicationOtpStep form={form} />}
              </div>

            </div>
          </div>
        </div>
      </div>

    </>,
    document.body
  );
};

export default ApplicationModal;
