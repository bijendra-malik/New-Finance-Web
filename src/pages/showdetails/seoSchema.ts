import { SITE_URL } from "../../constants/site";
import type { TextPair } from "./sections/sectionTypes";

export type FaqItem = TextPair;
export type FaqList = readonly FaqItem[];

export const buildFaqSchema = (faqs: FaqList) => ({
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
