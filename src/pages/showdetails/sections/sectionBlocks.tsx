import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BadgePercent,
  Check,
  ClipboardCheck,
  FileCheck2,
  Handshake,
  Info,
  Landmark,
  Search,
} from "lucide-react";
import { COMMON_SECTION_IDS } from "../productPageConfig";
import { TypeCardGrid } from "./TypeCardGrid";
import { FaqAccordion, IconBadge, InfoCard, infoCardClass } from "./sectionPrimitives";
import {
  SHORT_ITEM,
  SHORT_LABEL,
  detailIcon,
  isTuple,
  longestLabel,
} from "./sectionHelpers";
import {
  renderDocCalloutBlock,
  renderFormulaBlock,
  renderStatCardsBlock,
  renderTableBlock,
  renderToolCardsBlock,
} from "./sectionInfoBlocks";
import type { LinkBlock, SectionBlock, SectionDefinition } from "./sectionTypes";

const PAIRED_SECTION_IDS = new Set([
  "salaried",
  "self-employed",
  "home-loan-transfer",
  "personal-loan-transfer",
]);
const linkStyle = { color: "var(--brand-navy)" };

const CARD_GRID = "flex flex-wrap justify-center gap-3.5 sm:gap-4";
const CARD_WIDTH = {
  2: "w-full sm:w-[calc(50%_-_0.5rem)]",
  3: "w-full sm:w-[calc(50%_-_0.5rem)] lg:w-[calc(33.333%_-_0.667rem)]",
  4: "w-full sm:w-[calc(50%_-_0.5rem)] lg:w-[calc(25%_-_0.75rem)]",
} as const;
const ROW_CARD_WIDTH = "w-full sm:w-[calc(50%_-_0.5rem)] lg:w-[calc(33.333%_-_0.667rem)]";

type CardGridColumns = keyof typeof CARD_WIDTH;

const renderLinkSentence = ({ before, label, to, after }: LinkBlock): ReactNode => (
  <>
    {before ? <>{before} </> : null}
    <Link
      to={to}
      className="inline-flex items-baseline gap-1 rounded-md font-semibold underline decoration-2 underline-offset-2 transition-colors hover:text-(--brand-teal)"
      style={linkStyle}
    >
      {label}
      <ArrowUpRight
        size={14}
        strokeWidth={2.4}
        className="inline-block shrink-0 translate-y-0.5"
        aria-hidden="true"
      />
    </Link>
    {after ? <> {after}</> : null}
  </>
);

const renderParagraph = (text: string, isLead: boolean): ReactNode => {
  // Highlighted info callout for "Important:" notes.
  if (/^important:/i.test(text)) {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
        <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-700">
          <Info size={18} strokeWidth={2} aria-hidden="true" />
        </span>
        <p className="text-sm leading-relaxed text-amber-950/85 md:text-[15px]">
          <span className="font-bold text-amber-900">Important:</span> {text.replace(/^important:\s*/i, "")}
        </p>
      </div>
    );
  }

  // Formula lines (e.g. the EMI formula) get a mono highlight box.
  if (/^[A-Za-z0-9 ()×^+\-−/]+ = /.test(text)) {
    return (
      <div className="overflow-x-auto rounded-2xl border border-(--brand-navy)/15 bg-slate-50 px-5 py-4">
        <code className="wrap-break-word font-mono text-sm font-semibold leading-relaxed text-(--brand-navy) md:text-base">
          {text}
        </code>
      </div>
    );
  }

  // Short lead-in lines that end with a colon act as labels for the block below.
  if (text.trim().endsWith(":")) {
    return <p className="text-sm font-semibold leading-7 text-slate-800 md:text-base">{text}</p>;
  }

  if (isLead) {
    return <p className="text-[15px] leading-7 text-slate-700 md:text-base md:leading-8">{text}</p>;
  }

  return <p className="text-[15px] leading-7 text-slate-600">{text}</p>;
};

