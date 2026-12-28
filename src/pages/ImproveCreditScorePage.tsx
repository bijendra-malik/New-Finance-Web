import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Check, Clock, ShieldCheck, TrendingUp } from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import CreditReportModal from "../components/creditReport/CreditReportModal";
import { saveCreditReportResult } from "../components/creditReport/creditReportStore";
import type { CreditBureauId } from "../constants/creditBureaus";
import useSEO from "../hooks/useSEO";
import { DEFAULT_ELIGIBILITY_PATH } from "./eligibility/routes";

interface Pointer {
  title: string;
  copy: string;
  action: string;
}

const POINTERS: Pointer[] = [
  {
    title: "Pay every EMI and card bill on time",
    copy:
      "Payment history carries the most weight in every credit score model. A single 30-day late payment can pull the score down and stay on your report for years.",
    action:
      "Set an auto-debit or a reminder for each due date, and pay at least the minimum on every card even in a tight month.",
  },
  {
    title: "Keep credit utilisation below 30%",
    copy:
      "Using most of your available limit looks risky to lenders, even when you pay on time. The share of limit you use matters as much as the repayment itself.",
    action:
      "Pay card balances in full before the statement date, spread spending across cards, or ask for a limit increase without spending more.",
  },
  {
    title: "Clear overdue amounts before applying again",
    copy:
      "Unpaid dues, bounced EMIs and written-off accounts are the fastest way to be declined. Lenders see the outstanding status, not just the amount.",
    action:
      "Pay the overdue amount in full and ask the lender for a no-dues or closure letter once the account is squared off.",
  },
  {
    title: "Avoid settling a loan where you can",
    copy:
      "A loan marked “settled” or “written off” stays on your report as a negative remark, even after you have paid the agreed amount.",
    action:
      "If you cannot pay in full, negotiate a repayment plan and get the lender to report the account as “closed” rather than “settled”.",
  },
  {
    title: "Do not open several new accounts at once",
    copy:
      "Every loan or card application usually triggers a hard enquiry. Many enquiries in a short window signal that you are short of credit.",
    action:
      "Apply only where you actually need credit, and space applications at least three to six months apart.",
  },
  {
    title: "Keep your oldest credit line open",
    copy:
      "The length of your credit history helps your score, so closing an old card can shorten it and raise your utilisation at the same time.",
    action:
      "Keep long-held cards active with a small recurring spend and an auto-pay mandate instead of closing them.",
  },
  {
    title: "Check your credit report for errors",
    copy:
      "Reports often carry duplicate accounts, closed loans still shown as open, or late payments recorded against the wrong person.",
    action:
      "Download your report from each bureau, list the incorrect entries, and raise a dispute with the bureau and the lender with supporting proof.",
  },
  {
    title: "Use a secured card or a small loan to rebuild",
    copy:
      "A thin file with no credit history can score poorly even with a healthy income. A small, well-repaid credit line proves you can handle debt.",
    action:
      "Start with a fixed-deposit-backed card, keep usage low, and repay in full for at least six months.",
  },
  {
    title: "Be consistent for at least six months",
    copy:
      "Scores move on recent behaviour. One clean month rarely changes a band, but a sustained record of on-time payments does.",
    action:
      "Track the score monthly, keep every account current, and reapply only once the report is clean for a few billing cycles.",
  },
];

