import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import {
  CREDIT_BUREAUS,
  type CreditBureauId,
  type CreditBureauOption,
} from "../../constants/creditBureaus";
import SectionEyebrow from "../../components/common/SectionEyebrow";

interface BureauOptionsSectionProps {
  bureaus?: readonly CreditBureauOption[];
  selectedBureauId?: CreditBureauId;
  onCompare: () => void;
  onChoose: (bureauId: CreditBureauId) => void;
}

const BureauOptionsSection = ({
  bureaus = CREDIT_BUREAUS,
  selectedBureauId,
  onCompare,
  onChoose,
}: BureauOptionsSectionProps) => (
  <section className="relative bg-white px-6 py-10 md:px-8 md:py-12">
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <header className="max-w-2xl">
          <SectionEyebrow>RBI-licensed bureaus</SectionEyebrow>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            Pick your credit report.
          </h2>
          <p className="mt-2.5 text-[15px] leading-7 text-slate-600">
            Both reports use a soft enquiry that never impacts your score.
          </p>
        </header>
        <button
          type="button"
          onClick={onCompare}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-(--brand-navy) px-5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--brand-navy-deep) hover:shadow-md active:translate-y-0 active:scale-[0.98] active:bg-(--brand-teal-deep) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/45 focus-visible:ring-offset-2"
        >
          <ShieldCheck className="h-4 w-4 text-(--brand-yellow)" aria-hidden="true" />
          Compare &amp; get report
        </button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {bureaus.map((bureau) => {
          const isSelected = selectedBureauId === bureau.id;
          return (
            <article
              key={bureau.id}
              className={`group flex h-full flex-col rounded-3xl border bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(6,106,156,0.38)] ${
                isSelected
                  ? "border-(--brand-teal) shadow-[0_16px_36px_-26px_rgba(15,127,122,0.55)]"
                  : "border-slate-200 hover:border-(--brand-teal)/50"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] ${
                      bureau.id === "cibil"
                        ? "bg-(--brand-navy) text-white"
                        : "bg-(--brand-teal)/15 text-(--brand-teal-deep)"
                    }`}
                  >
                    {bureau.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900">
                    {bureau.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{bureau.summary}</p>
                </div>
                <div className="shrink-0 rounded-2xl border border-slate-100 bg-(--surface-muted) px-4 py-3 text-right">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                    Price
                  </p>
                  <p className="mt-1 text-2xl font-extrabold leading-none text-(--brand-navy)">
                    {bureau.priceLabel}
                  </p>
                </div>
              </div>

              <ul className="mt-4 grid flex-1 content-start gap-x-5 gap-y-2.5 sm:grid-cols-2">
                {bureau.advantages.map((advantage) => (
                  <li
                    key={advantage}
                    className="flex items-start gap-2.5 text-[13px] leading-5 text-slate-600"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-(--brand-teal)/15 text-(--brand-teal-deep)">
                      <Check className="h-3 w-3" strokeWidth={2.8} aria-hidden="true" />
                    </span>
                    <span>{advantage}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                {isSelected ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-(--brand-teal-deep)">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
                    Your current report
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-slate-500">
                    Soft enquiry · Zero score impact
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onChoose(bureau.id)}
                  className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-[13px] font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/45 focus-visible:ring-offset-2 ${
                    isSelected
                      ? "border border-(--brand-teal) bg-white text-(--brand-navy) hover:bg-(--brand-teal-14)"
                      : "bg-(--brand-navy) text-white shadow-sm hover:bg-(--brand-navy-deep) hover:shadow-md active:bg-(--brand-teal-deep)"
                  }`}
                >
                  {isSelected ? "Refresh report" : `Get ${bureau.shortName}`}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default BureauOptionsSection;
