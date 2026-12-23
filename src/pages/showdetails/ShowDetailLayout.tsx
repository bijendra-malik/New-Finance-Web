import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ApplicationModal from "../../components/modals/ApplicationModal";
import SectionHeading from "../../components/ui/SectionHeading";
import useSEO from "../../hooks/useSEO";
import { ApplyModalContext } from "../../context/applyModalContext";
import { DetailBanner } from "./DetailBanner";
import { buildBreadcrumbSchema, buildFaqSchema, type FaqItem } from "./seoSchema";
import {
  COMMON_PREVIEW_COUNT,
  DETAIL_LAYOUT,
  PRODUCT_SECTION_GROUPS,
  PRODUCT_SECTION_PAIRS,
} from "./productPageConfig";
import type { DetailSection } from "./sectionTypes";

interface ShowDetailLayoutProps {
  loanName: string;
  breadcrumb: string;
  bannerTitle: string;
  bannerTagline?: string;
  bannerBg: string;
  docsHref?: string;
  applySlug?: string;
  sections: DetailSection[];
  previewCount?: number;
  seoDescription?: string;
  seoTitle?: string;
  seoPath?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  faqs?: readonly FaqItem[];
  schemaBreadcrumbName?: string;
}

const ShowDetailLayout = ({
  loanName,
  breadcrumb,
  bannerTitle,
  bannerTagline = "Now, Right Bank will come to your doorstep",
  bannerBg,
  docsHref,
  applySlug,
  sections,
  previewCount = COMMON_PREVIEW_COUNT,
  seoDescription,
  seoTitle,
  seoPath,
  heroTitle,
  heroSubtitle,
  faqs,
  schemaBreadcrumbName,
}: ShowDetailLayoutProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useSEO({
    title: seoTitle ?? `${loanName} — Rates, Eligibility & Documents`,
    description:
      seoDescription ??
      `Apply for a ${loanName.toLowerCase()} with Indexia Finance. Check eligibility, interest rates, required documents and apply online in minutes.`,
    path: seoPath ?? `/${applySlug ?? ""}`,
  });

  const visible = expanded ? sections : sections.slice(0, previewCount);
  const canToggleSections = sections.length > previewCount;

  const rowGroups: readonly (readonly string[])[] = [...PRODUCT_SECTION_PAIRS, ...PRODUCT_SECTION_GROUPS];
  const rows: DetailSection[][] = [];
  for (let index = 0; index < visible.length; index += 1) {
    const first = visible[index];
    const group = rowGroups.find(
      (ids) => ids.length > 1 && ids.every((id, offset) => visible[index + offset]?.id === id),
    );

    if (first && group) {
      rows.push(
        group
          .map((_, offset) => visible[index + offset])
          .filter((section): section is DetailSection => Boolean(section)),
      );
      index += group.length - 1;
    } else {
      rows.push([first]);
    }
  }

  const sectionIndex = (id: string) => sections.findIndex((section) => section.id === id);

  const renderSection = (section: DetailSection, index: number) => {
    const isRevealed = expanded && index >= previewCount;
    return (
      <section
        key={section.id}
        id={section.id}
        className={`${DETAIL_LAYOUT.sectionCard}${isRevealed ? " detail-section-reveal" : ""}`}
        style={isRevealed ? { animationDelay: `${Math.min(index - previewCount, 6) * 70}ms` } : undefined}
      >
        <SectionHeading>{section.heading}</SectionHeading>
        <div className="min-w-0">{section.content}</div>
      </section>
    );
  };

  return (
    <>
      {faqs && seoPath ? (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(faqs)) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                buildBreadcrumbSchema(schemaBreadcrumbName ?? breadcrumb, seoPath),
              ),
            }}
          />
        </>
      ) : null}

      <DetailBanner
        loanName={loanName}
        breadcrumb={breadcrumb}
        bannerTitle={bannerTitle}
        bannerTagline={bannerTagline}
        bannerBg={bannerBg}
        docsHref={docsHref}
        heroTitle={heroTitle}
        heroSubtitle={heroSubtitle}
        onApply={() => setIsModalOpen(true)}
      />

      {/* CONTENT */}
      <ApplyModalContext.Provider value={() => setIsModalOpen(true)}>
        <div className="bg-linear-to-b from-slate-50 via-white to-white">
          <div className={DETAIL_LAYOUT.contentContainer}>
            <div id="detail-sections" className={DETAIL_LAYOUT.sectionsWrapper}>
              {rows.map((row) =>
                row.length === 2 ? (
                  <div key={row[0].id} className={DETAIL_LAYOUT.pairRow}>
                    {row.map((section) => renderSection(section, sectionIndex(section.id)))}
                  </div>
                ) : row.length === 3 ? (
                  <div key={row.map((section) => section.id).join("-")} className={DETAIL_LAYOUT.groupRow}>
                    {row.map((section) => renderSection(section, sectionIndex(section.id)))}
                  </div>
                ) : (
                  renderSection(row[0], sectionIndex(row[0].id))
                ),
              )}
            </div>

            {/* Read More / Read Less */}
            {canToggleSections && (
              <div className="mt-8 flex justify-center md:mt-10">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls="detail-sections"
                  onClick={() => setExpanded((value) => !value)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-(--brand-navy) shadow-xs transition-all duration-200 hover:border-(--brand-navy)/35 hover:bg-slate-50 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2"
                >
                  {expanded ? "Read Less" : "Read More"}
                  <ChevronDown
                    size={16}
                    strokeWidth={2.4}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </ApplyModalContext.Provider>

      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productName={loanName}
      />
    </>
  );
};

export default ShowDetailLayout;
