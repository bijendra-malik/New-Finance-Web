import { useState } from "react";
import { Link } from "react-router-dom";
import ApplicationModal from "../../components/modals/ApplicationModal";
import SectionHeading from "../../components/ui/SectionHeading";
import useSEO from "../../hooks/useSEO";
import { ApplyModalContext } from "../../context/applyModalContext";
import { DETAIL_ACCENT as ACCENT } from "../../constants/theme";
import { buildBreadcrumbSchema, buildFaqSchema, type FaqItem } from "./seoSchema";

const SECTION_PAIRS: readonly (readonly [string, string])[] = [
  ["salaried", "self-employed"],
  ["residential", "commercial"],
];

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
  previewCount = 3,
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
    path: seoPath ?? `/${applySlug}`,
  });

  const visible = expanded ? sections : sections.slice(0, previewCount);
  const canToggleSections = sections.length > previewCount;

  const rows: DetailSection[][] = [];
  for (let index = 0; index < visible.length; index += 1) {
    const first = visible[index];
    const second = visible[index + 1];

    if (first && second && SECTION_PAIRS.some(([a, b]) => first.id === a && second.id === b)) {
      rows.push([first, second]);
      index += 1;
    } else {
      rows.push([first]);
    }
  }

  const renderSection = (section: DetailSection) => (
    <section
      key={section.id}
      className="h-full rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_16px_40px_-32px_rgba(6,43,70,0.4)] md:p-8"
    >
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

      {/* BANNER */}
      <section className="relative w-full min-h-76 md:min-h-88 flex items-center overflow-hidden mt-(--header-h)">
        {/* Background image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center scale-[1.04]"
          style={{ backgroundImage: `url(${bannerBg})` }}
        />
        {/* Brand overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, rgba(5,22,46,0.96) 0%, rgba(16,74,120,0.88) 50%, rgba(22,120,180,0.60) 100%)",
          }}
        />
        {/* Decorative glow, dots and top accent */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute -top-24 -right-16 h-72 w-72 rounded-full blur-3xl"
            style={{ background: "rgba(38,174,144,0.35)" }}
          />
          <div
            className="absolute -bottom-24 -left-12 h-64 w-64 rounded-full blur-3xl"
            style={{ background: "rgba(242,242,49,0.14)" }}
          />
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1.5px)",
              backgroundSize: "22px 22px",
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-1"
            style={{ background: "linear-gradient(90deg, var(--brand-yellow), var(--brand-teal), transparent)" }}
          />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-6 md:px-12 py-9 md:py-12">
          {/* Breadcrumb — always left aligned */}
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-xs sm:text-sm text-white/65 backdrop-blur-sm mb-6"
          >
            <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 10.5 12 3l9 7.5M5.5 9.5V20h13V9.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true" className="text-white/35">/</span>
            <span aria-current="page" className="text-white/90 font-semibold">{breadcrumb}</span>
          </nav>

          {/* Split layout */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7 lg:gap-10">
            {/* LEFT — title, tagline */}
            <div className="flex-1 max-w-2xl text-left">
              <span className="inline-flex max-w-full items-center gap-2 text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-[0.16em] leading-snug text-white/85">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--brand-teal)" }} />
                {bannerTitle}
              </span>

              <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.06] text-white drop-shadow-[0_4px_18px_rgba(2,20,40,0.45)]">
                {heroTitle ?? loanName}
              </h1>

              {heroSubtitle && (
                <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-sky-100/90 sm:text-base md:text-lg">
                  {heroSubtitle}
                </p>
              )}

              {/* Accent bars */}
              <div aria-hidden="true" className="mt-5 flex items-center justify-start gap-1.5 md:mt-4">
                <span className="block h-1 w-10 rounded-full" style={{ background: "var(--brand-yellow)" }} />
                <span className="block h-1 w-8 rounded-full" style={{ background: "#27ae90" }} />
                <span className="block h-1 w-6 rounded-full bg-white/30" />
              </div>

              <p className="mt-5 text-sm sm:text-base md:text-lg font-semibold italic leading-snug md:mt-4" style={{ color: "var(--brand-yellow)" }}>
                {bannerTagline}
              </p>
            </div>

            {/* RIGHT — button panel on large screens, button row below the text on small screens */}
            <div className="detail-hero-actions relative flex w-full flex-nowrap items-stretch justify-start gap-1.5 lg:w-64 lg:shrink-0 lg:flex-col lg:items-stretch lg:gap-3 lg:rounded-2xl lg:border lg:border-white/20 lg:bg-white/9 lg:p-4 lg:shadow-[0_28px_60px_-28px_rgba(2,16,32,0.9)] lg:backdrop-blur-md">
              <span
                aria-hidden="true"
                className="hidden lg:block absolute inset-x-4 top-0 h-0.5 rounded-full"
                style={{ background: "linear-gradient(90deg, var(--brand-yellow), var(--brand-teal))" }}
              />
              <span className="hidden text-center text-[10px] font-bold uppercase tracking-[0.22em] text-white/70 lg:block">
                Get Started
              </span>
              {docsHref && (
                <Link to={docsHref} className="banner-btn banner-btn-docs lg:w-full lg:flex-none lg:justify-center lg:py-3">
                  <span className="banner-btn-icon">
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  Required Documents
                </Link>
              )}
              <div className="apply-now-wrap lg:w-full lg:flex-none">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="banner-btn apply-now-btn lg:w-full lg:justify-center lg:py-3"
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
      </section>

      {/* CONTENT */}
      <ApplyModalContext.Provider value={() => setIsModalOpen(true)}>
        <div className="bg-linear-to-b from-sky-50/70 via-white to-white">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-14">

            <div className="space-y-5 md:space-y-6">
              {rows.map((row) =>
                row.length === 2 ? (
                  <div key={row[0].id} className="grid gap-5 md:gap-6 lg:grid-cols-2">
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
