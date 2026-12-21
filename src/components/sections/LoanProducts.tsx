import { useState, useRef } from "react";
import React from "react";
import { useApplyGate } from "../../hooks/useApplyGate";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

// ── Types ─────────────────────────────────────────────────────────────────────
interface LoanItem {
  id: string;
  label: string;
  ringColors: string[];
}

// ── Data ──────────────────────────────────────────────────────────────────────
import { products } from "./productDetailsData";

const loans: LoanItem[] = (() => {
  const catalogue = products.slice(0, 18);
  const npa = catalogue.find((product) => product.id === "npaLoan");
  const orderedProducts = catalogue.filter((product) => product.id !== "npaLoan");
  const loanAgainstPropertyIndex = orderedProducts.findIndex((product) => product.id === "lap");

  if (npa) orderedProducts.splice(loanAgainstPropertyIndex + 1, 0, npa);

  return orderedProducts.map((product) => ({
    id: product.id,
    label: product.id === "npaLoan" ? "NPA" : product.label,
    ringColors: ["#e74c3c", "#f1c40f", "#2ecc71", "#3498db"],
  }));
})();

import { ColoredRing, GlobeWireframe } from "./LoanGlobes";
import loanGlobe from "../../assets/loanGlobe.webp";

const LoanCard = (props: LoanItem & { onApplyClick?: (productId: string) => void }) => {
  const { id, label, ringColors, onApplyClick } = props;
  const [hovered, setHovered] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onApplyClick?.(id);
  };

  return (
    <button
      type="button"
      aria-label={`Apply for ${label}`}
      className="flex w-full cursor-pointer flex-col items-center border-0 bg-transparent p-0 text-inherit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-teal)"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={handleClick}
    >
      {/* Globe circle */}
      <div
        className="lp-globe"
        style={{
          transform: hovered ? "scale(1.08)" : "scale(1)",
        }}
      >
        {/* Layer 1 — Globe background: wireframe globe in normal state, image on hover */}
        <div
          style={{
            position: "absolute",
            inset: "4.5%",
            borderRadius: "50%",
            overflow: "hidden",
            zIndex: 1,
            background: "radial-gradient(circle at 50% 36%, #f4faff 0%, #e4f1fd 42%, #cfe6f9 76%, #b6d8f2 100%)",
          }}
        >
          <GlobeWireframe />
          <img
            src={loanGlobe}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-300"
            style={{ opacity: hovered ? 1 : 0 }}
          />
        </div>

        {/* Layer 2 — 4-color ring */}
        <div style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none" }}>
          <ColoredRing colors={ringColors} />
        </div>

        {/* Layer 3 — Center text, always on top inside the circle */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            backgroundColor: hovered ? "rgba(0,0,0,0.35)" : "transparent",
            transition: "background-color 0.3s ease",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              width: "78%",
              padding: 0,
              gap: "0.25em",
            }}
          >
            {hovered ? (
              <span
                style={{
                  color: "#ffffff",
                  fontSize: "max(12px, 12cqw)",
                  fontWeight: 800,
                  letterSpacing: 0.2,
                  lineHeight: 1.35,
                  textShadow: "0 1px 6px rgba(0,0,0,0.9)",
                }}
              >
                Apply<br />Now
              </span>
            ) : (
              <>
                <span
                  style={{
                    color: "var(--brand-dark)",
                    fontSize: "max(7px, 9.6cqw)",
                    fontWeight: 800,
                    letterSpacing: 0.2,
                    lineHeight: 1.2,
                    whiteSpace: "normal",
                    overflowWrap: "break-word",
                    textShadow: "0 1px 0 rgba(255,255,255,0.9), 0 -1px 0 rgba(255,255,255,0.9), 1px 0 0 rgba(255,255,255,0.9), -1px 0 0 rgba(255,255,255,0.9)",
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    display: "block",
                    flexShrink: 0,
                    color: "var(--brand-navy-light)",
                    fontFamily: "Georgia, serif",
                    fontSize: "max(7.5px, 10.4cqw)",
                    fontWeight: 700,
                    letterSpacing: 0.5,
                    lineHeight: 1,
                    whiteSpace: "nowrap",
                    background: "#d9e8fb",
                    borderRadius: 9999,
                    padding: "0.2em 0.6em",
                  }}
                >
                  Apply
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </button>
  );
};

