import FranchiseIcon from "../ui/FranchiseIcon";
import { cx } from "../ui/cx";
import { TILE_GRADIENT } from "./franchiseStyles";
import { FRANCHISEE_STEPS } from "./franchiseFormConfig";

/** Step progress row shown above the application form on small screens. */
const FranchiseFormStepper = ({ step }: { step: number }) => {
  const lastStep = FRANCHISEE_STEPS.length - 1;
  const current = FRANCHISEE_STEPS[step];

  return (
    <div
      className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
      aria-hidden="true"
    >
      <ol className="flex items-center gap-2">
        {FRANCHISEE_STEPS.map((s, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <li
              key={s.id}
              className={cx("flex min-w-0 flex-1 items-center gap-2", i === lastStep && "flex-none")}
            >
              <span
                className={cx(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold transition-colors",
                  done
                    ? "text-white"
                    : active
                      ? "bg-(--brand-teal-14) text-(--brand-navy) ring-2 ring-(--brand-teal)"
                      : "bg-slate-100 text-slate-400",
                )}
                style={done ? TILE_GRADIENT : undefined}
              >
                {done ? <FranchiseIcon name="check" className="h-3.5 w-3.5" strokeWidth={2.8} /> : i + 1}
              </span>
              <span
                className={cx(
                  "hidden truncate text-[11px] font-bold uppercase tracking-wider sm:block",
                  active ? "text-(--brand-navy)" : "text-slate-400",
                )}
              >
                {s.label}
              </span>
              {i < lastStep && (
                <span
                  className="h-1 min-w-3 flex-1 rounded-full transition-colors"
                  style={{ background: done ? "var(--brand-teal)" : "#e2e8f0" }}
                />
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-dashed border-slate-200 pt-3">
        <span className="text-[12px] font-extrabold uppercase tracking-wider text-(--brand-navy)">
          Step {step + 1} of {FRANCHISEE_STEPS.length} · {current.label}
        </span>
        <span className="text-[11.5px] text-slate-500">{current.hint}</span>
      </div>
    </div>
  );
};

export default FranchiseFormStepper;
