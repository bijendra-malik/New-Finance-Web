import { useState } from "react";
import ApplicationModal from "../../components/modals/ApplicationModal";
import SectionHeading from "../../components/ui/SectionHeading";
import useSEO from "../../hooks/useSEO";
import { ApplyModalContext } from "../../context/applyModalContext";
import { DETAIL_ACCENT as ACCENT } from "../../constants/theme";
import { DetailBanner } from "./DetailBanner";
import { DetailSubNav } from "./DetailSubNav";
import { buildBreadcrumbSchema, buildFaqSchema, type FaqItem } from "./seoSchema";
import {
  COMMON_PREVIEW_COUNT,
  DETAIL_LAYOUT,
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

  const rows: DetailSection[][] = [];
  for (let index = 0; index < visible.length; index += 1) {
    const first = visible[index];
    const second = visible[index + 1];

    if (first && second && PRODUCT_SECTION_PAIRS.some(([a, b]) => first.id === a && second.id === b)) {
      rows.push([first, second]);
      index += 1;
    } else {
      rows.push([first]);
    }
  }

  const renderSection = (section: DetailSection) => (
    <section key={section.id} id={section.id} className={DETAIL_LAYOUT.sectionCard}>
      <SectionHeading>{section.heading}</SectionHeading>
      <div>{section.content}</div>
    </section>
  );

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

      <DetailSubNav sections={sections} expanded={expanded} onExpand={() => setExpanded(true)} />

      {/* CONTENT */}
      <ApplyModalContext.Provider value={() => setIsModalOpen(true)}>
        <div className="bg-linear-to-b from-sky-50/70 via-white to-white">
          <div className={DETAIL_LAYOUT.contentContainer}>
            <div className={DETAIL_LAYOUT.sectionsWrapper}>
              {rows.map((row) =>
                row.length === 2 ? (
                  <div key={row[0].id} className={DETAIL_LAYOUT.pairRow}>
                    {row.map(renderSection)}
                  </div>
                ) : (
                  renderSection(row[0])
                ),
              )}
            </div>

            {/* Read More / Read Less */}
            {canToggleSections && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setExpanded((value) => !value)}
                  className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-sm font-semibold shadow-sm cursor-pointer transition-all duration-200 hover:bg-white hover:shadow-md"
                  style={{ borderColor: "var(--brand-navy-55)", color: ACCENT, background: "#ffffff" }}
                >
                  {expanded ? "Read Less" : "Read More"}
                  <svg
                    className="w-4 h-4 transition-transform duration-200"
                    style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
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
