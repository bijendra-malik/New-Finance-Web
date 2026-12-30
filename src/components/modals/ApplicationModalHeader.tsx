import { Check, X } from "lucide-react";

type Mode = "signup" | "signin";

interface ApplicationModalHeaderProps {
  mode: Mode;
  title: string;
  isLoginMode: boolean;
  step: "details" | "otp";
  panVerified: boolean;
  aadhaarVerified: boolean;
  emailVerified: boolean;
  mobileVerified: boolean;
  onSwitchMode: (mode: Mode) => void;
  onClose: () => void;
}

const ApplicationModalHeader = ({
  mode,
  title,
  isLoginMode,
  step,
  panVerified,
  aadhaarVerified,
  emailVerified,
  mobileVerified,
  onSwitchMode,
  onClose,
}: ApplicationModalHeaderProps) => {
  const verificationSteps = [
    { label: "PAN", verified: panVerified },
    { label: "Aadhaar", verified: aadhaarVerified },
    { label: "Email", verified: emailVerified },
    { label: "Mobile", verified: mobileVerified },
  ];
  const verifiedCount = verificationSteps.filter((item) => item.verified).length;
  const currentVerificationStep = verificationSteps.findIndex((item) => !item.verified);
  const allVerified = verifiedCount === verificationSteps.length;
  const progressSteps = isLoginMode
    ? [
      { label: "Your number", state: step === "otp" ? "done" : "active" },
      { label: "Verify mobile", state: step === "otp" ? "active" : "todo" },
      { label: "Application Form", state: "todo" },
    ]
    : [
      ...verificationSteps.map((item, index) => ({
        label: item.label,
        state: item.verified ? "done" : index === currentVerificationStep ? "active" : "todo",
      })),
      { label: "Application Form", state: allVerified ? "active" : "todo" },
    ];

  return (
    <div className="relative shrink-0 overflow-hidden bg-linear-to-br from-(--brand-navy) via-(--brand-dark) to-(--brand-navy-deep) text-white">
      <div className="h-1 w-full bg-(--brand-teal)" aria-hidden="true" />
      <div className="px-4 pb-3.5 pt-3 sm:px-6 sm:pb-4 sm:pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {/* Sign up / Sign in — the panel's mode switch. */}
            <div role="group" aria-label="Choose sign up or sign in"
              className="inline-flex rounded-full bg-white/10 p-1 ring-1 ring-white/15">
              {([["signup", "Register New Account"], ["signin", "LogIn"]] as const).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => onSwitchMode(m)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${mode === m ? "bg-(--brand-teal) text-white shadow-xs" : "text-white/75 hover:text-white"
                    }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <h2 id="apply-modal-title" className="mt-2 text-lg font-extrabold leading-tight tracking-tight sm:text-xl">
              {title}
            </h2>
            <p id="apply-modal-desc" className="mt-1 max-w-2xl text-xs leading-relaxed text-white/75 sm:text-sm">
              {mode === "signin"
                ? <>Login with the mobile number registered with us. To create a new account, switch to <span className="font-mono font-bold uppercase">Register New Account</span> above.</>
                : "Add your contact and identity details to start your application."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-lg border border-white/25 bg-white/10 p-2 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Step rail */}
        <div className="mt-3 flex items-center gap-3">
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
              {verifiedCount}/{progressSteps.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationModalHeader;
