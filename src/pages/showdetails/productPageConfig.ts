import type { DetailSection } from "./sections/sectionTypes";

/** Standard section IDs used across product pages. */
export const COMMON_SECTION_IDS = {
  intro: "intro",
  whatIs: "what-is",
  types: "types",
  eligibility: "eligibility",
  interestRate: "interest-rate",
  documents: "documents",
  apply: "apply",
  faq: "faq",
  disclaimer: "disclaimer",
} as const;

/** Standard headings used across product pages. */
export const COMMON_SECTION_HEADINGS = {
  documents: "Documents Required",
  faq: "Frequently Asked Questions",
  disclaimer: "Disclaimer",
} as const;

/** Number of sections shown before the Read More button. */
export const COMMON_PREVIEW_COUNT = 3;

/** Top-level section ID groups that render side by side on desktop. */
const PRODUCT_SECTION_ROWS: readonly (readonly string[])[] = [
  ["residential", "commercial"],
  ["property", "types", "how"],
];

/** Group consecutive top-level sections that share a configured row. */
export const groupDetailSections = (sections: readonly DetailSection[]): DetailSection[][] => {
  const rows: DetailSection[][] = [];

  for (let index = 0; index < sections.length; index += 1) {
    const first = sections[index];
    const group = PRODUCT_SECTION_ROWS.find(
      (ids) => ids.length > 1 && ids.every((id, offset) => sections[index + offset]?.id === id),
    );

    if (first && group) {
      rows.push(
        group
          .map((_, offset) => sections[index + offset])
          .filter((section): section is DetailSection => Boolean(section)),
      );
      index += group.length - 1;
    } else if (first) {
      rows.push([first]);
    }
  }

  return rows;
};

const PAGE_CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10";

/** Shared design and layout classes for product detail pages. */
export const DETAIL_LAYOUT = {
  container: PAGE_CONTAINER,
  sectionCard:
    "detail-lazy-section h-full min-w-0 scroll-mt-[calc(var(--header-h)+1.5rem)] rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_48px_-38px_rgba(6,43,70,0.45)] sm:p-6 xl:p-8",
  contentContainer: `${PAGE_CONTAINER} py-9 md:py-12`,
  sectionsWrapper: "space-y-5 md:space-y-6",
  pairRow: "grid gap-5 md:gap-6 lg:grid-cols-2",
  groupRow: "grid gap-5 md:gap-6 lg:grid-cols-3",
  apply: {
    grid: "grid min-w-0 items-stretch gap-5 md:gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_23rem]",
    contentCard: "flex h-full min-w-0 flex-col justify-center",
    contentBody: "min-w-0 space-y-4 md:space-y-5",
    aside: "h-full min-h-0",
  },
} as const;
