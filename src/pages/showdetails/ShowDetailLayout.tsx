import { useState } from "react";
import { Link } from "react-router-dom";
import ApplicationModal from "../../components/modals/ApplicationModal";
import SectionHeading from "../../components/ui/SectionHeading";
import useSEO from "../../hooks/useSEO";
import { loanKeyFor } from "../../constants/loanSlugs";
import { eligibilityPathForLoanKey } from "../eligibility/routes";
import { DETAIL_ACCENT as ACCENT } from "../../constants/theme";

// ─────────────────────────────────────────────────────────────────────────────
export interface DetailSection {
  id: string;
  heading: string;
  content: React.ReactNode;
}

interface ShowDetailLayoutProps {
  loanName: string;
  breadcrumb: string;
  bannerTitle: string;
  bannerTagline?: string;
  bannerBg: string;
  docsHref?: string;
  applySlug: string;
  sections: DetailSection[];
  previewCount?: number;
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
  previewCount = 3,
}: ShowDetailLayoutProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const eligibilityHref = eligibilityPathForLoanKey(loanKeyFor(loanName));

  useSEO({
    title: `${loanName} — Rates, Eligibility & Documents`,
    description: `Apply for a ${loanName.toLowerCase()} with Indexia Finance. Check eligibility, interest rates, required documents and apply online in minutes.`,
    path: `/showdetails/${applySlug}`,
  });

  const visible = expanded ? sections : sections.slice(0, previewCount);
  const canToggleSections = sections.length > previewCount;

  return (
    <>
      {/* BANNER */}
      <section
        className="relative w-full min-h-80 md:min-h-95 flex items-center overflow-hidden mt-(--header-h)"
        style={{
          backgroundImage: `url(${bannerBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, rgba(14,30,60,0.93) 0%, rgba(27,108,168,0.80) 55%, rgba(30,144,255,0.50) 100%)",
          }}
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 py-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/50 mb-7">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>›</span>
            <span aria-current="page" className="text-white/85 font-medium">{breadcrumb}</span>
          </nav>

          {/* Split layout */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
            {/* LEFT — title + tagline + docs button */}
            <div className="flex-1 max-w-xl">
              {/* Title */}
              <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-tight mb-2">
                {bannerTitle}
              </h1>
              {/* Gradient underline — two-bar accent */}
              <div className="flex items-center gap-1.5 mb-3">
                <div className="h-1 w-10 rounded-full" style={{ background: "#27ae90" }} />
                <div className="h-1 w-6 rounded-full" style={{ background: "var(--brand-yellow)" }} />
                <div className="h-1 w-3 rounded-full" style={{ background: "rgba(255,255,255,0.25)" }} />
              </div>

              <p className="text-base md:text-lg font-semibold italic mb-8" style={{ color: "var(--brand-yellow)" }}>
                {bannerTagline}
              </p>

              {/* Action buttons — three distinct treatments:
                  white (check) / glass outline (reference) / yellow (primary) */}
              <div className="flex flex-wrap items-center gap-3">
                {eligibilityHref && (
                  <Link to={eligibilityHref} className="banner-btn banner-btn-eligibility">
                    <span className="banner-btn-icon">
                      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3z" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M8.5 12l2.5 2.5 4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    Check Eligibility
                  </Link>
                )}
                {docsHref && (
                  <Link to={docsHref} className="banner-btn banner-btn-docs">
                    <span className="banner-btn-icon">
                      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    Required Documents
                  </Link>
                )}
                <div className="apply-now-wrap">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="banner-btn apply-now-btn"
                  >
                    <span className="banner-btn-icon">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13 2L4.5 13.2h5.9L10 22l8.5-11.2h-5.9L13 2z" />
                      </svg>
                    </span>
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CONTENT */}
      <div className="bg-white">
        <div className="w-full max-w-5xl mx-auto px-6 md:px-12 py-8">

          <div className="space-y-4">
            {visible.map((section, idx) => (
              <div key={section.id}>
                {idx > 0 && <hr className="border-gray-100 mb-8" />}
                <SectionHeading>{section.heading}</SectionHeading>
                <div>{section.content}</div>
              </div>
            ))}
          </div>

          {/* Read More / Read Less */}
          {canToggleSections && (
            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setExpanded((value) => !value)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-all duration-200 hover:bg-gray-50"
                style={{ borderColor: "var(--brand-navy-55)", color: ACCENT }}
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

      {/* Modal */}
      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productName={loanName}
      />
    </>
  );
};

export default ShowDetailLayout;
