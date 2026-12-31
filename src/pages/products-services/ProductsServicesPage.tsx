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
        tagline="Now, Right Bank Will Come at Your Doorstep"
      />

      <main className="bg-white">
        <div className="mx-auto max-w-7xl space-y-8 px-(--container-pad) py-8 sm:space-y-12 sm:py-12 md:space-y-16 md:py-16 lg:space-y-20 lg:py-20">
          {/* Intro */}
          <header className="border-t border-slate-200 pt-5">
            <SectionEyebrow>An entire loan destination</SectionEyebrow>
            <h2 className="mt-3 wrap-break-word text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
              Every Funding Need, <span className="text-(--brand-teal-deep)">One Destination</span>
            </h2>
            <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-(--brand-teal) sm:mt-5" />
            <p className="mt-4 wrap-break-word text-sm leading-7 text-slate-600 sm:mt-5 sm:text-[15px] md:text-base">
              From investor capital and NBFC syndication to direct bank funding
              and our full range of retail, corporate, and FDI products, Indexia
              Finance brings every funding route under one roof — so you can
              choose what fits your personal or business needs.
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
