import PageBanner from "../components/common/PageBanner";
import { LegalGlanceCards } from "../components/common/LegalPageParts";
import useSEO from "../hooks/useSEO";
import { LAST_UPDATED } from "./termsOfUseContent";
import TermsPrivacySections from "./termsOfUseSectionsPrivacy";
import TermsPolicySections from "./termsOfUseSectionsPolicies";

const TermsOfUsePage = () => {
  useSEO({
    title: "Terms of Use",
    description:
      "Indexia Finance terms of use — what information we collect, how we use and share it, browser storage, security, your privacy rights, and our cancellation and refund policies.",
    path: "/terms-of-use",
  });

  return (
    <>
      <PageBanner
        breadcrumb="Terms of Use"
        title="Terms of"
        highlight="Use"
        tagline="Now, Right Bank Will Come at Your Doorstep"
      />

      <div className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12">
          <header className="w-full">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-(--brand-navy)">
                Policy
              </p>
              <span className="rounded-full bg-(--brand-teal-14) px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-(--brand-teal)">
                Last Updated: {LAST_UPDATED}
              </span>
            </div>
            <p className="mt-3 text-sm leading-7 text-gray-600 md:text-[15px]">
              These terms govern your use of the Indexia Finance website and the loan
              application, eligibility and partner services offered through it. They
              also explain what information we collect when you use the site, why we
              collect it, who we share it with and the choices you have. Please read
              them before you create an account or submit an application.
            </p>
          </header>

          {/* At a glance */}
          <LegalGlanceCards
            cards={[
              {
                label: "What We Collect",
                text: "Your identity and contact details, PAN, employment or business and income details, existing borrowings, loan-specific details, the credit score you enter, and your application records.",
                href: "#information-we-collect",
                cta: "See the full list",
              },
              {
                label: "How We Use It",
                text: "To verify you, prepare and assess your application, share it with matching banks and NBFCs, support you, prevent fraud and meet legal obligations.",
                href: "#how-we-use-information",
                cta: "See how we use it",
              },
              {
                label: "Your Controls",
                text: "Access, correct or erase your data, withdraw consent and raise a grievance. You can also clear the data this site stores in your browser.",
                href: "#your-rights",
                cta: "See your rights",
              },
            ]}
          />

          <TermsPrivacySections />
          <TermsPolicySections />

        </div>
      </div>
    </>
  );
};

export default TermsOfUsePage;
