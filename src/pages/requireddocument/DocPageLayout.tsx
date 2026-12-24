import { useState } from "react";
import { FileCheck2, FolderOpen, ListChecks } from "lucide-react";
import ApplicationModal from "../../components/modals/ApplicationModal";
import { DetailBanner } from "../../components/common/DetailBanner";
import useSEO from "../../hooks/useSEO";
import defaultBannerBg from "../../assets/bg.webp";
import { LOAN_MENU } from "../../constants/routes";
import type { DocSection } from "./documents/types";
import ChecklistCard from "./components/ChecklistCard";
import ChecklistOverview from "./components/ChecklistOverview";
import HowItWorks from "./components/HowItWorks";
import ProductSwitcher from "./components/ProductSwitcher";
import { PAGE_CONTAINER } from "./pageContainer";

interface Props {
  loanName: string;
  breadcrumb: string;
  bannerBg?: string;
  sections: DocSection[];
  currentSlug: string;
  productOptions: readonly { slug: string; label: string }[];
}

const DocPageLayout = ({
  loanName,
  breadcrumb,
  bannerBg,
  sections,
  currentSlug,
  productOptions,
}: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const bg = bannerBg ?? defaultBannerBg;
  const totalDocs = sections.reduce((total, section) => total + section.docs.length, 0);
  const breadcrumbHref = LOAN_MENU.find(
    (item) => item.documents === `/requireddocument/${currentSlug}`,
  )?.detail;

  useSEO({
    title: `Required Documents for ${loanName}`,
    description: `Complete document checklist for a ${loanName.toLowerCase()} application with Indexia Finance — KYC, address proof, income documents and more.`,
    path: `/requireddocument/${currentSlug}`,
  });

  return (
    <>
      <DetailBanner
        loanName={loanName}
        breadcrumb={breadcrumb}
        breadcrumbHref={breadcrumbHref}
        bannerTitle="Document Checklist"
        bannerTagline="Now, Right Bank will come at your doorstep"
        bannerBg={bg}
        heroTitle={
          <>
            Required Documents For <span className="text-(--brand-yellow)">{loanName}</span>
          </>
        }
        productSwitcher={<ProductSwitcher currentSlug={currentSlug} options={productOptions} />}
        onApply={() => setIsModalOpen(true)}
      />

      {/* CONTENT */}
      <section
        aria-labelledby="doc-checklist-heading"
        className="bg-linear-to-b from-slate-50 via-white to-white py-8 sm:py-10 md:py-14"
      >
        <div className={PAGE_CONTAINER}>
          <div className="mb-6 max-w-3xl sm:mb-8">
            <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-(--brand-navy) sm:text-xs">
              <ListChecks size={16} strokeWidth={2.2} aria-hidden="true" />
              Document Checklist
            </p>
            <h2
              id="doc-checklist-heading"
              className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-(--text-strong) max-[359px]:text-[1.35rem] sm:text-3xl"
            >
              Required Documents For <span className="text-(--brand-teal-deep)">{loanName}</span>
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs">
                <FolderOpen size={14} strokeWidth={2.2} className="text-(--brand-teal-deep)" aria-hidden="true" />
                {sections.length} sections
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs">
                <FileCheck2 size={14} strokeWidth={2.2} className="text-(--brand-teal-deep)" aria-hidden="true" />
                {totalDocs} documents
              </span>
            </div>
          </div>

          <div className="grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
            <div className="min-w-0 space-y-4 sm:space-y-5">
              {sections.map((section, sectionIndex) => (
                <ChecklistCard key={section.id} section={section} index={sectionIndex} />
              ))}
            </div>

            <ChecklistOverview
              sections={sections}
              totalDocs={totalDocs}
              onApply={() => setIsModalOpen(true)}
            />
          </div>
        </div>
      </section>

      <HowItWorks />

      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productName={loanName}
      />
    </>
  );
};

export default DocPageLayout;
