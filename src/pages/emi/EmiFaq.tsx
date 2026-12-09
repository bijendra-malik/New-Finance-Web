import Container from "../../components/common/Container";
import { T, serif } from "./emiCalculatorData";

const FAQS = [
  { q: "What is EMI?", a: "EMI (Equated Monthly Installment) is a fixed amount paid every month to repay your loan. It includes both the principal repayment and the interest charged." },
  { q: "How is EMI calculated?", a: "EMI = [P × R × (1+R)^N] / [(1+R)^N – 1] where P = Principal, R = Monthly Interest Rate, N = Tenure in months." },
  { q: "Does prepayment reduce my EMI?", a: "Yes. Partial prepayment reduces the outstanding principal, which reduces the interest component. You can either lower your EMI or shorten your tenure." },
  { q: "Is this calculator accurate?", a: "Our tool uses the standard reducing balance method. Actual EMI may vary slightly based on the lender's processing fee or exact disbursement date." },
];

const EmiFaq = () => (
  <div style={{ background: T.cream, borderTop: `1px solid ${T.line}` }}>
    <Container>
      <div className="px-4 py-10 md:px-8">
        <div className="mx-auto max-w-3xl">
          <h3 className="mb-6 text-center text-lg font-bold" style={{ ...serif, color: T.ink }}>
            Frequently asked questions
          </h3>
          <div className="space-y-2.5">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl"
                style={{ background: T.paper, border: `1px solid ${T.line}` }}
              >
                <summary
                  className="flex cursor-pointer select-none list-none items-center justify-between gap-3 px-5 py-4 text-sm font-semibold"
                  style={{ color: T.ink }}
                >
                  {faq.q}
                  <svg
                    className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke={T.gold}
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p className="px-5 pb-4 text-sm leading-relaxed" style={{ color: T.inkSoft }}>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </Container>
  </div>
);

export default EmiFaq;
