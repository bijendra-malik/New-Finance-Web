import {
  useRef,
  useEffect,
  useState,
  type CSSProperties,
  type SyntheticEvent,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";
import footerBg from "../../assets/bg-footerimg01.webp";
import globeVideo from "../../assets/logo-footer.webm";
import { Mail, MapPin, Phone, ChevronRight, type LucideIcon } from "lucide-react";
import { socialLinks } from "../../constants/socialLinks";
import {
  EMAIL_CONTACT,
  OFFICE_MAP_DIRECTIONS_URL,
  PHONE_LANDLINE,
  PHONE_LANDLINE_HREF,
  PHONE_MOBILE,
  PHONE_MOBILE_HREF,
} from "../../constants/contact";
import { useHeavyMediaAllowed } from "../../hooks/useHeavyMediaAllowed";

const COMPANY_LINKS = [
  { l: "About Us", h: "https://www.indexiagroup.com/finance", external: true },
  { l: "Indexia Group", h: "https://www.indexiagroup.com/", external: true },
  { l: "Careers", h: "/careers", external: false },
];

const RESOURCE_LINKS = [
  { l: "Global Research", h: "/global-research", external: false },
  { l: "News & Knowledge", h: "https://www.indexiagroup.com/news", external: true },
  { l: "Advertise With Us", h: "/advertise-with-us", external: false },
];

const TOP_STRIP = ["Lender-led decisions", "Est. 2012", "18 loan products", "New Delhi · India"];

const LEGAL_LINKS = [
  { l: "Privacy Policy", h: "/privacy-policy" },
  { l: "Terms of Use", h: "/terms-of-use" },
  { l: "Terms & Conditions", h: "/terms-conditions" },
];

const CONTAINER = "mx-auto w-full max-w-[80rem] px-5 sm:px-6";

const LINK_BASE =
  "group relative flex w-fit items-center py-1.5 text-[14px] text-white/80 no-underline transition-all duration-300 ease-out hover:translate-x-1 hover:text-white focus-visible:translate-x-1 focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-yellow) motion-reduce:transition-none motion-reduce:hover:translate-x-0";

type FooterLinkProps = {
  to: string;
  label: string;
  external?: boolean;
};

function FooterLink({ to, label, external }: FooterLinkProps) {
  const inner = (
    <>
      {/* Arrow: collapsed at rest, slides in and takes space on hover */}
      <ChevronRight
        aria-hidden="true"
        className="h-4 w-0 -translate-x-2 text-(--brand-yellow) opacity-0
                   transition-all duration-300 ease-out
                   group-hover:mr-1 group-hover:w-4 group-hover:translate-x-0 group-hover:opacity-100
                   group-focus-visible:mr-1 group-focus-visible:w-4 group-focus-visible:translate-x-0 group-focus-visible:opacity-100
                   motion-reduce:transition-none"
      />

      <span className="relative">
        {label}
        {/* Underline draws from the left */}
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-(--brand-yellow)
                     transition-transform duration-300 ease-out
                     group-hover:scale-x-100 group-focus-visible:scale-x-100
                     motion-reduce:transition-none"
        />
      </span>
    </>
  );

  return external ? (
    <a href={to} target="_blank" rel="noreferrer" className={LINK_BASE}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={LINK_BASE}>
      {inner}
    </Link>
  );
}

function LegalLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="group relative text-[12.5px] text-white/70 no-underline transition-colors duration-300 hover:text-(--brand-yellow) focus-visible:text-(--brand-yellow) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-yellow) motion-reduce:transition-none"
    >
      {label}
      <span
        aria-hidden="true"
        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-(--brand-yellow)
                   transition-transform duration-300 ease-out
                   group-hover:scale-x-100 group-focus-visible:scale-x-100
                   motion-reduce:transition-none"
      />
    </Link>
  );
}

type ContactRowProps = {
  icon: LucideIcon;
  label: string;
  href?: string;
  external?: boolean;
  children: ReactNode;
};