const renderBlock = (
  block: SectionBlock,
  index: number,
  compact = false,
  details?: ReadonlyMap<string, SectionDefinition>,
  toolCardsWide = false,
): ReactNode => {
  if ("p" in block) return renderParagraph(block.p, index === 0);

  if ("link" in block) {
    return <p className="text-[15px] leading-7 text-slate-600">{renderLinkSentence(block.link)}</p>;
  }

  if ("bullets" in block) {
    const items = block.bullets;
    if (items.length === 0) return null;

    const tuples = items.filter(isTuple);

    // All Q&A tuples → FAQ accordion.
    if (tuples.length === items.length && tuples.every(([title]) => title.trim().endsWith("?"))) {
      return <FaqAccordion items={tuples} />;
    }

    // Tuples with a title and detail → icon card grid.
    if (tuples.length > 0) {
      const tupleCols: CardGridColumns = block.columns ?? (
        block.row || longestLabel(items.map((item) => (isTuple(item) ? `${item[0]} ${item[1]}` : item))) <= SHORT_ITEM
          ? 3
          : 2
      );
      const itemWidth = block.columns
        ? CARD_WIDTH[block.columns]
        : block.row
          ? ROW_CARD_WIDTH
          : CARD_WIDTH[tupleCols];
      return (
        <div className={CARD_GRID}>
          {items.map((item, itemIndex) => {
            if (isTuple(item)) {
              return (
                <div key={item[0]} className={itemWidth}>
                  <InfoCard icon={detailIcon(itemIndex)} title={item[0]} desc={item[1]} dense={block.columns === 4} />
                </div>
              );
            }
            return (
              <div key={item} className={itemWidth}>
                <div className="flex h-full items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <Check
                    size={18}
                    strokeWidth={2.4}
                    className="shrink-0 text-(--brand-teal)"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-slate-700">{item}</span>
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    // Plain string items → checklist grid.
    const bulletCols = block.row
      ? "grid-cols-1 md:grid-cols-3"
      : compact
        ? "grid-cols-1"
        : longestLabel(items as readonly string[]) <= SHORT_LABEL
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2";
    return (
      <ul className={`grid gap-2.5 sm:gap-3 ${bulletCols}`}>
        {items.map((item) => (
          <li
            key={item as string}
            className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-slate-50/60 px-4 py-3 transition-colors hover:border-(--brand-teal)/40 hover:bg-white"
          >
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-(--brand-teal)/15 text-(--brand-teal-deep)">
              <Check size={13} strokeWidth={3} aria-hidden="true" />
            </span>
            <span className="text-sm leading-relaxed text-slate-700">{item as string}</span>
          </li>
        ))}
      </ul>
    );
  }

  if ("steps" in block) {
    const rowSteps = Boolean(block.row);
    return (
      <ol className={rowSteps ? "flex flex-wrap justify-center gap-3.5 sm:gap-4" : `grid grid-cols-1 gap-3.5 sm:gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        {block.steps.map(([title, desc], stepIndex) => (
          <li
            key={title}
            className={`${rowSteps ? `${ROW_CARD_WIDTH} ` : ""}group relative flex h-full items-center gap-4 ${infoCardClass} p-4 md:p-5`}
          >
            <span
              className="grid size-9 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white shadow-xs"
              style={{ background: "linear-gradient(135deg, var(--brand-navy), var(--brand-teal))" }}
            >
              {stepIndex + 1}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold leading-snug text-slate-900 md:text-[15px]">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if ("checklistGroups" in block) {
    const groupCount = block.checklistGroups.length;
    const groupCols =
      groupCount >= 3 ? "grid-cols-1 lg:grid-cols-3" : groupCount === 2 ? "grid-cols-1 md:grid-cols-2" : "";

    return (
      <div className={`grid gap-4 ${groupCols}`}>
        {block.checklistGroups.map((group, groupIndex) => {
          const Icon = detailIcon(groupIndex);

          return (
            <div
              key={group.title}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)]"
            >
              <div className="flex items-center gap-3 border-b border-slate-200/70 bg-slate-50/70 px-4 py-4 sm:px-5">
                <IconBadge icon={Icon} size="md" />
                <h3 className="text-base font-bold leading-snug text-slate-900">{group.title}</h3>
              </div>
              <ul className="flex-1 space-y-3 px-4 py-4 sm:px-5 sm:py-5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-(--brand-teal)/15 text-(--brand-teal-deep)">
                      <Check size={13} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              {group.note ? (
                <p className="mt-auto border-t border-amber-200/50 bg-amber-50/40 px-4 py-3 text-xs leading-relaxed text-amber-900/80 sm:px-5">
                  {group.note}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
    );
  }

  if ("cards" in block) {
    if (details && block.cards.some((card) => Boolean(card[2] && details.has(card[2])))) {
      return <TypeCardGrid cards={block.cards} details={details} renderDetail={renderBlocks} />;
    }

    const cardCols: CardGridColumns = block.row
      ? 3
      : longestLabel(block.cards.map(([title, desc]) => `${title} ${desc}`)) <= SHORT_ITEM
        ? 3
        : 2;
    const itemWidth = compact && !block.row ? "w-full" : block.row ? ROW_CARD_WIDTH : CARD_WIDTH[cardCols];
    return (
      <div className={CARD_GRID}>
        {block.cards.map(([title, desc], cardIndex) => (
          <div key={title} className={itemWidth}>
            <InfoCard icon={detailIcon(cardIndex)} title={title} desc={desc} size="sm" />
          </div>
        ))}
      </div>
    );
  }

  if ("serviceCards" in block) {
    const icons = [Search, ClipboardCheck, Landmark, BadgePercent, FileCheck2, Handshake];
    const serviceWidth = "w-full sm:w-[calc(50%_-_0.5rem)] lg:w-[calc(33.333%_-_0.667rem)]";

    return (
      <div className={CARD_GRID}>
        {block.serviceCards.map((title, cardIndex) => {
          const Icon = icons[cardIndex % icons.length];

          return (
            <div key={title} className={serviceWidth}>
              <div className={`group flex h-full items-center gap-3.5 ${infoCardClass} p-4 md:p-5`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-(--brand-navy)/8 text-(--brand-navy) transition-colors duration-300 group-hover:bg-(--brand-navy) group-hover:text-white">
                  <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-relaxed text-slate-800">{title}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if ("table" in block) return renderTableBlock(block.table);
  if ("toolCards" in block) return renderToolCardsBlock(block.toolCards, toolCardsWide);
  if ("formula" in block) return renderFormulaBlock(block.formula);
  if ("statCards" in block) return renderStatCardsBlock(block.statCards);
  if ("docCallout" in block) return renderDocCalloutBlock(block.docCallout);

  return null;
};

export const renderBlockList = (
  blocks: readonly SectionBlock[],
  compact: boolean,
  details?: ReadonlyMap<string, SectionDefinition>,
): ReactNode[] => {
  const nodes: ReactNode[] = [];

  for (let index = 0; index < blocks.length; index += 1) {
    const block = blocks[index];
    const next = blocks[index + 1];

    if ("link" in block && next && "link" in next) {
      const links: LinkBlock[] = [block.link];
      while (index + 1 < blocks.length && "link" in blocks[index + 1]) {
        index += 1;
        const current = blocks[index];
        if ("link" in current) links.push(current.link);
      }

      nodes.push(
        <p key={`links-${index}`} className="text-[15px] leading-7 text-slate-600">
          {links.map((link, linkIndex) => (
            <span key={`${link.to}-${linkIndex}`}>
              {linkIndex > 0 ? " " : null}
              {renderLinkSentence(link)}
            </span>
          ))}
        </p>,
      );
      continue;
    }

    nodes.push(<Fragment key={`block-${index}`}>{renderBlock(block, index, compact, details)}</Fragment>);
  }

  return nodes;
};

export const renderBlocks = (
  section: SectionDefinition,
  details?: ReadonlyMap<string, SectionDefinition>,
): ReactNode => {
  const compact = PAIRED_SECTION_IDS.has(section.id);
  const isFaq = section.id === COMMON_SECTION_IDS.faq;
  const hasToolCards = section.blocks.some((block) => "toolCards" in block);

  if (!hasToolCards) {
    return (
      <div className={isFaq ? "space-y-5 md:space-y-6" : "space-y-4 md:space-y-5"}>
        {isFaq ? (
          <div>{renderBlockList(section.blocks, compact, details)}</div>
        ) : (
          renderBlockList(section.blocks, compact, details)
        )}
      </div>
    );
  }

  const contentBlocks = section.blocks.filter((block) => !("toolCards" in block));
  const toolCardBlocks = section.blocks.filter((block) => "toolCards" in block);

  return (
    <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_30rem]">
      <div className="space-y-4 md:space-y-5">
        {renderBlockList(contentBlocks, false, details)}
      </div>
      <aside className="[@media(min-width:1024px)_and_(min-height:560px)]:sticky [@media(min-width:1024px)_and_(min-height:560px)]:top-[calc(var(--header-h)+1.5rem)]">
        {toolCardBlocks.map((block, blockIndex) => (
          <Fragment key={`tool-${blockIndex}`}>{renderBlock(block, blockIndex, false, details, section.toolCardsWide)}</Fragment>
        ))}
      </aside>
    </div>
  );
};
