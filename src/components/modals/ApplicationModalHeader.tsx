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
      { label: "Your number", shortLabel: "Number", state: step === "otp" ? "done" : "active" },
      { label: "Verify mobile", shortLabel: "OTP", state: step === "otp" ? "active" : "todo" },
      { label: "Application Form", shortLabel: "Form", state: "todo" },
    ]
    : [
      ...verificationSteps.map((item, index) => ({
        label: item.label,
        shortLabel: item.label,
        state: item.verified ? "done" : index === currentVerificationStep ? "active" : "todo",
      })),
      { label: "Application Form", shortLabel: "Form", state: allVerified ? "active" : "todo" },
    ];

  return (
    <div className="relative shrink-0 overflow-hidden bg-linear-to-br from-(--brand-navy) via-(--brand-dark) to-(--brand-navy-deep) text-white">
      <div className="h-1 w-full bg-(--brand-teal)" aria-hidden="true" />
      <div className="px-3.5 pb-3.5 pt-3 sm:px-6 sm:pb-4 sm:pt-4">
        <div className="flex items-start justify-between gap-2 sm:gap-3">
          <div className="min-w-0 flex-1">
            <div
              role="group"
              aria-label="Choose sign up or sign in"
              className="inline-flex max-w-full flex-nowrap items-center gap-0.5 rounded-full bg-white/10 p-1 ring-1 ring-white/15"
            >
              {([
                { m: "signup" as const, full: "Register New Account", short: "Register" },
                { m: "signin" as const, full: "LogIn", short: "LogIn" },
              ]).map(({ m, full, short }) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => onSwitchMode(m)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:px-3 sm:text-[11px] ${mode === m ? "bg-(--brand-teal) text-white shadow-xs" : "text-white/75 hover:text-white"
                    }`}
                >
                  <span className="min-[420px]:hidden">{short}</span>
                  <span className="hidden min-[420px]:inline">{full}</span>
                </button>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <h2 id="apply-modal-title" className="min-w-0 text-base font-extrabold leading-tight tracking-tight sm:text-xl">
                {title}
              </h2>
              {!isLoginMode && (
                <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-bold tabular-nums text-white/85 md:hidden">
                  {verifiedCount}/{progressSteps.length}
                </span>
              )}
            </div>
            <p id="apply-modal-desc" className="mt-1 max-w-2xl text-[11.5px] leading-relaxed text-white/75 sm:text-sm">
              {mode === "signin"
                ? <>Login with the mobile number registered with us. To create a new account, switch to <span className="font-mono font-bold uppercase">Register New Account</span> above.</>
                : "Add your contact and identity details to start your application."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 cursor-pointer rounded-lg border border-white/25 bg-white/10 p-1.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:p-2"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <ol
            aria-label={isLoginMode ? "Login progress" : "Verification progress"}
            className="flex min-w-0 flex-1 items-start md:items-center md:gap-2"
          >
            {progressSteps.map((s, i, arr) => {
              const isDone = s.state === "done";
              const isActive = s.state === "active";
              return (
                <li
                  key={s.label}
                  aria-current={isActive ? "step" : undefined}
                  className={`relative flex min-w-0 flex-1 flex-col items-center px-0.5 text-center md:flex-row md:gap-2 md:px-0 md:text-left ${i === arr.length - 1 ? "md:flex-none" : ""
                    }`}
                >
                  {i < arr.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 top-2.5 h-px w-full md:hidden ${isDone ? "bg-(--brand-teal)" : "bg-white/20"
                        }`}
                    />
                  )}
                  <span className="relative z-10 inline-flex flex-col items-center gap-1 md:shrink-0 md:flex-row md:gap-1.5">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold transition-colors ${isDone
                          ? "bg-(--brand-teal) text-white"
                          : isActive
                            ? "bg-(--brand-yellow) text-(--brand-navy-deep) ring-2 ring-(--brand-yellow)/30"
                            : "border border-white/25 bg-(--brand-navy-deep)/90 text-white/55 md:bg-white/10"
                        }`}
                    >
                      {isDone ? (
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      ) : (
                        i + 1
                      )}
                    </span>
                    <span
                      className={`text-[8.5px] font-bold uppercase leading-tight tracking-normal min-[380px]:text-[9.5px] sm:text-[10px] sm:tracking-[0.04em] md:whitespace-nowrap md:text-[11px] md:tracking-[0.08em] ${isDone
                          ? "text-white"
                          : isActive
                            ? "text-(--brand-yellow)"
                            : "text-white/50"
                        }`}
                    >
                      <span className="md:hidden">{s.shortLabel}</span>
                      <span className="hidden md:inline">{s.label}</span>
                    </span>
                  </span>
                  {i < arr.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`hidden h-px flex-1 md:block ${isDone ? "bg-(--brand-teal)" : "bg-white/20"
                        }`}
                    />
                  )}
                </li>
              );
            })}
          </ol>
          {!isLoginMode && (
            <span className="hidden shrink-0 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-bold tabular-nums text-white/85 md:inline-flex">
              {verifiedCount}/{progressSteps.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationModalHeader;
