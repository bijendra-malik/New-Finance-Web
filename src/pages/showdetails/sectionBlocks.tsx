import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  BadgePercent,
  Banknote,
  Calculator,
  Check,
  ClipboardCheck,
  Clock,
  FileCheck2,
  FileText,
  Gauge,
  GraduationCap,
  Handshake,
  Home,
  Info,
  Landmark,
  Layers,
  Package,
  Percent,
  Search,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { COMMON_SECTION_IDS } from "./productPageConfig";
import { TypeCardGrid } from "./TypeCardGrid";
import { ActionCardBody, DetailCard, FaqAccordion, IconBadge, PlainCard, actionCardClass } from "./sectionPrimitives";
import {
  SHORT_ITEM,
  SHORT_LABEL,
  detailIcon,
  isTuple,
  longestLabel,
} from "./sectionHelpers";
import type { LinkBlock, SectionBlock, SectionDefinition } from "./sectionTypes";

const PAIRED_SECTION_IDS = new Set([
  "salaried",
  "self-employed",
  "home-loan-transfer",
  "personal-loan-transfer",
]);
const STAT_ICONS = [Wallet, Banknote, Percent, Clock];
const linkStyle = { color: "var(--brand-navy)" };

const CARD_GRID = "flex flex-wrap justify-center gap-3.5 sm:gap-4";
const CARD_WIDTH = {
  2: "w-full sm:w-[calc(50%_-_0.5rem)]",
  3: "w-full sm:w-[calc(50%_-_0.5rem)] lg:w-[calc(33.333%_-_0.667rem)]",
  4: "w-full sm:w-[calc(50%_-_0.5rem)] lg:w-[calc(25%_-_0.75rem)]",
} as const;
const ROW_CARD_WIDTH = "w-full sm:w-[calc(50%_-_0.5rem)] lg:w-[calc(33.333%_-_0.667rem)]";

type CardGridColumns = keyof typeof CARD_WIDTH;

