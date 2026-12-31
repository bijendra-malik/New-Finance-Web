import { useId, useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import Container from "../../components/common/Container";
import { EMI_CARD_STYLE, T, serif } from "./emiCalculatorData";

const FAQS = [
  { q: "What is EMI?", a: "EMI (Equated Monthly Installment) is a fixed amount paid every month to repay your loan. It includes both the principal repayment and the interest charged." },
  { q: "How is EMI calculated?", a: "EMI = [P × R × (1+R)^N] / [(1+R)^N – 1] where P = Principal, R = Monthly Interest Rate, N = Tenure in months." },
  { q: "Does prepayment reduce my EMI?", a: "Yes. Partial prepayment reduces the outstanding principal, which reduces the interest component. You can either lower your EMI or shorten your tenure." },
  { q: "Is this calculator accurate?", a: "Our tool uses the standard reducing balance method. Actual EMI may vary slightly based on the lender's processing fee or exact disbursement date." },
];

const EmiFaq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div style={{ background: T.paper, borderTop: `1px solid ${T.line}` }}>
      <Container>
        <div className="px-4 py-10 md:px-8 md:py-14">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:items-start lg:gap-10">
            <div className="[@media(min-width:1024px)_and_(min-height:420px)]:sticky [@media(min-width:1024px)_and_(min-height:420px)]:top-[calc(var(--header-h)+1.5rem)]">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em]"
                style={{ background: T.emeraldSoft, color: T.ink }}
              >
                <HelpCircle size={13} strokeWidth={2.4} aria-hidden="true" />
                FAQs
              </span>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight md:text-3xl" style={{ ...serif, color: T.ink }}>
                Frequently Asked Questions
              </h3>
            </div>

            <div
              className="divide-y divide-[#E2E8E7] overflow-hidden rounded-3xl"
              style={EMI_CARD_STYLE}
            >
              {FAQS.map((faq, index) => {
                const open = openIndex === index;
                const answerId = `${baseId}-answer-${index}`;

                return (
                  <div key={faq.q} style={open ? { background: T.cream } : undefined}>
                    <h4>
                      <button
                        type="button"
                        id={`${baseId}-question-${index}`}
                        aria-expanded={open}
                        aria-controls={answerId}
                        onClick={() => setOpenIndex(open ? null : index)}
                        className="flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-black/1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-teal) sm:gap-4 sm:px-5"
                      >
                        <span
                          aria-hidden="true"
                          className="grid size-8 shrink-0 place-items-center rounded-lg text-[11px] font-extrabold tabular-nums"
                          style={{
                            background: open ? T.navy : T.emeraldSoft,
                            color: open ? "#fff" : T.ink,
                          }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="min-w-0 flex-1 text-sm font-semibold leading-snug md:text-[15px]"
                          style={{ color: T.ink }}
                        >
                          {faq.q}
                        </span>
                        <span
                          aria-hidden="true"
                          className="grid size-7 shrink-0 place-items-center rounded-full"
                          style={{
                            background: open ? T.emerald : T.emeraldSoft,
                            color: open ? "#fff" : T.ink,
                          }}
                        >
                          <ChevronDown
                            size={16}
                            strokeWidth={2.4}
                            className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                          />
                        </span>
                      </button>
                    </h4>
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={`${baseId}-question-${index}`}
                      aria-hidden={!open}
                      inert={!open}
                      className="grid overflow-hidden transition-all duration-300 ease-out"
                      style={{
                        gridTemplateRows: open ? "1fr" : "0fr",
                        opacity: open ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-5 sm:px-5 sm:pb-6 sm:pl-17">
                          <p
                            className="border-l-2 pl-4 text-sm leading-relaxed"
                            style={{ borderColor: T.emerald, color: T.inkSoft }}
                          >
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default EmiFaq;
