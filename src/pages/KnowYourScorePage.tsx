import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarClock,
  CreditCard,
  Gauge,
  TrendingUp,
} from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import CreditReportModal from "../components/creditReport/CreditReportModal";
import CreditReportResult from "../components/creditReport/CreditReportResult";
import { readCreditReportResult, saveCreditReportResult } from "../components/creditReport/creditReportStore";
import type { CreditBureauId } from "../constants/creditBureaus";
import useSEO from "../hooks/useSEO";
import { DEFAULT_ELIGIBILITY_PATH } from "./eligibility/routes";

const FACTORS = [
  {
    icon: CalendarClock,
    title: "Payment history",
    copy: "On-time EMI and credit-card payments carry the most weight.",
  },
  {
    icon: Gauge,
    title: "Credit utilisation",
    copy: "Using a smaller share of your available limit signals lower risk.",
  },
  {
    icon: TrendingUp,
    title: "Credit age",
    copy: "A longer record of well-managed credit helps your score.",
  },
  {
    icon: CreditCard,
    title: "New credit",
    copy: "Several recent applications can make lenders more cautious.",
  },
];

const FAQS = [
  {
    question: "Does this page check my credit report?",
    answer:
      "You can choose a credit report from TransUnion (₹99) or CRIF (₹49) on this page and see the result here. The free checker only explains the band for a score you type in. Checking your own score is a soft enquiry and does not affect it.",
  },
  {
    question: "What is considered a good credit score?",
    answer:
      "As a general guide, 750 and above is excellent, 650–749 is good and 550–649 is average. Lender cut-offs vary by loan product and by the rest of your profile.",
  },
  {
    question: "Where can I find my credit score?",
    answer:
      "Your bank or credit-card app often shows it, or you can find it in a credit-bureau report. Use the latest three-digit score you have.",
  },
  {
    question: "Can I apply with a lower score?",
    answer:
      "It may still be possible, though the options can be narrower. A co-applicant, a secured product, or additional documents can sometimes help.",
  },
];

const KnowYourScorePage = () => {
  useSEO({
    title: "Know Your Credit Score — Free Band Check & CIBIL Report",
    description:
      "Enter your credit score for a free band check, or choose TransUnion (₹99) or CRIF (₹49) to see your credit report result and next steps.",
    path: "/know-your-score",
  });

  const [report, setReport] = useState(() => readCreditReportResult());
  const [reportOpen, setReportOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].question);

  const handleChooseBureau = (bureauId: CreditBureauId) => {
    setReport(saveCreditReportResult(bureauId));
    setReportOpen(false);
    requestAnimationFrame(() => {
      const target = document.getElementById("credit-report-result");
      if (!target) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  };

  return (
    <>
      <PageBanner
        breadcrumb="Know Your Score"
        title="Know Your"
        highlight="Credit Score"
        tagline="A clear check. A clear next step."
      />

      {report && (
        <CreditReportResult result={report} onChooseAnother={() => setReportOpen(true)} />
      )}

      <main>
        {/* ── Score factors ──────────────────────────────────────────────── */}
        <section className="bg-slate-50 px-6 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-6xl">
            <header className="max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-(--brand-navy)">
                What moves the needle
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
                What lenders look at.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                A credit score is a snapshot, not a verdict. These are the habits that shape it
                over time.
              </p>
            </header>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FACTORS.map(({ icon: Icon, title, copy }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(6,106,156,0.04)]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--brand-teal)/10 text-(--brand-navy)">
                    <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-slate-800">{title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-5 text-slate-500">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────────────────── */}
        <section className="bg-white px-6 py-12 md:px-8 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <header>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-(--brand-navy)">
                Good to know
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
                Questions, answered.
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                A score is one part of your application. If you are unsure what fits your
                profile, our team can help you work through the options.
              </p>
            </header>

            <div className="space-y-3">
              {FAQS.map(({ question, answer }, index) => {
                const isOpen = openFaq === question;
                return (
                  <div
                    key={question}
                    className={`rounded-2xl border bg-white px-5 py-4 transition ${isOpen
                        ? "border-slate-300 shadow-[0_8px_24px_-18px_rgba(6,106,156,0.45)]"
                        : "border-slate-200 hover:border-slate-300"
                      }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`score-faq-panel-${index}`}
                      onClick={() => setOpenFaq(isOpen ? null : question)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-sm font-bold text-slate-800"
                    >
                      {question}
                      <span
                        aria-hidden="true"
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg leading-none text-slate-500 transition-transform duration-300 ${isOpen ? "rotate-45" : ""
                          }`}
                      >
                        +
                      </span>
                    </button>
                    <div
                      id={`score-faq-panel-${index}`}
                      className="overflow-hidden transition-all duration-300"
                      style={{ maxHeight: isOpen ? "240px" : "0px", opacity: isOpen ? 1 : 0 }}
                    >
                      <p className="mt-3 pr-8 text-[12.5px] leading-6 text-slate-500">{answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Closing CTA ────────────────────────────────────────────────── */}
        <section className="bg-(--surface-tint) px-6 py-12 md:px-8 md:py-16">
          <div
            className="mx-auto flex max-w-6xl flex-col gap-6 overflow-hidden rounded-3xl px-6 py-8 text-white sm:px-10 md:flex-row md:items-center md:justify-between"
            style={{
              background:
                "linear-gradient(135deg, #072338 0%, var(--brand-navy) 55%, #0f7f7a 100%)",
            }}
          >
            <div className="relative">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                Next step
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">
                Turn your score into a plan.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
                Estimate what you may qualify for, compare the options, and apply only when the
                numbers make sense.
              </p>
            </div>
            <Link
              to={DEFAULT_ELIGIBILITY_PATH}
              className="relative inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-(--brand-navy) transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-yellow)"
            >
              Estimate my eligibility
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <CreditReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onChoose={handleChooseBureau}
      />
    </>
  );
};

export default KnowYourScorePage;