// ── LoanProducts ──────────────────────────────────────────────────────────────
const LoanProducts = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [paginationEl, setPaginationEl] = useState<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { requestApply, gate } = useApplyGate();

  const handleApplyClick = (productId: string) => {
    requestApply(productId);
  };

  const updateNavState = (swiper: SwiperType) => {
    setCanScrollLeft(!swiper.isBeginning);
    setCanScrollRight(!swiper.isEnd);
  };

  const goPrev = () => swiperRef.current?.slidePrev();
  const goNext = () => swiperRef.current?.slideNext();

  return (
    <>
      <section className="relative w-full my-0 py-0">
        {/* Pill: background, gradient border and clipping all live on this one element */}
        <div
          className="relative mx-auto overflow-hidden lp-ring"
          style={{ width: "min(100% - 20px, 1200px)", borderRadius: 9999 }}
        >
        <style>{`
          div::-webkit-scrollbar {
            display: none;
          }
          .lp-ring {
            background: linear-gradient(180deg, rgba(236, 246, 253, 0.94) 0%, rgba(223, 240, 251, 0.9) 48%, rgba(163, 224, 246, 0.9) 100%);
            -webkit-backdrop-filter: blur(8px);
            backdrop-filter: blur(8px);
            border: 1.5px solid rgba(235, 252, 255, 0.95);
            box-shadow:
              0 8px 22px -4px rgba(60, 200, 235, 0.65),
              0 0 16px rgba(110, 226, 250, 0.45),
              inset 0 1px 0 rgba(255, 255, 255, 0.9),
              inset 0 -3px 8px rgba(160, 235, 255, 0.55);
          }
          .lp-globe {
            position: relative;
            width: 100%;
            max-width: 110px;
            aspect-ratio: 1 / 1;
            margin-inline: auto;
            flex-shrink: 0;
            border-radius: 50%;
            container-type: inline-size;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            box-shadow: 0 10px 18px -4px rgba(9, 60, 100, 0.45), 0 4px 7px -1px rgba(9, 60, 100, 0.25);
          }
          .loan-products-swiper {
            overflow-x: clip;
            overflow-y: visible;
          }
          .loan-products-controls {
            display: flex;
            align-items: center;
            gap: 0.75rem;
          }
          .loan-products-stage {
            flex: 1 1 0%;
            min-width: 0;
            overflow: visible;
            padding-block: 6px;
          }
          .lp-arrow {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            padding: 0;
            flex-shrink: 0;
            border-radius: 50%;
            border: none;
            color: #0f6e8c;
            background: #ffffff;
            box-shadow: 0 2px 8px rgba(9, 60, 100, 0.18);
            transition: all 200ms ease;
            cursor: pointer;
          }
          .lp-arrow:disabled {
            color: #94a3b8;
            background: rgba(255, 255, 255, 0.55);
            opacity: 0.6;
            cursor: not-allowed;
          }
          .loan-products-pagination { display: none; }
          @media (max-width: 767px) {
            .lp-globe { max-width: 84px; }
            .loan-products-controls { flex-wrap: wrap; }
            .loan-products-stage { flex: 1 0 100%; }
            .lp-arrow { display: none; }
            .loan-products-pagination {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              margin-top: 0.9rem;
            }
            .loan-products-pagination .swiper-pagination-bullet {
              width: 10px;
              height: 10px;
              margin: 0 !important;
              border-radius: 9999px;
              background: #c3d3e3;
              opacity: 1;
              transition: width 0.25s ease, height 0.25s ease, background-color 0.25s ease;
            }
            .loan-products-pagination .swiper-pagination-bullet-active {
              width: 42px;
              height: 10px;
              background: var(--brand-teal);
            }
          }
        `}</style>

        {/* ONE shared Swiper instance for all breakpoints */}
          <div className="loan-products-controls px-3 md:px-4" style={{ zIndex: 1 }}>
          <button
            onClick={goPrev}
            disabled={!canScrollLeft}
            className="lp-arrow lp-arrow-prev"
            aria-label="Scroll left"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="loan-products-stage">
            <Swiper
              key={paginationEl ? "with-pagination" : "no-pagination"}
              modules={[Mousewheel, Pagination]}
              mousewheel={{
                releaseOnEdges: true,
                sensitivity: 1,
              }}
              pagination={paginationEl ? { el: paginationEl, clickable: true } : false}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                updateNavState(swiper);
              }}
              onSlideChange={updateNavState}
              onResize={updateNavState}
              slidesPerView={3}
              spaceBetween={4}
              slidesPerGroup={3}
              breakpoints={{
                768: {
                  slidesPerView: 5,
                  slidesPerGroup: 1,
                },
                1024: {
                  slidesPerView: 8,
                  slidesPerGroup: 1,
                },
              }}
              className="loan-products-swiper"
            >
              {loans.map((loan) => (
                <SwiperSlide key={loan.label} className="py-1">
                  <LoanCard {...loan} onApplyClick={handleApplyClick} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <button
            onClick={goNext}
            disabled={!canScrollRight}
            className="lp-arrow lp-arrow-next"
            aria-label="Scroll right"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          </div>

        </div>

        <div ref={setPaginationEl} className="loan-products-pagination" />
      </section>

      {/* Application Modal */}
      {gate}
    </>
  );
};

export default LoanProducts;
