import { Check } from "lucide-react";
import { SCORE_POINTERS } from "./improveCreditScoreData";

/** Numbered list of practical steps to improve a credit score. */
const ImproveScoreSteps = () => (
  <div className="min-w-0">
    <ol className="space-y-3.5">
      {SCORE_POINTERS.map((pointer, index) => (
        <li
          key={pointer.title}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-[border-color,box-shadow] duration-200 hover:border-(--brand-teal)/35 hover:shadow-[0_12px_30px_-24px_rgba(6,106,156,0.4)] sm:p-6"
        >
          <div className="flex items-start gap-4">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-(--brand-navy) to-(--brand-teal) text-sm font-extrabold text-white shadow-[0_8px_18px_-10px_rgba(6,106,156,0.55)]"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[17px] font-extrabold leading-snug tracking-tight text-slate-900 sm:text-lg">
                {pointer.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{pointer.copy}</p>
              <p className="mt-4 flex items-start gap-2.5 rounded-xl border border-(--brand-teal)/20 bg-(--brand-teal-14) px-3.5 py-3 text-[13px] leading-6 text-slate-700">
                <span
                  className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-white text-(--brand-teal-deep) ring-1 ring-(--brand-teal)/25"
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span>{pointer.action}</span>
              </p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  </div>
);

export default ImproveScoreSteps;
