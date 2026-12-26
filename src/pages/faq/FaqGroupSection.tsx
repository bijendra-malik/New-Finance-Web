import { Minus, Plus } from "lucide-react";
import type { FaqGroup } from "../../constants/faqs";
import { faqHeadingId, faqSectionId } from "./useFaqNavigation";

interface FaqGroupSectionProps {
  group: FaqGroup;
  openKey: string | null;
  onToggle: (key: string) => void;
}

/** One FAQ group with its heading and single-open question accordion. */
const FaqGroupSection = ({ group, openKey, onToggle }: FaqGroupSectionProps) => (
  <section
    id={faqSectionId(group.id)}
    aria-labelledby={faqHeadingId(group.id)}
    className="scroll-mt-16"
  >
    <div className="mb-3 flex items-start gap-3">
      <span aria-hidden="true" className="mt-1 h-7 w-1 shrink-0 rounded-full bg-(--brand-teal)" />
      <div className="min-w-0">
        <h3
          id={faqHeadingId(group.id)}
          tabIndex={-1}
          className="text-lg font-extrabold tracking-tight text-slate-900 focus:outline-none"
        >
          {group.title}
        </h3>
        <p className="mt-0.5 text-[13px] leading-5 text-slate-500">{group.blurb}</p>
      </div>
    </div>

    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {group.items.map((item, index) => {
        const key = `${group.id}-${index}`;
        const active = openKey === key;
        return (
          <div key={key} className="border-b border-slate-100 last:border-0">
            <h4>
              <button
                type="button"
                id={`faq-question-${key}`}
                aria-expanded={active}
                aria-controls={`faq-answer-${key}`}
                onClick={() => onToggle(key)}
                className="group flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-slate-50/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-teal) sm:px-5"
              >
                <span className="min-w-0 flex-1 text-[14px] font-semibold leading-snug text-slate-800 transition-colors group-hover:text-(--brand-navy) sm:text-[15px]">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${active
                    ? "bg-(--brand-teal) text-white"
                    : "bg-slate-100 text-slate-400 group-hover:bg-(--brand-teal-14) group-hover:text-(--brand-teal-deep)"
                    }`}
                >
                  {active ? <Minus size={13} /> : <Plus size={13} />}
                </span>
              </button>
            </h4>
            <div
              id={`faq-answer-${key}`}
              role="region"
              aria-labelledby={`faq-question-${key}`}
              aria-hidden={!active}
              inert={!active}
              className="grid transition-all duration-300 ease-out"
              style={{
                gridTemplateRows: active ? "1fr" : "0fr",
                opacity: active ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                <p className="border-t border-(--brand-teal-20) px-4 pb-5 pt-3.5 text-sm leading-7 text-slate-600 sm:px-5">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </section>
);

export default FaqGroupSection;
