import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Minus, Plus } from "lucide-react";
import SectionShell from "./SectionShell";
import { cx } from "../ui/cx";
import { FRANCHISE_FAQS, FRANCHISE_EMAIL } from "./franchiseData";

/** Section 13 — franchise FAQs. */
const FranchiseFAQ = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SectionShell
      id="faqs"
      split
      eyebrow="FAQs"
      title={
        <>
          Franchise Questions, <span className="text-(--brand-teal)">Answered Directly</span>
        </>
      }
      subtitle="Fees, Payouts, Guarantees and Documentation — the Same Answers Our Team Gives on a Call."
      headerExtra={
        <div className="rounded-2xl border border-(--border-subtle) bg-(--surface-muted) p-5">
          <p className="text-sm leading-relaxed text-slate-600">
            Still have questions? Write to our franchise team at{" "}
            <a
              href={`mailto:${FRANCHISE_EMAIL}`}
              className="font-semibold text-(--brand-navy) hover:underline"
            >
              {FRANCHISE_EMAIL}
            </a>
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-(--brand-navy) px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--brand-navy-deep) hover:shadow-md active:translate-y-0 active:scale-[0.98] active:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
          >
            Talk to Our Team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      }
    >
      <ul className="space-y-3">
        {FRANCHISE_FAQS.map((item, i) => {
          const active = open === i;
          return (
            <li
              key={item.q}
              className={cx(
                "overflow-hidden rounded-2xl bg-white transition-all duration-300",
                active
                  ? "ring-2 ring-(--brand-teal) shadow-[0_12px_28px_-20px_rgba(15,127,122,0.6)]"
                  : "ring-1 ring-slate-200/80 hover:ring-slate-300",
              )}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(active ? null : i)}
                  aria-expanded={active}
                  className="flex w-full cursor-pointer items-center gap-3.5 px-4 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-33)"
                >
                  <span
                    className={cx(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold transition-colors",
                      active ? "bg-(--brand-teal) text-white" : "bg-(--brand-navy-14) text-(--brand-navy)",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1 text-[14.5px] font-semibold leading-snug tracking-tight text-slate-900">
                    {item.q}
                  </span>
                  <span
                    className={cx(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors",
                      active ? "bg-(--brand-teal) text-white" : "bg-slate-100 text-(--brand-navy)",
                    )}
                  >
                    {active ? <Minus size={13} /> : <Plus size={13} />}
                  </span>
                </button>
              </h3>
              <div
                className="grid transition-all duration-300"
                style={{ gridTemplateRows: active ? "1fr" : "0fr" }}
                aria-hidden={!active}
              >
                <div className="overflow-hidden">
                  <p className="border-t border-slate-100 px-4 pb-4 pt-3.5 pl-14.5 text-[13.5px] leading-relaxed text-slate-600">
                    {item.a}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </SectionShell>
  );
};

export default FranchiseFAQ;
