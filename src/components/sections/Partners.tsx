import { useRef } from "react";
import aphelion from "../../assets/partners/aphelion-finance.jpg";
import axis from "../../assets/partners/axis-bank.jpg";
import bajaj from "../../assets/partners/bajaj-finserv.jpg";
import capitalFirst from "../../assets/partners/capital-first.jpg";
import cholaman from "../../assets/partners/cholaman.jpg";
import citibank from "../../assets/partners/citibank.jpg";
import dcb from "../../assets/partners/dcb.jpg";
import deutsche from "../../assets/partners/deutsche-bank.jpg";
import dhfl from "../../assets/partners/dhfl.jpg";
import edelweiss from "../../assets/partners/edelweiss.jpg";
import federal from "../../assets/partners/federal-bank.jpg";
import fullerton from "../../assets/partners/fullerton-india-bank.jpg";
import hdb from "../../assets/partners/HDB-financial.jpg";
import hdfcBank from "../../assets/partners/hdfc-bank.jpg";
import hdfc from "../../assets/partners/hdfc.jpg";
import hsbc from "../../assets/partners/hsbc-bank.jpg";
import icici from "../../assets/partners/icici-bank.jpg";
import idbi from "../../assets/partners/idbi.jpg";
import indiaInfoline from "../../assets/partners/india-infoline.jpg";
import indiabulls from "../../assets/partners/indiabulls.jpg";
import indostar from "../../assets/partners/indostar.jpg";
import induslnd from "../../assets/partners/indusland-bank.jpg";
import ing from "../../assets/partners/ing-vysya-bank.jpg";
import jana from "../../assets/partners/jana-lakshmi.jpg";
import karvy from "../../assets/partners/karvy-finance.jpg";
import kotak from "../../assets/partners/kotak-mahindra-bank.jpg";
import lendingkart from "../../assets/partners/lendingkart.jpg";
import lt from "../../assets/partners/lt-finance.jpg";
import magma from "../../assets/partners/magma-fincorp.jpg";
import neogrow from "../../assets/partners/neogrow.jpg";
import pnb from "../../assets/partners/pnb-housing.jpg";
import ratnakar from "../../assets/partners/ratnakar-bank.jpg";
import reliance from "../../assets/partners/reliance.jpg";
import religare from "../../assets/partners/religare.jpg";
import shriram from "../../assets/partners/shriram-finance.jpg";
import standard from "../../assets/partners/standard-chartered-bank.jpg";
import sbi from "../../assets/partners/state-bank.jpg";
import tata from "../../assets/partners/tata-capital.jpg";

// All logos in one array
const ALL_LOGOS: { src: string; name: string }[] = [
  { src: aphelion, name: "Aphelion Finance" },
  { src: axis, name: "Axis Bank" },
  { src: bajaj, name: "Bajaj Finserv" },
  { src: capitalFirst, name: "Capital First" },
  { src: cholaman, name: "Cholamandalam" },
  { src: citibank, name: "Citibank" },
  { src: dcb, name: "DCB Bank" },
  { src: deutsche, name: "Deutsche Bank" },
  { src: dhfl, name: "DHFL" },
  { src: edelweiss, name: "Edelweiss" },
  { src: federal, name: "Federal Bank" },
  { src: fullerton, name: "Fullerton India" },
  { src: hdb, name: "HDB Financial" },
  { src: hdfcBank, name: "HDFC Bank" },
  { src: hdfc, name: "HDFC" },
  { src: hsbc, name: "HSBC Bank" },
  { src: icici, name: "ICICI Bank" },
  { src: idbi, name: "IDBI Bank" },
  { src: indiaInfoline, name: "India Infoline" },
  { src: indiabulls, name: "Indiabulls" },
  { src: indostar, name: "Indostar" },
  { src: induslnd, name: "IndusInd Bank" },
  { src: ing, name: "ING Vysya" },
  { src: jana, name: "Jana Lakshmi" },
  { src: karvy, name: "Karvy Finance" },
  { src: kotak, name: "Kotak Mahindra" },
  { src: lendingkart, name: "Lendingkart" },
  { src: lt, name: "L&T Finance" },
  { src: magma, name: "Magma Fincorp" },
  { src: neogrow, name: "Neogrow" },
  { src: pnb, name: "PNB Housing" },
  { src: ratnakar, name: "Ratnakar Bank" },
  { src: reliance, name: "Reliance" },
  { src: religare, name: "Religare" },
  { src: shriram, name: "Shriram Finance" },
  { src: standard, name: "Standard Chartered" },
  { src: sbi, name: "State Bank" },
  { src: tata, name: "Tata Capital" },
];

