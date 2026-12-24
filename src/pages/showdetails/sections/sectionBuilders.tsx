import type { ReactNode } from "react";
import { ApplyActionCards } from "./ApplyActionCards";
import { COMMON_SECTION_HEADINGS, COMMON_SECTION_IDS, DETAIL_LAYOUT } from "../productPageConfig";
import { renderBlockList, renderBlocks } from "./sectionBlocks";
import type { DetailSection, SectionDefinition, TextPairList } from "./sectionTypes";

/** Standard short pointer to the product's dedicated required-documents page. */
export const documentsSection = ({
  id = COMMON_SECTION_IDS.documents,
  heading = COMMON_SECTION_HEADINGS.documents,
  to,
  label,
  covers,
}: {
  id?: string;
  heading?: string;
  to: string;
  label: string;
  covers: string;
}): SectionDefinition => ({
  id,
  heading,
  blocks: [
    {
      docCallout: {
        text: "Document requirements vary by lender, loan type and applicant profile.",
        covers,
        to,
        label,
      },
    },
  ],
});

/** Standard FAQ section that renders the page's FAQ tuples as an accordion. */
export const faqSection = (faqs: TextPairList): SectionDefinition => ({
  id: COMMON_SECTION_IDS.faq,
  heading: COMMON_SECTION_HEADINGS.faq,
  blocks: [{ bullets: faqs }],
});

/** Standard disclaimer section shared by product pages. */
export const disclaimerSection = (paragraphs: string | readonly string[]): SectionDefinition => ({
  id: COMMON_SECTION_IDS.disclaimer,
  heading: COMMON_SECTION_HEADINGS.disclaimer,
  blocks: (typeof paragraphs === "string" ? [paragraphs] : paragraphs).map((p) => ({ p })),
});

export const EMI_TOOL_CARD = {
  title: "EMI Calculator",
  description: "Estimate monthly repayments and plan a comfortable tenure.",
  to: "/emi-calculator",
  icon: "emi",
} as const;

const eligibilityToolCard = (to: string) =>
  ({
    title: "Eligibility Calculator",
    description: "Check how much you may be eligible to borrow before you apply.",
    to,
    icon: "eligibility",
  }) as const;

/** Standard Eligibility + EMI tool card pair. */
export const loanToolCards = (eligibilityTo: string) =>
  [eligibilityToolCard(eligibilityTo), EMI_TOOL_CARD] as const;

export const buildSections = (sections: readonly SectionDefinition[]): DetailSection[] => {
  const ids = new Set(sections.map((section) => section.id));
  const childrenByParent = new Map<string, SectionDefinition[]>();

  for (const section of sections) {
    if (!section.parent || !ids.has(section.parent)) continue;
    const list = childrenByParent.get(section.parent) ?? [];
    list.push(section);
    childrenByParent.set(section.parent, list);
  }

  const renderChildren = (parentId: string, depth: number, skip?: ReadonlySet<string>): ReactNode => {
    const children = (childrenByParent.get(parentId) ?? []).filter(
      (child) => !(depth === 0 && skip?.has(child.id)),
    );
    if (children.length === 0) return null;

    const renderChild = (child: SectionDefinition) => (
      <div key={child.id} id={child.id} className="space-y-4 md:space-y-5">
        <h3
          className={
            depth === 0
              ? "flex items-center gap-2.5 text-base font-bold leading-snug text-(--brand-navy) md:text-lg"
              : "flex items-center gap-2 text-sm font-bold leading-snug text-slate-900 md:text-[15px]"
          }
        >
          <span
            aria-hidden="true"
            className="h-5 w-1 shrink-0 rounded-full"
            style={{ background: "linear-gradient(180deg, var(--brand-navy), var(--brand-teal))" }}
          />
          {child.heading}
        </h3>
        {renderBlocks(child)}
        {renderChildren(child.id, depth + 1)}
      </div>
    );

    const groups: SectionDefinition[][] = [];
    for (let index = 0; index < children.length; index += 1) {
      const current = children[index];
      const next = children[index + 1];
      if (current.row && next && next.row === current.row) {
        groups.push([current, next]);
        index += 1;
      } else {
        groups.push([current]);
      }
    }

    return (
      <div
        className={
          depth === 0
            ? "mt-7 space-y-7 border-t border-slate-200/70 pt-7"
            : "mt-5 space-y-5 border-t border-slate-200/60 pt-5"
        }
      >
        {groups.map((group) =>
          group.length === 2 ? (
            <div key={group[0].id} className="grid auto-rows-fr gap-5 md:gap-6 lg:grid-cols-2">
              {group.map(renderChild)}
            </div>
          ) : (
            renderChild(group[0])
          ),
        )}
      </div>
    );
  };

  return sections
    .filter((section) => !section.parent || !ids.has(section.parent))
    .map((section) => {
      const childSections = childrenByParent.get(section.id) ?? [];
      const details = new Map(childSections.map((child) => [child.id, child]));

      const detailIds = new Set<string>();
      for (const block of section.blocks) {
        if ("cards" in block) {
          for (const card of block.cards) {
            const detailId = card[2];
            if (detailId && details.has(detailId)) detailIds.add(detailId);
          }
        }
      }

      const isApplySection = Boolean(section.eligibilityTo || section.applyOnline);
      const bodyBlocks = isApplySection
        ? section.blocks.filter((block) => !("toolCards" in block))
        : section.blocks;

      return {
        id: section.id,
        heading: section.heading,
        content: isApplySection ? (
          <div className={DETAIL_LAYOUT.apply.grid}>
            <div className={DETAIL_LAYOUT.apply.contentCard}>
              <div className={DETAIL_LAYOUT.apply.contentBody}>{renderBlockList(bodyBlocks, false, details)}</div>
            </div>
            <aside className={DETAIL_LAYOUT.apply.aside}>
              <ApplyActionCards to={section.eligibilityTo} />
            </aside>
          </div>
        ) : (
          <div className="space-y-5 md:space-y-6">
            {renderBlocks(section, details)}
            {renderChildren(section.id, 0, detailIds)}
          </div>
        ),
      };
    });
};
