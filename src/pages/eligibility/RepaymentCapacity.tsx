import { IndianRupee } from "lucide-react";
import type { WcRepaymentCapacity } from "./models";
import { formatINRRounded } from "../../utils/formatters";
import { SERIF } from "./formState";

const RepaymentCapacity = ({ repayment }: { repayment: WcRepaymentCapacity | null }) => (
  <section className="rounded-xl border border-(--border-subtle) bg-white p-4 sm:p-5">
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="flex h-7 w-7 items-center justify-center rounded-lg bg-(--surface-tint) text-(--brand-teal-deep)"
      >
        <IndianRupee className="h-3.5 w-3.5" strokeWidth={2} />
      </span>
      <h3 className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">
        Repayment capacity
      </h3>
    </div>

    {repayment ? (
      <>
        <div className="mt-3 rounded-xl bg-(--surface-tint) px-4 py-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-(--brand-teal-deep)">
            Max loan by income
          </p>
          <p
            className="mt-1 text-[26px] font-bold leading-none tabular-nums text-(--brand-navy) sm:text-[30px]"
            style={SERIF}
          >
            {formatINRRounded(repayment.maxLoan)}
          </p>
        </div>

        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-(--border-subtle) pt-3 sm:grid-cols-4">
          {[
            { label: "Combined income", value: repayment.totalIncome },
            { label: "Existing EMI", value: repayment.existingEmi },
            { label: "Monthly surplus", value: repayment.surplus },
            { label: "Max additional EMI", value: repayment.maxEmi },
          ].map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{item.label}</dt>
              <dd className="mt-0.5 text-[14px] font-bold tabular-nums text-(--brand-navy)">
                {formatINRRounded(item.value)}
              </dd>
            </div>
          ))}
        </dl>
      </>
    ) : (
      <p className="mt-2.5 text-[12.5px] leading-5 text-slate-500">
        Add the applicant's or co-applicant's income and existing EMIs to see how much the business can service.
      </p>
    )}
  </section>
);

export default RepaymentCapacity;
