export const SITE_URL = "https://indexiafinance.com";

export interface SeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export type FaqItem = readonly [string, string];

export const buildFaqSchema = (faqs: readonly FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

export const buildBreadcrumbSchema = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}` },
  ],
});