const formulaVarIcon = (symbol: string): LucideIcon => {
  const key = symbol.toLowerCase();
  if (/fee|tuition|course/.test(key)) return GraduationCap;
  if (/living|hostel|home/.test(key)) return Home;
  if (/other|misc/.test(key)) return Layers;
  if (/grant|scholar|award/.test(key)) return Award;
  if (/stock|inventory/.test(key)) return Package;
  if (/receiv|invoice|debtor/.test(key)) return FileText;
  if (/margin|rate|interest|percent/.test(key)) return Percent;
  if (/utili|used|amount/.test(key)) return Wallet;
  if (/day|period|tenure/.test(key)) return Clock;
  return Calculator;
};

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
                  <DetailCard icon={detailIcon(itemIndex)} title={item[0]} desc={item[1]} dense={block.columns === 4} />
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
            className={`${rowSteps ? `${ROW_CARD_WIDTH} ` : ""}group relative flex h-full items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/25 hover:shadow-[0_20px_40px_-28px_rgba(6,43,70,0.45)] md:p-5`}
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
            <PlainCard icon={detailIcon(cardIndex)} title={title} desc={desc} />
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
              <div className="group flex h-full items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/25 hover:shadow-[0_20px_40px_-28px_rgba(6,43,70,0.45)] md:p-5">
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

  if ("table" in block) {
    const { headers, rows } = block.table;
    return (
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)]">
        <div
          role="region"
          aria-label={`${headers.join(" and ")} table`}
          tabIndex={0}
          className="overflow-x-auto overscroll-x-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-navy)"
        >
          <table className="w-full min-w-xl border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/90">
              {headers.map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 first:pl-5 last:pr-5 md:px-5"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70">
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`transition-colors hover:bg-sky-50/50 ${rowIndex % 2 === 1 ? "bg-slate-50/40" : "bg-white"}`}
              >
                {row.map((cell, cellIndex) =>
                  cellIndex === 0 ? (
                    <th
                      key={cellIndex}
                      scope="row"
                      className="whitespace-nowrap px-4 py-4 align-top text-[13px] font-semibold text-(--brand-navy) first:pl-5 md:px-5"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={cellIndex}
                      className="px-4 py-4 align-top text-[13.5px] leading-relaxed text-slate-600 last:pr-5 md:px-5"
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
          </table>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l from-white via-white/70 to-transparent md:hidden"
        />
      </div>
    );
  }

  if ("toolCards" in block) {
    return (
      <div className={`grid gap-4 md:grid-cols-2 ${toolCardsWide && block.toolCards.length > 1 ? "lg:grid-cols-1 xl:grid-cols-2" : "lg:grid-cols-1"}`}>
        {block.toolCards.map((card) => {
          const Icon = card.icon === "eligibility" ? Gauge : Calculator;

          return (
            <Link key={card.to} to={card.to} className={actionCardClass}>
              <ActionCardBody
                icon={Icon}
                title={card.title}
                description={card.description}
                label="Open tool"
              />
            </Link>
          );
        })}
      </div>
    );
  }

  if ("formula" in block) {
    const { label, expr, vars } = block.formula;
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)]">
        <div className="flex items-center gap-3 border-b border-slate-200/70 bg-slate-50/70 px-4 py-3 sm:px-5">
          <IconBadge icon={Calculator} size="sm" />
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{label}</p>
        </div>
        <div className="px-4 py-4 sm:px-5">
          <div className="rounded-xl border border-(--brand-navy)/15 bg-white px-4 py-3 shadow-[0_8px_20px_-18px_rgba(6,43,70,0.5)]">
            <code className="wrap-break-word font-mono text-sm font-semibold leading-relaxed text-(--brand-navy) md:text-[15px]">
              {expr}
            </code>
          </div>
          {vars && vars.length > 0 ? (
            <dl className="mt-4 flex flex-wrap gap-2.5">
              {vars.map(([symbol, meaning]) => {
                const VarIcon = formulaVarIcon(symbol);
                return (
                  <div
                    key={symbol}
                    className="flex min-w-48 flex-1 items-center gap-2.5 rounded-xl border border-slate-200/70 bg-slate-50/60 px-3 py-2.5"
                  >
                    <dt
                      title={symbol}
                      className="grid size-7 shrink-0 place-items-center rounded-lg bg-(--brand-teal)/12 text-(--brand-teal-deep)"
                    >
                      <VarIcon size={15} strokeWidth={2.1} aria-hidden="true" />
                      <span className="sr-only">{symbol}</span>
                    </dt>
                    <dd className="min-w-0 text-xs leading-snug text-slate-600">{meaning}</dd>
                  </div>
                );
              })}
            </dl>
          ) : null}
        </div>
      </div>
    );
  }

  if ("statCards" in block) {
    const { title, items, note } = block.statCards;
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)] sm:p-5">
        <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <TrendingUp size={16} strokeWidth={2.2} className="shrink-0 text-(--brand-teal)" aria-hidden="true" />
          {title}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {items.map((item, statIndex) => {
            const Icon = STAT_ICONS[statIndex % STAT_ICONS.length];
            return (
              <div
                key={item.label}
                className="w-full sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)]"
              >
                <div className="flex h-full flex-col justify-center rounded-xl border border-slate-200/70 bg-slate-50/70 px-4 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="grid size-6 shrink-0 place-items-center rounded-md bg-(--brand-teal)/15 text-(--brand-teal-deep)">
                      <Icon size={14} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
                  </div>
                  <p className="mt-2 text-lg font-extrabold tracking-tight text-slate-900 md:text-xl">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
        {note ? <p className="mt-3 text-xs leading-relaxed text-slate-500">{note}</p> : null}
      </div>
    );
  }

  if ("docCallout" in block) {
    const { text, covers, to, label } = block.docCallout;
    return (
      <div className="flex flex-col gap-4 rounded-2xl border border-(--brand-navy)/12 bg-sky-50/60 p-4 sm:p-5 md:flex-row md:items-center">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-(--brand-navy)/10 text-(--brand-navy)">
          <FileCheck2 size={22} strokeWidth={1.9} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-relaxed text-slate-800 md:text-[15px]">{text}</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            The full list covers {covers}.
          </p>
        </div>
        <Link
          to={to}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-(--brand-navy) px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all duration-200 hover:bg-(--brand-navy-deep) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2"
        >
          <span className="capitalize">View {label}</span>
          <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </div>
    );
  }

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
      <aside className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
        {toolCardBlocks.map((block, blockIndex) => (
          <Fragment key={`tool-${blockIndex}`}>{renderBlock(block, blockIndex, false, details, section.toolCardsWide)}</Fragment>
        ))}
      </aside>
    </div>
  );
};
