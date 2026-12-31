import { useState } from "react";
import { ArrowRight, Plus, ShieldCheck } from "lucide-react";
import { SCORE_FAQS } from "./knowYourScoreData";
import SectionEyebrow from "../../components/common/SectionEyebrow";

interface ScoreFaqSectionProps {
  onChooseBureau: () => void;
}

/** FAQ accordion with a helper card to open the bureau popup. */
const ScoreFaqSection = ({ onChooseBureau }: ScoreFaqSectionProps) => {
  const [openFaq, setOpenFaq] = useState<string | null>(SCORE_FAQS[0].question);

  return (
    <section className="bg-white px-4 py-10 sm:px-6 md:px-8 md:py-12">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-10">
        <aside className="static min-w-0 lg:self-start [@media(min-width:1024px)_and_(min-height:500px)]:sticky [@media(min-width:1024px)_and_(min-height:500px)]:top-[calc(var(--header-h)+1.5rem)]">
          <SectionEyebrow>Good to know</SectionEyebrow>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            Questions, Answered.
          </h2>
          <p className="mt-2.5 max-w-2xl text-[15px] leading-7 text-slate-600 lg:max-w-sm">
            A score is one part of your application. If you are unsure what fits your profile,
            our team can help you work through the options.
          </p>
          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-linear-to-br from-white to-(--surface-muted) p-4 shadow-[0_12px_30px_-26px_rgba(6,106,156,0.45)] md:flex md:items-center md:justify-between md:gap-5 lg:block">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--brand-teal-14) text-(--brand-teal-deep) ring-1 ring-(--brand-teal)/20"
              >
                <ShieldCheck className="h-5 w-5" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-slate-800">
                  Ready to check your standing?
                </p>
                <p className="mt-1 text-[13px] leading-5 text-slate-600">
                  Pull a soft-enquiry credit report without impacting your score.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onChooseBureau}
              className="mt-3.5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-(--brand-navy) px-4 text-[13px] font-bold whitespace-nowrap text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--brand-navy-deep) hover:shadow-md active:translate-y-0 active:scale-[0.98] active:bg-(--brand-teal-deep) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/45 focus-visible:ring-offset-2 md:mt-0 md:w-auto md:shrink-0 lg:mt-3.5 lg:w-full"
            >
              Choose a bureau
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </aside>

        <div className="space-y-2.5">
          {SCORE_FAQS.map(({ question, answer }, index) => {
            const isOpen = openFaq === question;
            return (
              <div
                key={question}
                className={`group overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-200 ${
                  isOpen
                    ? "border-(--brand-teal)/50 shadow-[0_14px_32px_-24px_rgba(6,106,156,0.45)]"
                    : "border-slate-200 hover:border-(--brand-teal)/40 hover:shadow-[0_10px_26px_-22px_rgba(6,106,156,0.38)]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`score-faq-panel-${index}`}
                  onClick={() => setOpenFaq(isOpen ? null : question)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left hover:translate-y-0 hover:shadow-none active:translate-y-0 active:scale-100 motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-teal)"
                >
                  <span className="flex min-w-0 items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 font-mono text-[11px] font-bold tracking-wider transition-colors ${
                        isOpen
                          ? "text-(--brand-teal-deep)"
                          : "text-slate-400 group-hover:text-(--brand-teal-deep)"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-[15px] font-bold leading-6 transition-colors ${
                        isOpen
                          ? "text-(--brand-navy)"
                          : "text-slate-800 group-hover:text-(--brand-navy)"
                      }`}
                    >
                      {question}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-(--brand-navy) bg-(--brand-navy) text-white"
                        : "border-slate-200 bg-slate-50 text-slate-500 group-hover:border-(--brand-teal)/40 group-hover:bg-(--brand-teal-14) group-hover:text-(--brand-teal-deep)"
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                </button>
                <div
                  id={`score-faq-panel-${index}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className="grid transition-all duration-300 ease-out motion-reduce:transition-none"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-slate-100 py-3.5 pr-5 pl-5 text-[13.5px] leading-6 text-slate-600 sm:pl-[3.6rem]">
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ScoreFaqSection;
