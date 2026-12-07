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
                  <Link to={eligibilityHref} className="sdl-btn sdl-btn-eligibility">
                    <span className="sdl-btn-icon">
                      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3z" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M8.5 12l2.5 2.5 4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    Check Eligibility
                  </Link>
                )}
                {docsHref && (
                  <Link to={docsHref} className="sdl-btn sdl-btn-docs">
                    <span className="sdl-btn-icon">
                      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    Required Documents
                  </Link>
                )}
                <div className="sdl-apply-wrap">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="sdl-btn sdl-btn-apply"
                  >
                    <span className="sdl-btn-icon">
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

      {/* Banner action button styles */}
      <style>{`
        /* Base geometry shared by all three actions */
        .sdl-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 22px;
          border-radius: 12px;
          border: 1.5px solid transparent;
          font-size: 14px;
          font-weight: 700;
          line-height: 1;
          white-space: nowrap;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease,
                      background-color 0.2s ease, border-color 0.2s ease;
        }
        .sdl-btn-icon { display: inline-flex; align-items: center; }
        .sdl-btn:active { transform: scale(0.97); }

        /* 1. Check Eligibility — solid white, navy label, teal icon */
        .sdl-btn-eligibility {
          background: #ffffff;
          color: var(--brand-navy);
          border-color: #ffffff;
          box-shadow: 0 2px 10px rgba(6, 20, 40, 0.28);
        }
        .sdl-btn-eligibility .sdl-btn-icon { color: var(--brand-teal); }
        .sdl-btn-eligibility:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(6, 20, 40, 0.35);
        }

        /* 2. Required Documents — glass outline, white label */
        .sdl-btn-docs {
          background: rgba(255, 255, 255, 0.10);
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(6px);
        }
        .sdl-btn-docs:hover {
          background: rgba(255, 255, 255, 0.22);
          border-color: #ffffff;
          transform: translateY(-2px);
        }

        /* 3. Apply Now — yellow primary with rotating highlight ring */
        .sdl-apply-wrap {
          position: relative;
          display: inline-block;
          padding: 2px;
          border-radius: 14px;
          overflow: hidden;
          isolation: isolate;
        }
        .sdl-apply-wrap::before {
          content: "";
          position: absolute;
          inset: -80%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            transparent 250deg,
            #ffffff 290deg,
            var(--brand-yellow) 320deg,
            #ffffff 345deg,
            transparent 360deg
          );
          animation: sdlBtnSpin 2.6s linear infinite;
        }
        @keyframes sdlBtnSpin { to { transform: rotate(360deg); } }
        .sdl-btn-apply {
          position: relative;
          z-index: 1;
          background: linear-gradient(135deg, #fbfb6b 0%, var(--brand-yellow) 55%, #e6e61b 100%);
          color: #0e1e3c;
          border-color: rgba(255, 255, 255, 0.55);
          font-weight: 800;
          box-shadow: 0 6px 18px rgba(242, 242, 49, 0.35);
        }
        .sdl-btn-apply:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 26px rgba(242, 242, 49, 0.5);
        }
        /* Narrow screens: buttons stack, so give the column one tidy width */
        @media (max-width: 640px) {
          .sdl-btn { justify-content: center; }
          .sdl-btn-eligibility,
          .sdl-btn-docs,
          .sdl-apply-wrap { width: 100%; max-width: 264px; }
          .sdl-btn-apply { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sdl-apply-wrap::before { animation: none; }
          .sdl-btn { transition: none; }
        }
      `}</style>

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