function ContactRow({ icon: Icon, label, href, external, children }: ContactRowProps) {
  const content = (
    <>
      {/* Teal background: icon-sized at rest, stretches over the text on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-8 rounded-full bg-(--brand-teal) ring-1 ring-white/15
                   transition-all duration-300 ease-out
                   group-hover:w-full group-hover:shadow-lg group-hover:shadow-black/25
                   group-has-focus-visible:w-full motion-reduce:transition-none"
      />
      <span
        className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center text-white
                   transition-transform duration-300 ease-out
                   group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none"
      >
        <Icon aria-hidden="true" className="h-4 w-4" />
        <span className="sr-only">{label}</span>
      </span>
      <span className="relative z-10 pr-4 text-[13px] text-white/88 transition-colors duration-300 group-hover:text-white group-has-focus-visible:text-white">
        {children}
      </span>
    </>
  );

  const base = "group relative flex w-fit items-center gap-3 rounded-full no-underline";

  return href ? (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`${base} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-yellow)`}
    >
      {content}
    </a>
  ) : (
    <div className={base}>{content}</div>
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const Footer = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaAllowed = useHeavyMediaAllowed();
  const [reachedFooter, setReachedFooter] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");

  const handleSubscribe = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = newsletterEmail.trim();
    if (!value) {
      setNewsletterError("Enter your email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setNewsletterError("Enter a valid email address.");
      return;
    }
    setNewsletterError("");
    setNewsletterEmail("");
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reachedFooter) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReachedFooter(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    observer.observe(v);
    return () => observer.disconnect();
  }, [reachedFooter]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !reachedFooter) return;
    v.defaultMuted = true;
    v.muted = true;
    const play = () => { v.play().catch(() => { }); };
    play();
    v.addEventListener("pause", play);
    return () => v.removeEventListener("pause", play);
  }, [reachedFooter]);

  const renderColumn = (title: string, links: typeof COMPANY_LINKS) => (
    <div className="group/col">
      <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-(--brand-yellow)">
        {title}
        {/* Accent bar grows when the column is hovered */}
        <span
          aria-hidden="true"
          className="mt-2 block h-0.5 w-6 rounded-full bg-(--brand-teal)
                     transition-all duration-500 ease-out
                     group-hover/col:w-12 group-hover/col:bg-(--brand-yellow)
                     motion-reduce:transition-none"
        />
      </p>

      <div className="mt-3.5 flex flex-col">
        {links.map((link) => (
          <FooterLink key={link.l} to={link.h} label={link.l} external={link.external} />
        ))}
      </div>
    </div>
  );

  return (
    <footer className="relative overflow-hidden bg-(--brand-navy-deep)">
      {/* Background colour wash + image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-[linear-gradient(135deg,var(--brand-navy-deep)_0%,var(--brand-navy)_60%,var(--brand-navy-light)_100%)]"
      />
      <img
        src={footerBg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover object-center opacity-[0.07]"
      />

      {/* Top accent line */}
      <div className="relative z-1 h-0.75 w-full bg-[linear-gradient(90deg,var(--brand-navy),var(--brand-teal),var(--brand-yellow))]" />

      {/* Top strip */}
      <div className="relative z-1">
        <div className={CONTAINER}>
          <div className="border-b border-white/8">
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-2 pb-3.5 pt-5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/70 max-sm:gap-x-5 max-sm:gap-y-2 max-sm:pb-3 max-sm:pt-4.5">
              {TOP_STRIP.map((item, i) => (
                <li
                  key={item}
                  className={`flex items-center gap-2.25 ${i === 0 ? "text-white/85" : ""}`}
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
      </div>

      {/* Main */}
      <div className="relative z-1">
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 gap-6 py-5.5 md:grid-cols-2 md:gap-x-8 md:gap-y-7 md:py-5.5 lg:grid-cols-[1.6fr_1fr_0.72fr_0.95fr] lg:gap-8 lg:pb-6.5 lg:pt-7.5">
            {/* Brand + contact */}
            <div className="md:col-span-2 lg:col-span-1">
              <Link
                to="/"
                className="group/logo inline-flex items-baseline gap-1.5 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-yellow)"
              >
                {/* Colours swap on hover */}
                <span className="text-[27px] font-extrabold text-(--brand-yellow) transition-colors duration-300 group-hover/logo:text-white motion-reduce:transition-none">
                  Indexia
                </span>
                <span className="text-[27px] font-extrabold text-white transition-colors duration-300 group-hover/logo:text-(--brand-yellow) motion-reduce:transition-none">
                  Finance
                </span>
              </Link>

              <p className="mt-4 max-w-110 text-[15px] leading-[1.7] text-white/74 max-sm:text-sm">
                We specialize in providing secured &amp; unsecured financial solutions, catering to Banks, NBFCs, FDI institutions, and Investors.
              </p>

              <div className="mt-5.5 flex flex-col gap-3">
                {/* Two links inside, so the row itself is not an <a> (nested anchors are invalid) */}
                <ContactRow icon={Phone} label="Call">
                  <a href={PHONE_LANDLINE_HREF} className="no-underline hover:underline">
                    {PHONE_LANDLINE}
                  </a>
                  <span className="text-white/50 transition-colors duration-300 group-hover:text-white/80"> · </span>
                  <a href={PHONE_MOBILE_HREF} className="no-underline hover:underline">
                    {PHONE_MOBILE}
                  </a>
                </ContactRow>

                <ContactRow icon={Mail} label="Email" href={`mailto:${EMAIL_CONTACT}`}>
                  {EMAIL_CONTACT}
                </ContactRow>

                <ContactRow icon={MapPin} label="Office" href={OFFICE_MAP_DIRECTIONS_URL} external>
                  Naraina Vihar, New Delhi{" "}
                  <span
                    aria-hidden="true"
                    className="inline-block text-[11px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </ContactRow>
              </div>
            </div>

            {/* Globe */}
            <div className="md:col-span-2 lg:col-span-1">
              <div className="relative mx-auto aspect-square w-full max-w-42.5 md:max-w-50 lg:max-w-58">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3.5 rounded-full bg-[radial-gradient(circle,var(--brand-teal-40)_0%,transparent_70%)]"
                />
                <video
                  ref={videoRef}
                  className="h-full w-full rounded-full object-cover"
                  style={{
                    maskImage:
                      "radial-gradient(circle, #000 58%, rgba(0,0,0,0.35) 72%, transparent 88%)",
                    WebkitMaskImage:
                      "radial-gradient(circle, #000 58%, rgba(0,0,0,0.35) 72%, transparent 88%)",
                  }}
                  src={reachedFooter && mediaAllowed ? globeVideo : undefined}
                  preload="none"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Company */}
            {renderColumn("Company", COMPANY_LINKS)}

            {/* Resources */}
            {renderColumn("Resources", RESOURCE_LINKS)}
          </div>
        </div>
      </div>

      {/* Follow + subscribe */}
      <div className="relative z-1">
        <div className={CONTAINER}>
          <div className="flex flex-col items-start gap-4 border-t border-white/9 py-5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-8">
            <div className="flex items-center gap-4.5">
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white">Follow</p>
              <div className="flex gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${social.name} — ${social.handle}`}
                      title={`${social.name} — ${social.handle}`}
                      className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-(--soc) text-[13px] text-white ring-1 ring-white/20 shadow-[0_6px_16px_rgba(2,16,26,0.25)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white hover:text-(--soc) hover:ring-white/60 hover:shadow-[0_8px_18px_rgba(2,16,26,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-yellow) motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      style={{ "--soc": social.brand } as CSSProperties}
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="w-full text-left lg:w-auto lg:text-right">
              <p className="mb-2 text-[12.5px] leading-[1.6] text-white/78">
                Subscribe for the latest loan updates and offers.
              </p>
              <form className="flex flex-col items-start lg:items-end" onSubmit={handleSubscribe} noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for newsletter
                </label>
                <div
                  className={`flex w-full max-w-70 overflow-hidden rounded-lg border bg-white/8 focus-within:border-(--brand-yellow)/70 ${newsletterError ? "border-red-300/70" : "border-white/16"}`}
                >
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError("");
                    }}
                    aria-invalid={newsletterError ? true : undefined}
                    aria-describedby={newsletterError ? "newsletter-error" : undefined}
                    placeholder="Your Email Address"
                    className="min-w-0 flex-1 border-none bg-transparent px-2.75 py-2.25 text-[13px] text-white outline-none placeholder:text-white/55"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer whitespace-nowrap border-none bg-(--brand-teal) px-3.5 py-2.25 text-[12px] font-bold text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--brand-yellow)"
                  >
                    Subscribe
                  </button>
                </div>
                {newsletterError && (
                  <p id="newsletter-error" role="alert" className="mt-1.5 text-[11.5px] text-red-300">
                    {newsletterError}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-1 border-t border-white/9">
        <div className={CONTAINER}>
          <div className="flex flex-wrap items-center justify-between gap-3 py-4 max-sm:justify-center max-sm:text-center">

            <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-(--brand-yellow)">
              An Indexia Group Company
            </p>
            <p className="text-[12.5px] text-white/70">
              © 2026 Indexia Finserve Pvt. Ltd. All rights reserved.
            </p>
            <nav aria-label="Legal" className="flex flex-wrap gap-6.5 max-sm:justify-center max-sm:gap-4.5">
              {LEGAL_LINKS.map((t) => (
                <LegalLink key={t.l} to={t.h} label={t.l} />
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;