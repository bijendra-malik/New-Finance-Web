import { Check } from "lucide-react";

const STEPS = ["Verify details", "Loan details", "Your estimate"] as const;

const EligibilityProgress = ({ currentStep }: { currentStep: number }) => {
  const safeStep = Math.min(Math.max(currentStep, 0), STEPS.length - 1);

  return (
    <nav aria-label="Eligibility check progress" className="w-full">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
          Step {safeStep + 1} of {STEPS.length}
        </p>
        <p className="text-xs font-bold text-(--brand-navy)">{STEPS[safeStep]}</p>
      </div>
      <ol className="mt-2.5 grid grid-cols-3 gap-2">
        {STEPS.map((step, index) => {
          const done = index < safeStep;
          const current = index === safeStep;
          return (
            <li key={step} aria-current={current ? "step" : undefined} className="min-w-0">
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-full ${
                  done ? "bg-(--brand-teal)" : current ? "bg-(--brand-navy)" : "bg-slate-200"
                }`}
              />
              <span
                className={`mt-2 flex items-center gap-1 text-[11px] font-semibold leading-4 sm:text-xs ${
                  current
                    ? "text-(--brand-navy)"
                    : done
                      ? "text-(--brand-teal-deep)"
                      : "text-slate-500"
                }`}
              >
                {done && <Check className="h-3 w-3 shrink-0" strokeWidth={3} aria-hidden="true" />}
                <span className="truncate">{step}</span>
                {done && <span className="sr-only">completed</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default EligibilityProgress;