// Split into two rows
const ROW1 = ALL_LOGOS.slice(0, 19);
const ROW2 = ALL_LOGOS.slice(19);

const LogoCard = ({ logo }: { logo: { src: string; name: string } }) => (
  <div
    title={logo.name}
    className="relative mr-4.25 flex h-21 w-37.5 shrink-0 items-center justify-center rounded-[19px] border border-(--brand-teal)/12 bg-white p-1.25 shadow-[0_5px_18px_color-mix(in_srgb,var(--brand-navy)_7%,transparent)] transition-all duration-300 hover:z-10 hover:scale-105 hover:grayscale-0 hover:border-(--brand-teal)/60 hover:shadow-[0_12px_28px_color-mix(in_srgb,var(--brand-navy)_15%,transparent)] max-[768px]:mr-3 max-[768px]:h-19.5 max-[768px]:w-40 max-[768px]:rounded-[14px] max-[768px]:p-3.5 max-[480px]:h-18.5 max-[480px]:w-37.5"
  >
    <img
      src={logo.src}
      alt={logo.name}
      decoding="async"
      draggable={false}
      className="block h-full w-full object-contain"
    />
  </div>
);

const Partners = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="section-shell relative w-full overflow-hidden bg-(--section-bg)"
      style={{ paddingBlock: "clamp(1.25rem, 2vw, 2rem)" }}
    >

      {/* Heading */}
      <div className="relative z-10 mx-auto mb-5 max-w-4xl px-4 text-center">
        <div className="mb-2.5 flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-10 bg-linear-to-r from-transparent to-(--brand-teal) sm:w-20" />
          <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-(--brand-teal) sm:text-[11px]">
            Our Lending Network
          </p>
          <span aria-hidden="true" className="h-px w-10 bg-linear-to-l from-transparent to-(--brand-teal) sm:w-20" />
        </div>

        <h2 className="text-[30px] font-black leading-[1.05] tracking-[-0.035em] text-(--brand-navy) sm:text-[42px] lg:text-5xl">
          Our Business{" "}
          <span className="relative inline-block">
            <span
              aria-hidden="true"
              className="absolute inset-x-[-0.04em] bottom-[0.06em] h-[0.18em] rounded-full bg-(--brand-yellow)/80"
            />
            <span className="relative bg-linear-to-r from-(--brand-teal) to-(--brand-teal-deep) bg-clip-text text-transparent">
              Partners
            </span>
          </span>
        </h2>

        <p className="mt-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-(--brand-navy)/75 sm:text-[14px]">
          Trusted by India&apos;s Leading Institutions
        </p>

        <p className="mx-auto mt-1.5 max-w-xl text-[11.5px] leading-relaxed text-slate-500 sm:text-[13px]">
          <span className="font-extrabold text-(--brand-teal)">43+</span> Top Banks &amp; NBFCs
          Bringing You <span className="font-extrabold text-(--brand-teal)">The Best Loan Offers</span> At The Lowest Rates
        </p>
      </div>

      <div className="group">
        {/* Row 1 — scrolls LEFT */}
        <div
          className="relative z-10 -my-3 mb-1 overflow-x-clip py-3"
          style={{
            maskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
          }}
        >
          <div className="partners-row-left flex w-max">
            {[...ROW1, ...ROW1].map((logo, i) => <LogoCard key={`r1-${i}`} logo={logo} />)}
          </div>
        </div>

        {/* Row 2 — scrolls RIGHT */}
        <div
          className="relative z-10 -my-3 overflow-x-clip py-3"
          style={{
            maskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
          }}
        >
          <div className="partners-row-right -ml-24.5 flex w-max max-[768px]:-ml-22">
            {[...ROW2, ...ROW2].map((logo, i) => <LogoCard key={`r2-${i}`} logo={logo} />)}
          </div>
        </div>
      </div>

      <style>{`
        .partners-row-left {
          animation: scrollLeft 40s linear infinite;
        }
        .partners-row-right {
          animation: scrollRight 35s linear infinite;
        }
        .group:hover .partners-row-left,
        .group:hover .partners-row-right {
          animation-play-state: paused;
        }
        @keyframes scrollLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};

export default Partners;
