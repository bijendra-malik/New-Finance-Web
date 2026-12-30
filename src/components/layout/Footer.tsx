import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import footerBg from "../../assets/bg-footerimg01.webp";
import {
  EMAIL_CONTACT,
  OFFICE_MAP_DIRECTIONS_URL,
  PHONE_LANDLINE,
  PHONE_LANDLINE_HREF,
  PHONE_MOBILE,
  PHONE_MOBILE_HREF,
} from "../../constants/companyContact";
import {
  COMPANY_LINKS,
  LEGAL_LINKS,
  RESOURCE_LINKS,
  TOP_STRIP,
  type FooterNavLink,
} from "./footerData";
import { FooterLink, LegalLink, FOOTER_HEADING } from "./FooterLink";
import FooterContactRow from "./FooterContact";
import FooterGlobe from "./FooterGlobe";
import FooterSubscribe from "./FooterSubscribe";

const CONTAINER = "mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8";

const linkFocusClass = "no-underline underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none";

const renderColumn = (title: string, links: FooterNavLink[]) => (
  <div>
    <p className={FOOTER_HEADING}>
      <span
        aria-hidden="true"
        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
      >
        <span className="h-1 w-1 rounded-full bg-(--brand-teal)" />
      </span>
      {title}
    </p>
    <div className="mt-3 flex flex-col gap-1">
      {links.map((link) => (
        <FooterLink
          key={link.label}
          to={link.href}
          label={link.label}
          external={link.external}
        />
      ))}
    </div>
  </div>
);

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-(--brand-navy-deep)">
      {/* Background colour wash + image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-(--z-base) bg-[linear-gradient(135deg,var(--brand-navy-deep)_0%,var(--brand-navy)_60%,var(--brand-navy-light)_100%)]"
      />
      <img
        src={footerBg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 z-(--z-base) h-full w-full select-none object-cover object-center opacity-[0.07]"
      />

      {/* Top accent line */}
      <div
        aria-hidden="true"
        className="relative z-(--z-raised) h-0.75 w-full bg-[linear-gradient(90deg,var(--brand-navy),var(--brand-teal),var(--brand-yellow))]"
      />

      {/* Top strip */}
      <div className="relative z-(--z-raised) border-b border-white/10">
        <div className={CONTAINER}>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1.5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60 max-sm:justify-center max-sm:gap-x-5 sm:justify-start">
            {TOP_STRIP.map((item, i) => (
              <li
                key={item}
                className={`flex items-center gap-2 ${i === 0 ? "text-white/90" : ""}`}
              >
                {i === 0 && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-(--brand-teal) shadow-[0_0_0_3px_var(--brand-teal-33)]"
                  />
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main */}
      <div className="relative z-(--z-raised)">
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 gap-x-6 gap-y-7 py-7 sm:grid-cols-2 md:gap-x-8 lg:grid-cols-[1fr_auto_1fr] lg:items-start lg:gap-8 lg:py-8">
            {/* Brand + contact */}
            <div className="min-w-0 lg:justify-self-start">
              <Link
                to="/"
                className="group/logo inline-flex items-baseline gap-1.5 rounded-sm no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-yellow)"
              >
                <span className="text-[26px] font-extrabold leading-none tracking-tight text-(--brand-yellow) transition-colors duration-300 ease-out group-hover/logo:text-white group-focus-visible/logo:text-white motion-reduce:transition-none">
                  Indexia
                </span>
                <span className="text-[26px] font-extrabold leading-none tracking-tight text-white transition-colors duration-300 ease-out group-hover/logo:text-(--brand-yellow) group-focus-visible/logo:text-(--brand-yellow) motion-reduce:transition-none">
                  Finance
                </span>
              </Link>

              <p className="mt-3 max-w-md text-sm leading-6 text-white/70">
                We specialize in providing secured &amp; unsecured financial solutions, catering
                to Banks, NBFCs, FDI institutions, and Investors.
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <FooterContactRow icon={Phone} label="Call">
                  <a href={PHONE_LANDLINE_HREF} className={linkFocusClass}>
                    {PHONE_LANDLINE}
                  </a>
                  <span aria-hidden="true" className="px-1 text-white/40">
                    ·
                  </span>
                  <a href={PHONE_MOBILE_HREF} className={linkFocusClass}>
                    {PHONE_MOBILE}
                  </a>
                </FooterContactRow>

                <FooterContactRow icon={Mail} label="Email" href={`mailto:${EMAIL_CONTACT}`}>
                  <span className="underline-offset-4 group-hover:underline group-has-[a:hover]:underline">
                    {EMAIL_CONTACT}
                  </span>
                </FooterContactRow>

                <FooterContactRow
                  icon={MapPin}
                  label="Office"
                  href={OFFICE_MAP_DIRECTIONS_URL}
                  external
                >
                  Naraina Vihar, New Delhi{" "}
                  <span
                    aria-hidden="true"
                    className="inline-block text-[11px] transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--brand-yellow) motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                  >
                    ↗
                  </span>
                </FooterContactRow>
              </div>
            </div>

            <FooterGlobe />

            {/* Company + Resources */}
            <div className="min-w-0 sm:col-span-2 lg:order-3 lg:col-span-1 lg:justify-self-end">
              <div className="grid grid-cols-1 gap-x-6 gap-y-6 min-[360px]:grid-cols-2 sm:gap-x-20 lg:gap-x-10 lg:border-l lg:border-white/10 lg:pl-6 xl:gap-x-16 xl:pl-8">
                {renderColumn("Company", COMPANY_LINKS)}
                {renderColumn("Resources", RESOURCE_LINKS)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Follow + subscribe */}
      <div className="relative z-(--z-raised)">
        <div className={CONTAINER}>
          <FooterSubscribe />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-(--z-raised) mt-6 border-t border-white/10">
        <div className={CONTAINER}>
          <div className="flex flex-col items-center gap-2 py-4 text-center sm:grid sm:grid-cols-2 sm:items-center sm:gap-x-6 sm:gap-y-3 sm:py-5 sm:text-left lg:flex lg:flex-row lg:justify-between lg:gap-6">
            <p className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-(--brand-yellow) sm:justify-self-start lg:justify-self-auto">
              An Indexia Group Company
            </p>
            <p className="text-xs text-white/60 sm:justify-self-end lg:justify-self-auto">
              © 2026 Indexia Finserve Pvt. Ltd. All rights reserved.
            </p>
            <nav
              aria-label="Legal"
              className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-1 sm:col-span-2 sm:border-t sm:border-white/10 sm:pt-3 lg:w-auto lg:border-t-0 lg:pt-0"
            >
              {LEGAL_LINKS.map((link) => (
                <LegalLink key={link.label} to={link.href} label={link.label} />
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
