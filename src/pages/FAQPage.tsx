import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Minus, Phone, Plus } from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import useSEO from "../hooks/useSEO";
import { EMAIL_SUPPORT, PHONE_LANDLINE, PHONE_LANDLINE_HREF } from "../constants/companyContact";
import { FAQ_GROUPS } from "../constants/faqs";

const FAQPage = () => {
  useSEO({
    title: "Frequently Asked Questions — Loans, Documents & Repayments",
    description:
      "Answers to common questions about applying for a loan with Indexia Finance: eligibility, documents and KYC, interest rates, processing fees, EMI, credit score and repayments.",
    path: "/faqs",
  });

  const [category, setCategory] = useState("all");
  const [openKey, setOpenKey] = useState<string | null>(`${FAQ_GROUPS[0].id}-0`);
  const [openGroup, setOpenGroup] = useState<string>(FAQ_GROUPS[0].id);

  const groups = category === "all" ? FAQ_GROUPS : FAQ_GROUPS.filter((group) => group.id === category);

  return (
    <>
      <PageBanner
        breadcrumb="FAQs"
        title="Frequently Asked"
        highlight="Questions"
        tagline="Everything about applying, documents and repayments"
      />

      <div className="bg-white">
        <div className="mx-auto max-w-5xl px-6 py-12 md:px-8 md:py-16">
          {/* Editorial intro */}
          <header className="mb-8 border-t border-slate-200 pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-(--brand-navy)">
              Help centre / Loan FAQs
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl font-extrabold leading-[1.05] tracking-tight text-slate-900 md:text-4xl">
              Straight answers, <span className="text-(--brand-teal)">no fine print.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
              The questions our loan specialists hear most, grouped so you can jump to what matters.
              If yours is not here, we are one call away.
            </p>
          </header>

          {/* Category filters */}
          <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {[{ id: "all", title: "All questions" }, ...FAQ_GROUPS].map((group) => {
              const active = category === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCategory(group.id);
                    setOpenKey(group.id === "all" ? `${FAQ_GROUPS[0].id}-0` : `${group.id}-0`);
                    setOpenGroup(group.id === "all" ? FAQ_GROUPS[0].id : group.id);
                  }}
                  className={`inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border px-3 py-2 text-center text-[11.5px] font-bold leading-tight transition-all sm:px-4 sm:py-2.5 sm:text-xs ${active
                    ? "border-(--brand-navy) bg-(--brand-navy) text-white shadow-[0_4px_12px_rgba(6,106,156,0.25)]"
                    : "border-slate-200 bg-white text-slate-600 hover:border-(--brand-teal) hover:text-(--brand-navy)"
                    }`}
                >
                  {group.title}
                </button>
              );
            })}
          </div>

          {/* Question groups */}
          <div className="space-y-10">
            {groups.map((group) => (
              <section key={group.id} aria-labelledby={`faq-group-${group.id}`}>
                <div className="mb-3 flex items-center gap-3">
                  <span aria-hidden="true" className="h-6 w-1 rounded-full bg-(--brand-teal)" />
                  <div>
                    <h3
                      id={`faq-group-${group.id}`}
                      className="text-lg font-bold text-slate-900"
                    >
                      {group.title}
                    </h3>
                    <p className="text-xs text-slate-500">{group.blurb}</p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                  {group.items.map((item, index) => {
                    const key = `${group.id}-${index}`;
                    const active = openKey === key;
                    return (
                      <div key={key} className="border-b border-slate-100 last:border-0">
                        <button
                          type="button"
                          aria-expanded={active}
                          aria-controls={`faq-answer-${key}`}
                          onClick={() => {
                            setOpenKey(active ? null : key);
                            if (!active) setOpenGroup(group.id);
                          }}
                          className="flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left sm:px-5"
                        >
                          <h4 className="flex-1 min-w-0 text-[14px] font-semibold leading-snug text-slate-800 sm:text-[15px]">
                            {item.q}
                          </h4>
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300"
                            style={{ background: active ? "var(--brand-teal)" : "#f1f5f9" }}
                          >
                            {active
                              ? <Minus size={13} color="#fff" />
                              : <Plus size={13} style={{ color: "#94a3b8" }} />}
                          </span>
                        </button>
                        <div
                          id={`faq-answer-${key}`}
                          aria-hidden={!active}
                          inert={!active}
                          className="overflow-hidden transition-all duration-300"
                          style={{
                            maxHeight: active && openGroup === group.id ? "320px" : "0px",
                            opacity: active && openGroup === group.id ? 1 : 0,
                            visibility: active && openGroup === group.id ? "visible" : "hidden",
                          }}
                        >
                          <p className="border-t border-(--brand-teal-20) px-4 pb-4 pt-3 text-sm leading-relaxed text-slate-600 sm:px-5">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          {/* Still stuck */}
          <div
            className="mt-12 overflow-hidden rounded-2xl text-white"
            style={{ background: "linear-gradient(135deg, var(--brand-navy-deep) 0%, var(--brand-navy) 100%)" }}
          >
            <div className="flex flex-col gap-4 px-6 py-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-extrabold">Still have questions?</h3>
                <div className="mt-5 flex flex-row items-start gap-5 text-sm text-white/75">
                  <a
                    href={PHONE_LANDLINE_HREF}
                    className="inline-flex items-center gap-2 font-semibold text-white underline underline-offset-4 transition-colors duration-300 hover:text-(--brand-yellow)"
                  >
                    <Phone size={15} aria-hidden="true" className="shrink-0" />
                    {PHONE_LANDLINE}
                  </a>
                  <a
                    href={`mailto:${EMAIL_SUPPORT}`}
                    className="inline-flex items-center gap-2 break-all font-semibold text-white underline underline-offset-4 transition-colors duration-300 hover:text-(--brand-yellow)"
                  >
                    <Mail size={15} aria-hidden="true" className="shrink-0" />
                    {EMAIL_SUPPORT}
                  </a>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
                style={{ background: "var(--brand-yellow)", color: "var(--brand-navy)" }}
              >
                Contact us →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQPage;
