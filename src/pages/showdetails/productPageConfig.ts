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

/** Section ID pairs that render side by side on desktop. */
export const PRODUCT_SECTION_PAIRS: readonly (readonly [string, string])[] = [
  ["salaried", "self-employed"],
  ["residential", "commercial"],
];

/** Compact section shape needed by the sub-navbar matcher. */
export type NavSectionLike = {
  id: string;
  heading: string;
  isApply?: boolean;
};

/** Rules for building the product sub-navbar. The first match for each rule is used. */
export const SUB_NAV_DEFINITIONS: readonly {
  label: string;
  match: (section: NavSectionLike) => boolean;
}[] = [
    { label: "Overview", match: (section) => section.id === COMMON_SECTION_IDS.intro },
    { label: "Types", match: (section) => section.id === COMMON_SECTION_IDS.types },
    { label: "FDI Routes", match: (section) => section.id === "routes" },
    {
      label: "Eligibility",
      match: (section) =>
        section.id === COMMON_SECTION_IDS.eligibility ||
        /eligib/i.test(section.id) ||
        /eligib/i.test(section.heading),
    },
    {
      label: "Interest Rate",
      match: (section) =>
        section.id === COMMON_SECTION_IDS.interestRate || /^interest/i.test(section.id),
    },
    {
      label: "Documents",
      match: (section) =>
        section.id === COMMON_SECTION_IDS.documents ||
        /^documents/i.test(section.heading),
    },
    { label: "Resolution", match: (section) => section.id === "resolution" },
    { label: "Apply Online", match: (section) => Boolean(section.isApply) },
    { label: "FAQs", match: (section) => section.id === COMMON_SECTION_IDS.faq },
  ];

/** Shared design and layout classes for product detail pages. */
export const DETAIL_LAYOUT = {
  sectionCard:
    "h-full min-w-0 scroll-mt-14 rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_16px_40px_-32px_rgba(6,43,70,0.4)] md:p-8",
  contentContainer: "w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-14",
  sectionsWrapper: "space-y-5 md:space-y-6",
  pairRow: "grid gap-5 md:gap-6 lg:grid-cols-2",
  subNav: {
    wrapper:
      "sticky top-(--header-h) z-30 border-y border-slate-200/80 bg-white/95 shadow-[0_10px_24px_-22px_rgba(6,43,70,0.45)] backdrop-blur-md",
    inner:
      "mx-auto flex w-full max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2.5 scrollbar-none sm:px-6 md:px-10 [&::-webkit-scrollbar]:hidden",
    linkBase: "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors sm:px-4 sm:py-2 sm:text-sm",
    linkActive: "bg-(--brand-navy) text-white shadow-sm",
    linkInactive: "bg-slate-100 text-slate-700 hover:bg-(--brand-teal)/15 hover:text-(--brand-navy)",
  },
  apply: {
    grid: "grid min-w-0 items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_24rem]",
    contentCard: "flex h-full min-w-0 flex-col justify-center rounded-2xl border border-slate-200/70 bg-white p-5 md:p-6",
    contentBody: "min-w-0 space-y-4 md:space-y-5",
    aside: "h-full min-h-0",
  },
} as const;
