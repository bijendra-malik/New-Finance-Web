import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import bgImage from "../../assets/listOfDoc.webp";
import ApplicationModal from "../modals/LazyApplicationModal";

import { products, PRODUCT_META, VISIBLE_COUNT } from "./productDetailsData";
import { loanRouteFor } from "../../constants/loanRoutes";
import type { Feature } from "./productDetailsData";

const detailRouteFor = (id: string): string =>
  loanRouteFor(id)?.detail ?? "/products-services";

const docRouteFor = (id: string, heading: string): string =>
  loanRouteFor(id)?.documents ?? `/requireddocument?loan=${encodeURIComponent(heading)}`;

const ProductDetails = () => {
  const [activeId, setActiveId] = useState(products[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);
  const [displayId, setDisplayId] = useState(products[0].id);
  const [scrollTop, setScrollTop] = useState(0);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const ITEM_H = 52;
  const canScrollUp = scrollTop > 0;
  const canScrollDown = scrollTop < (products.length - VISIBLE_COUNT) * ITEM_H;

  // Viewport entry trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSectionVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const next = Math.max(0, Math.min(scrollTop + dir * ITEM_H * 2, (products.length - VISIBLE_COUNT) * ITEM_H));
    setScrollTop(next);
    if (listRef.current) listRef.current.scrollTop = next;
  };

  const handleListScroll = () => {
    if (listRef.current) setScrollTop(listRef.current.scrollTop);
  };

  const handleSelect = (id: string) => {
    if (id === activeId) return;
    setVisible(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDisplayId(id);
      setActiveId(id);
      setVisible(true);
      if (window.matchMedia("(max-width: 1023px)").matches) {
        contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 260);
  };

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const active = products.find((p) => p.id === displayId) ?? products[0];
  const rate = PRODUCT_META[active.id] ?? "";

  return (
    <>
      <style>{`
      @keyframes slideInFromRight {
          from { opacity: 0; transform: translateX(36px); }
          /* transform: none (not translateX(0)) — releases the pinned stacking
             context once the entrance finishes, so hover z-ordering works */
          to { opacity: 1; transform: none; }
        }
        .pd-enter { animation: slideInFromRight 0.3s cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes pdContentUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        /* When the product list sits below the content (mobile), new content rises from below */
        @media (max-width: 1023px) {
          .pd-enter { animation: pdContentUp 0.45s cubic-bezier(0.22,1,0.36,1) both; }
        }
        .pd-btn-list::-webkit-scrollbar { display: none; }
        .pd-btn-list {
          scrollbar-width: none;
          overflow-x: auto;
          overflow-y: hidden;
          -webkit-overflow-scrolling: touch;
          scroll-snap-type: x mandatory;
        }
        @media (min-width: 1024px) {
          .pd-btn-list {
            overflow-x: hidden;
            overflow-y: auto;
            scroll-snap-type: none;
            max-height: 260px;
          }
        }
        @keyframes pdFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .pd-fade-up { animation: pdFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both; }

        /* CTA buttons — paint-only hover (brightness/shadow/arrow nudge).
           The arrow nudges INSIDE the button's own padding, never outside. */
        .pd-cta svg { transition: transform 0.2s ease; }
        .pd-cta:hover svg { transform: translateX(3px); }

        /* Product list buttons — ALL hover effects are painted INSIDE the
           button's own border-box. No translate/scale on the button itself,
           so it can never escape its box, clip, or slide under a sibling. */
        .pd-product-btn {
          position: relative;
          overflow: hidden;
        }
        .pd-product-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            transparent 0%,
            rgba(38,174,144,0.20) 40%,
            rgba(6,106,156,0.25) 70%,
            rgba(38,174,144,0.12) 100%
          );
          transform: translateX(-100%) translateY(100%);
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 0;
          border-radius: 10px;
        }
        .pd-product-btn:hover::before {
          transform: translateX(0%) translateY(0%);
        }
        /* chevron indicator — absolutely positioned INSIDE the box,
           slides in from the inner edge on hover */
        .pd-product-btn::after {
          content: "";
          position: absolute;
          right: 12px;
          top: 50%;
          width: 6px;
          height: 6px;
          border-top: 2px solid currentColor;
          border-right: 2px solid currentColor;
          transform: translateY(-50%) rotate(45deg) translateX(-5px);
          opacity: 0;
          transition: opacity 0.25s ease, transform 0.25s ease;
          z-index: 1;
        }
        .pd-product-btn:hover::after {
          opacity: 0.9;
          transform: translateY(-50%) rotate(45deg) translateX(0);
        }
        .pd-product-btn > * {
          position: relative;
          z-index: 1;
        }
      `}</style>

      <section
        ref={sectionRef}
        className="relative w-full flex items-stretch overflow-hidden"
        style={{ backgroundImage: `url(${bgImage})`, backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" }}
      >
        {/* Dark overlay — brand gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(3,37,60,0.90) 0%, rgba(5,80,120,0.80) 55%, rgba(2,28,46,0.90) 100%)",
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-10 md:px-8 lg:px-10 pt-5 pb-6 md:py-7 flex flex-col gap-4">

          <div className="flex flex-col items-center gap-1.5 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--brand-teal)" }} aria-hidden="true" />
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/85">
                Product-Wise Checklist
              </span>
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)] m-1">
              List of <span style={{ color: "var(--brand-yellow)" }}>Documents</span>
            </h3>
            <p className="max-w-xl text-xs sm:text-sm text-white/70">
              Pick A Product To See Exactly What To Keep Ready Before You Apply.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-5 lg:gap-7 w-full min-w-0">

            {/* LEFT content */}
            <div ref={contentRef} className="flex-1 flex flex-col overflow-hidden min-w-0 p-4 sm:p-5 scroll-mt-24">
              <div
                key={displayId}
                className={visible ? "pd-enter" : ""}
                style={{ opacity: visible ? 1 : 0, transition: visible ? "none" : "opacity 0.22s ease" }}
              >

                {/* Heading */}
                <div className="flex items-start gap-3 flex-wrap mb-1">
                  <h2
                    className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight"
                    style={{ color: "var(--brand-yellow)" }}
                  >
                    {active.heading}
                  </h2>
                </div>

                {/* Accent lines + ROI */}
                <div className="flex items-center gap-3 mb-2 mt-1.5">
                  <div className="flex gap-1.5">
                    <div className="h-0.75 w-14 rounded-full" style={{ background: "var(--brand-teal)" }} />
                    <div className="h-0.75 w-10 rounded-full" style={{ background: "var(--brand-yellow)" }} />
                  </div>
                  {rate && (
                    <span
                      className="whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                      style={{ color: "#ffffff", borderColor: "rgba(255,255,255,0.45)", background: "rgba(255,255,255,0.10)" }}
                    >
                      {rate}
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-[0.95rem] leading-relaxed max-w-2xl mb-5" style={{ color: "rgba(255,255,255,0.80)" }}>
                  {active.subtitle}
                </p>

                {/* Features — 2×2 glass cards on mobile, 4 across on large screens */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5 mb-5">
                  {active.features.map((feat, i) => (
                    <FeatureItem key={feat.title} feat={feat} delay={i * 60} visible={visible} />
                  ))}
                </div>

              </div>
            </div>

            {/* RIGHT: product rail — swipe panel on mobile, scrollable rail on desktop */}
            <div
              ref={railRef}
              className="w-full lg:w-60 lg:self-start flex flex-col gap-1 shrink-0 rounded-2xl border border-white/12 bg-white/[0.07] p-3 lg:p-2.5"
              style={{
                boxShadow:
                  "0 22px 46px -26px rgba(0,0,0,0.85), 0 0 0 1px rgba(94,234,212,0.20), 0 0 30px -6px rgba(94,234,212,0.30)",
              }}
            >

              {/* Mobile panel header */}
              <div className="flex items-center justify-between gap-2 px-0.5 pb-1.5 lg:hidden">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75">
                  Select Product
                </span>
                <span className="text-[10px] font-semibold text-white/45">
                  Swipe to explore →
                </span>
              </div>

              {/* Up chevron */}
              <button
                onClick={() => scrollBy(-1)}
                className="hidden lg:flex items-center justify-center mb-1 rounded-lg transition-all duration-200"
                style={{ opacity: canScrollUp ? 1 : 0, pointerEvents: canScrollUp ? "auto" : "none", cursor: "pointer" }}
                aria-label="Scroll up"
              >
                <svg className="w-4 h-4" style={{ color: "var(--brand-teal)" }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M5 15l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {/* Button list */}
              <div
                ref={listRef}
                onScroll={handleListScroll}
                className="pd-btn-list flex flex-row lg:flex-col gap-2 lg:gap-3"
              >
                {products.map((p, i) => {
                  const isActive = p.id === activeId;
                  const isHovered = hoveredId === p.id && !isActive;
                  return (
                    <button
                      key={p.id}
                      onClick={() => handleSelect(p.id)}
                      onMouseEnter={() => setHoveredId(p.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="pd-product-btn w-auto lg:w-full snap-start text-left pl-3 pr-3 lg:pr-8 py-2 lg:py-2.5 text-xs sm:text-sm select-none whitespace-nowrap shrink-0 flex items-center gap-2 lg:gap-2.5"
                      style={{
                        borderRadius: "10px",
                        cursor: isActive ? "default" : "pointer",
                        // active: teal bg + dark text | hovered: teal tint + lime text | default: subtle
                        background: isActive
                          ? "linear-gradient(135deg, var(--brand-teal), var(--brand-navy))"
                          : isHovered
                            ? "rgba(255,255,255,0.10)"
                            : "rgba(255,255,255,0.06)",
                        color: isActive
                          ? "#ffffff"
                          : isHovered
                            ? "var(--brand-yellow)"
                            : "rgba(255,255,255,0.78)",
                        border: isActive
                          ? "1px solid rgba(255,255,255,0.30)"
                          : "1px solid rgba(255,255,255,0.14)",
                        boxShadow: isActive
                          ? "0 6px 18px -8px rgba(0,0,0,0.65)"
                          : "none",
                        fontWeight: isActive ? 700 : 500,
                        opacity: sectionVisible ? 1 : 0,
                        ...(isActive
                          ? { transition: "none" }
                          : {
                            transitionProperty: "opacity, transform, background, border, box-shadow, color",
                            transitionDuration: "0.4s, 0.25s, 0.25s, 0.25s, 0.25s, 0.25s",
                            transitionDelay: sectionVisible ? `${i * 50}ms` : "0ms",
                          }),
                      }}
                    >
                      {/* Active marker */}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-4 w-0.75 shrink-0 rounded-full"
                          style={{ background: "var(--brand-yellow)" }}
                        />
                      )}
                      <span className="truncate">{p.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Down chevron */}
              <button
                onClick={() => scrollBy(1)}
                className="hidden lg:flex items-center justify-center rounded-lg mt-1 transition-all duration-200"
                style={{ opacity: canScrollDown ? 1 : 0, pointerEvents: canScrollDown ? "auto" : "none", cursor: "pointer" }}
                aria-label="Scroll down"
              >
                <svg className="w-4 h-4" style={{ color: "var(--brand-teal)" }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

            </div>
          </div>

          {/* CTA bar — matches the panels above */}
          <div className="relative z-20 mx-auto flex w-full flex-col gap-2.5 pb-3 sm:w-fit sm:flex-row sm:items-center sm:justify-center sm:gap-3">
            <Link
              to={detailRouteFor(active.id)}
              className="pd-cta inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/40 px-6 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:border-white/70 hover:bg-white/10 active:scale-95 sm:flex-none sm:min-w-44"
            >
              Know More
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <Link
              to={docRouteFor(active.id, active.heading)}
              className="pd-cta inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-2.5 text-sm font-bold shadow-[0_10px_26px_-14px_rgba(242,242,49,0.85)] transition-all duration-200 hover:brightness-105 active:scale-95 sm:flex-none sm:min-w-52"
              style={{ background: "var(--brand-yellow)", color: "#0b2b3c" }}
            >
              Documents Required
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productName={active.heading}
        activeProduct={active}
      />
    </>
  );
};

// ── FeatureItem with hover glow ───────────────────────────────────────────────
const FeatureItem = ({
  feat,
  delay,
  visible,
}: {
  feat: Feature;
  delay: number;
  visible: boolean;
}) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="flex cursor-default flex-col items-start gap-2 sm:gap-3 rounded-xl border p-2.5 sm:p-3.5"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(14px)",
        transition: `opacity 0.45s ease ${delay}ms, transform 0.45s ease ${delay}ms, background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease`,
        background: hovered ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.08)",
        borderColor: hovered ? "rgba(38,174,144,0.70)" : "rgba(255,255,255,0.18)",
        boxShadow: hovered ? "0 12px 28px -14px rgba(0,0,0,0.65)" : "none",
        backdropFilter: "blur(6px)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="mb-0 flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl transition-colors duration-300 sm:mb-3 [&>svg]:h-4 [&>svg]:w-4 sm:[&>svg]:h-5 sm:[&>svg]:w-5 [&>svg]:stroke-[2.25]"
        style={{
          background: hovered ? "rgba(94,234,212,0.28)" : "rgba(94,234,212,0.18)",
          border: "1px solid rgba(94,234,212,0.60)",
          color: "#5eead4",
        }}
      >
        {feat.icon}
      </div>
      <div className="w-full min-w-0 flex-1 sm:flex-none">
        <p
          className="text-[12px] sm:text-[13px] font-bold leading-snug transition-colors duration-200"
          style={{ color: hovered ? "var(--brand-yellow)" : "#fff" }}
        >
          {feat.title}
        </p>
        <p className="mt-0.5 text-[10.5px] sm:text-[11.5px] leading-snug" style={{ color: "rgba(255,255,255,0.62)" }}>
          {feat.desc}
        </p>
      </div>
    </div>
  );
};

export default ProductDetails;
