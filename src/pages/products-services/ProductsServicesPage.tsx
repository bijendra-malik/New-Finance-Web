import PageBanner from "../../components/common/PageBanner";
import SectionEyebrow from "../../components/common/SectionEyebrow";
import useSEO from "../../hooks/useSEO";
import LoanRangeSection from "./LoanRangeSection";
import SpotlightSection from "./SpotlightSection";

const ProductsServicesPage = () => {
  useSEO({
    title: "Product & Services",
    description:
      "Investor funding, FDI, NBFC & Bank Funding and 15+ loan products under one roof — Indexia Finance is an entire loan destination with banks coming to your doorstep.",
    path: "/products-services",
  });

  return (
    <>
      <PageBanner
        breadcrumb="Product & Services"
        title="Product &"
        highlight="Services"
        tagline="Now, Right Bank will come at your doorstep"
      />

      <main className="bg-white">
        <div className="mx-auto max-w-6xl space-y-10 px-(--container-pad) py-10 sm:space-y-14 sm:py-14 md:space-y-20 md:py-20">
          {/* Intro */}
          <header className="max-w-3xl border-t border-slate-200 pt-5">
            <SectionEyebrow>An entire loan destination</SectionEyebrow>
            <h2 className="mt-3 wrap-break-word text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
              Every funding need, <span className="text-(--brand-teal-deep)">one destination</span>
            </h2>
            <span aria-hidden="true" className="mt-5 block h-1 w-12 rounded-full bg-(--brand-teal)" />
            <p className="mt-5 wrap-break-word text-sm leading-7 text-slate-600 sm:text-[15px] md:text-base">
              From structured investor capital to FDI, NBFC syndication and direct
              bank funding, Indexia Finance brings every funding route under one
              roof — so you pick the one that actually fits your business.
            </p>
          </header>

          <SpotlightSection />

          <LoanRangeSection />
        </div>
      </main>
    </>
  );
};

export default ProductsServicesPage;
