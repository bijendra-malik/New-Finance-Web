export type FooterNavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const COMPANY_LINKS: FooterNavLink[] = [
  { label: "About Us", href: "https://www.indexiagroup.com/finance", external: true },
  { label: "Indexia Group", href: "https://www.indexiagroup.com/", external: true },
  { label: "Products & Services", href: "/products-services", external: false },
  { label: "Careers", href: "/careers", external: false },
];

export const RESOURCE_LINKS: FooterNavLink[] = [
  { label: "Global Research", href: "/global-research", external: false },
  { label: "News & Knowledge", href: "https://www.indexiagroup.com/news", external: true },
  { label: "FAQs", href: "/faqs", external: false },
  { label: "Advertise With Us", href: "/advertise-with-us", external: false },
];

export const TOP_STRIP = [
  "Lender-led decisions",
  "Est. 2012",
  "18 loan products",
  "New Delhi · India",
];

export const LEGAL_LINKS: FooterNavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];
