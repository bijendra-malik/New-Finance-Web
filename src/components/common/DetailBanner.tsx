import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FileText, Home, Zap } from "lucide-react";
import "./DetailBanner.css";

const HERO_CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10";

type DetailBannerProps = {
  loanName: string;
  breadcrumb: string;
  breadcrumbHref?: string;
  bannerTitle: string;
  bannerTagline: string;
  bannerBg: string;
  docsHref?: string;
  heroTitle?: ReactNode;
  heroSubtitle?: string;
  productSwitcher?: ReactNode;
  onApply: () => void;
};

export const DetailBanner = ({
  loanName,
  breadcrumb,
  breadcrumbHref,
  bannerTitle,
  bannerTagline,
  bannerBg,
  docsHref,
  heroTitle,
  heroSubtitle,
  productSwitcher,
  onApply,
}: DetailBannerProps) => (
  <section className="relative mt-(--header-h) flex w-full items-center overflow-hidden bg-(--brand-navy)">
    {/* Background image */}
    <div
      aria-hidden="true"
      className="absolute inset-0 scale-[1.03] bg-cover bg-center"
      style={{ backgroundImage: `url(${bannerBg})` }}
    />

    {/* Brand overlay */}
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(112deg, rgba(5,22,46,0.97) 0%, rgba(11,55,94,0.93) 46%, rgba(16,96,146,0.72) 100%)",
      }}
    />

    {/* Restrained decoration: soft glow and top accent line */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -right-24 -top-24 size-80 rounded-full bg-(--brand-teal)/25 blur-3xl" />
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ background: "linear-gradient(90deg, var(--brand-yellow), var(--brand-teal), transparent)" }}
      />
    </div>

    <div className={`relative z-10 ${HERO_CONTAINER} py-7 sm:py-9 md:py-12`}>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs text-white/70 backdrop-blur-sm sm:mb-6 sm:gap-2 sm:px-3.5 sm:text-sm"
      >
        <Home className="size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        <Link
          to="/"
          className="rounded-full transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Home
        </Link>
        <span aria-hidden="true" className="text-white/35">
          /
        </span>
        {breadcrumbHref ? (() => {
          const separator = [" · ", " / "]
            .map((sep) => breadcrumb.indexOf(sep))
            .filter((index) => index !== -1)
            .sort((a, b) => a - b)[0];
          const linked = separator === undefined ? breadcrumb : breadcrumb.slice(0, separator);
          const rest = separator === undefined ? "" : breadcrumb.slice(separator);
          return (
            <>
              <Link
                to={breadcrumbHref}
                className="rounded-full font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {linked}
              </Link>
              {rest && (
                <span aria-current="page" className="font-semibold text-white/90">
                  {rest}
                </span>
              )}
            </>
          );
        })() : (
          <span aria-current="page" className="font-semibold text-white/90">
            {breadcrumb}
          </span>
        )}
      </nav>

      {/* Split layout */}
      <div className="flex flex-col gap-5 sm:gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        {/* LEFT — title, subtitle, tagline */}
        <div className="min-w-0 flex-1 text-left lg:max-w-2xl">
          <span className="inline-flex max-w-full items-start gap-2 text-[11px] font-bold uppercase leading-snug tracking-[0.16em] text-sky-100/90 sm:text-xs">
            <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-(--brand-teal)" />
            <span>{bannerTitle}</span>
          </span>

          <h1 className="mt-2.5 text-balance text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-white max-[359px]:text-[1.55rem] sm:mt-3 sm:text-4xl md:text-5xl">
            {heroTitle ?? loanName}
          </h1>

          {heroSubtitle && (
            <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-sky-100/90 sm:text-base md:text-lg">
              {heroSubtitle}
            </p>
          )}

          <p className="mt-4 flex max-w-xl items-center gap-2.5 text-sm font-semibold leading-relaxed text-(--brand-yellow) sm:mt-5 sm:text-base">
            <span aria-hidden="true" className="h-1.5 w-6 shrink-0 rounded-full bg-(--brand-yellow)" />
            <span>{bannerTagline}</span>
          </p>
        </div>

        {/* RIGHT — action panel */}
        <div
          className={`w-full rounded-2xl border border-white/15 bg-slate-950/30 shadow-[0_24px_60px_-32px_rgba(2,16,32,0.85)] backdrop-blur-md sm:self-center lg:w-72 lg:shrink-0 lg:self-auto ${productSwitcher ? "p-3.5 sm:max-w-sm sm:p-4" : "p-3 sm:max-w-md lg:p-4"
            }`}
        >
          <div
            className={`mb-2.5 items-center justify-between px-1 sm:mb-3 ${productSwitcher ? "flex" : "hidden lg:flex"
              }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
              Get Started
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-linear-to-r from-(--brand-yellow) to-transparent" />
          </div>

          <div className={`grid gap-2 ${docsHref ? "sm:grid-cols-2 lg:grid-cols-1" : "grid-cols-1"}`}>
            <div className="detail-apply-ring">
              <button
                type="button"
                onClick={onApply}
                className="relative z-10 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 bg-(--brand-yellow) px-4 py-2.5 text-sm font-extrabold text-(--brand-navy) transition-[filter] duration-200 hover:brightness-[1.04] focus-visible:outline-none active:brightness-95"
              >
                <Zap size={16} strokeWidth={2.4} aria-hidden="true" />
                Apply Now
              </button>
            </div>

            {docsHref && (
              <Link
                to={docsHref}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                <FileText size={16} strokeWidth={2.2} aria-hidden="true" />
                Required Documents
              </Link>
            )}
          </div>

          {productSwitcher && <div className="mt-2.5 sm:mt-3">{productSwitcher}</div>}

        </div>
      </div>
    </div>
  </section>
);