const ImproveCreditScorePage = () => {
  const navigate = useNavigate();
  const [reportOpen, setReportOpen] = useState(false);

  const handleChooseBureau = (bureauId: CreditBureauId) => {
    saveCreditReportResult(bureauId);
    setReportOpen(false);
    navigate("/know-your-score");
  };

  useSEO({
    title: "How to Improve Your Credit Score",
    description:
      "Practical steps that actually improve your credit score — payment history, credit utilisation, clearing dues, fixing report errors and rebuilding with secured credit.",
    path: "/how-to-improve-credit-score",
  });

  return (
    <>
      <PageBanner
        breadcrumb="Improve Your Credit Score"
        title="How to improve your"
        highlight="credit score"
        tagline="Small, consistent habits — not shortcuts."
      />

      <main className="bg-white">
        <section className="px-6 py-10 md:px-8 md:py-12">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,310px)_minmax(0,1fr)] lg:items-start lg:gap-10">
            <aside className="[@media(min-width:1024px)_and_(min-height:620px)]:sticky [@media(min-width:1024px)_and_(min-height:620px)]:top-[calc(var(--header-h)+0.75rem)]">
              <header>
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-(--brand-navy)">
                  <span className="h-1.5 w-1.5 rounded-full bg-(--brand-teal)" aria-hidden="true" />
                  For a declined application
                </p>
                <h2 className="mt-2 text-[22px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl">
                  What actually moves your score
                </h2>
                <p className="mt-2 text-[13.5px] leading-6 text-slate-600">
                  There is no legitimate way to jump a score overnight. The points below are the
                  factors credit bureaus actually weigh, and each one is something you can start
                  on this month. Most improvements show up within three to six months — corrected
                  report errors can show up sooner.
                </p>
              </header>

              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                <p className="border-b border-slate-100 bg-slate-50/70 px-3.5 py-2 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
                  At a glance
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1">
                  {[
                    {
                      icon: TrendingUp,
                      title: "Payment history",
                      copy: "The largest single factor — keep it spotless.",
                    },
                    {
                      icon: ShieldCheck,
                      title: "Low utilisation",
                      copy: "Stay under 30% of your available limit.",
                    },
                    {
                      icon: Clock,
                      title: "Give it time",
                      copy: "Allow 3–6 clean months before reapplying.",
                    },
                  ].map(({ icon: Icon, title, copy }) => (
                    <li
                      key={title}
                      className="flex items-start gap-2.5 border-t border-slate-100 px-3.5 py-2.5 first:border-t-0 md:border-t-0 md:border-l md:border-slate-100 md:px-4 md:py-3.5 md:first:border-l-0 lg:border-t lg:border-l-0 lg:border-slate-100 lg:px-3.5 lg:py-2.5 lg:first:border-t-0"
                    >
                      <span
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-(--brand-teal-14) text-(--brand-teal-deep) ring-1 ring-(--brand-teal)/20"
                        aria-hidden="true"
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </span>
                      <p className="text-xs leading-5 text-slate-600">
                        <span className="font-bold text-slate-800">{title}:</span> {copy}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="min-w-0">
              <ol className="space-y-3.5">
                {POINTERS.map((pointer, index) => (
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
          </div>

          <div className="mx-auto mt-8 max-w-6xl">
            <div
              className="relative overflow-hidden rounded-3xl px-6 py-7 text-white shadow-[0_24px_56px_-28px_rgba(7,35,56,0.65)] sm:px-9 md:flex md:items-center md:justify-between md:gap-8 md:py-8"
              style={{
                background:
                  "linear-gradient(135deg, #072338 0%, var(--brand-navy) 55%, #0f7f7a 100%)",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-(--brand-teal)/30 blur-3xl"
              />
              <div className="relative max-w-2xl">
                <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-(--brand-yellow)">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-(--brand-yellow)"
                    aria-hidden="true"
                  />
                  Next step
                </p>
                <p className="mt-2.5 text-[15px] leading-7 text-white/85">
                  Once your report shows a clean repayment record, check the band your score
                  falls in, then estimate the amount you may qualify for before filing a fresh
                  application.
                </p>
              </div>
              <div className="relative mt-5 flex flex-col gap-2.5 sm:flex-row md:mt-0 md:shrink-0">
                <button
                  type="button"
                  onClick={() => setReportOpen(true)}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-(--brand-navy) shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-yellow)"
                >
                  Check your score band
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to={DEFAULT_ELIGIBILITY_PATH}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/20 active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  Check loan eligibility
                </Link>
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-center text-slate-500">
              This page is general information, not financial advice. Your score is calculated by
              credit bureaus, and lender decisions depend on their own policy and the rest of your
              profile.
            </p>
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

export default ImproveCreditScorePage;
