import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import useSEO from "../../hooks/useSEO";
import { FAQ_GROUPS } from "../../constants/faqs";
import FaqCategoryNav from "./FaqCategoryNav";
import FaqGroupSection from "./FaqGroupSection";
import FaqHelpCta from "./FaqHelpCta";
import FaqSectionSelect from "./FaqSectionSelect";
import { useFaqNavigation } from "./useFaqNavigation";

/** Intro copy shown above the category list on every screen size. */
const FaqIntro = () => (
  <header className="border-t border-slate-200 pt-5">
    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-(--brand-navy)">
      Help Centre / FAQs
    </p>
    <h2 className="mt-2 text-3xl font-extrabold leading-[1.05] tracking-tight text-slate-900 md:text-4xl">
      Straight Answers, <span className="text-(--brand-teal)">No Fine Print.</span>
    </h2>
    <p className="mt-3 text-sm leading-relaxed text-slate-500">
      The questions our customers and partners ask most, grouped so you can jump to
      what matters. If yours is not here, we are one call away.
    </p>
  </header>
);

const FAQPage = () => {
  useSEO({
    title: "Frequently Asked Questions — Loans, Tracking & Franchisee",
    description:
      "Answers to common questions about Indexia Finance loans, eligibility, documents, EMI, credit score, application tracking and the Franchisee programme.",
    path: "/faqs",
  });

  const { activeSection, goToSection } = useFaqNavigation();
  const [openKey, setOpenKey] = useState<string | null>(`${FAQ_GROUPS[0].id}-0`);

  const toggleQuestion = (key: string) => {
    setOpenKey((previous) => (previous === key ? null : key));
  };

  return (
    <>
      <PageBanner
        breadcrumb="FAQs"
        title="Frequently Asked"
        highlight="Questions"
        tagline="Loans, Documents, Tracking and the Franchisee Programme"
      />

      <div className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-8 md:py-16">
          {/* Phones and tablets: intro, then a compact dropdown to jump between sections. */}
          <div className="lg:hidden">
            <FaqIntro />
          </div>
          <FaqSectionSelect active={activeSection} onSelect={goToSection} />

          <div className="mt-6 grid gap-8 lg:mt-0 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
            <aside className="hidden min-w-0 lg:block [@media(min-width:1024px)_and_(min-height:650px)]:sticky [@media(min-width:1024px)_and_(min-height:650px)]:top-[calc(var(--header-h)+1.5rem)]">
              <FaqIntro />
              <nav aria-label="FAQ categories" className="mt-6">
                <FaqCategoryNav active={activeSection} onSelect={goToSection} />
              </nav>
            </aside>

            <div className="min-w-0 space-y-8">
              {FAQ_GROUPS.map((group) => (
                <FaqGroupSection
                  key={group.id}
                  group={group}
                  openKey={openKey}
                  onToggle={toggleQuestion}
                />
              ))}
            </div>
          </div>

          <FaqHelpCta />
        </div>
      </div>
    </>
  );
};

export default FAQPage;
