import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BadgePercent, Banknote, Calculator, Check, ClipboardCheck, Clock, FileCheck2, Gauge, Handshake, Info, Landmark, Percent, Search, TrendingUp, Wallet, } from "lucide-react";
import { ApplyCta } from "../../components/common/ApplyCta";
import { COMMON_SECTION_IDS } from "./productPageConfig";
import { TypeCardGrid } from "./TypeCardGrid";
import { DetailCard, FaqAccordion, IconBadge, PlainCard } from "./sectionPrimitives";
import {
  SHORT_ITEM,
  SHORT_LABEL,
  SHORT_SERVICE,
  detailIcon,
  isTuple,
  longestLabel,
} from "./sectionHelpers";
import type { LinkBlock, SectionBlock, SectionDefinition } from "./sectionTypes";

const PAIRED_SECTION_IDS = new Set(["salaried", "self-employed"]);
const STAT_ICONS = [Wallet, Banknote, Percent, Clock];
const linkStyle = { color: "var(--brand-navy)" };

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
      const cardCols = block.row
        ? "grid-cols-1 sm:gap-4 md:grid-cols-3"
        : longestLabel(items.map((item) => (isTuple(item) ? `${item[0]} ${item[1]}` : item))) <= SHORT_ITEM
          ? "grid-cols-2 sm:gap-4 lg:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2 sm:gap-4";
      return (
        <div className={`grid gap-3.5 ${cardCols}`}>
          {items.map((item, itemIndex) => {
            if (isTuple(item)) {
              return (
                <DetailCard key={item[0]} icon={detailIcon(itemIndex)} title={item[0]} desc={item[1]} />
              );
            }
            return (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
              >
                <Check
                  size={18}
                  strokeWidth={2.4}
                  className="mt-0.5 shrink-0 text-(--brand-teal)"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-slate-700">{item}</span>
              </div>
            );
          })}
        </div>
      );
    }

    // Plain string items → checklist grid.
    const bulletCols = block.row
      ? "grid-cols-1 md:grid-cols-3"
      : longestLabel(items as readonly string[]) <= SHORT_LABEL
        ? "grid-cols-2 lg:grid-cols-3"
        : compact
          ? "grid-cols-1"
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
    return (
      <ol className={`grid grid-cols-1 gap-3.5 sm:gap-4 ${block.row ? "md:grid-cols-3" : compact ? "" : "sm:grid-cols-2"}`}>
        {block.steps.map(([title, desc], stepIndex) => (
          <li
            key={title}
            className="group relative flex h-full gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white to-sky-50/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/30 hover:shadow-[0_18px_36px_-26px_rgba(6,43,70,0.55)] md:p-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1 -top-2 font-mono text-5xl font-black leading-none tracking-tighter text-(--brand-navy)/5"
            >
              {String(stepIndex + 1).padStart(2, "0")}
            </span>
            <span
              className="relative grid size-9 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white shadow-sm"
              style={{ background: "linear-gradient(135deg, var(--brand-navy), var(--brand-teal))" }}
            >
              {stepIndex + 1}
            </span>
            <div className="relative min-w-0">
              <p className="text-sm font-bold leading-snug text-slate-900 md:text-[15px]">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if ("checklistGroups" in block) {
    const groupCols = block.checklistGroups.length <= 1 ? "" : "md:grid-cols-2";

    return (
      <div className={`grid grid-cols-1 gap-4 ${groupCols}`}>
        {block.checklistGroups.map((group, groupIndex) => {
          const Icon = detailIcon(groupIndex);

          return (
            <div
              key={group.title}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white to-sky-50/50 shadow-[0_14px_36px_-30px_rgba(6,43,70,0.5)]"
            >
              <div className="flex items-center gap-3 border-b border-slate-200/70 bg-white/80 px-4 py-3.5 sm:px-5">
                <IconBadge icon={Icon} size="sm" />
                <h3 className="text-sm font-bold leading-snug text-slate-900 md:text-[15px]">
                  {group.title}
                </h3>
              </div>
              <ul className="flex-1 space-y-2.5 px-4 py-4 sm:px-5">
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
                <p className="border-t border-slate-200/70 px-4 py-3 text-xs leading-relaxed text-slate-500 sm:px-5">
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

    const cardCols = block.row
      ? "grid-cols-1 md:grid-cols-3"
      : longestLabel(block.cards.map(([title, desc]) => `${title} ${desc}`)) <= SHORT_ITEM
        ? "grid-cols-2 lg:grid-cols-3"
        : compact
          ? "grid-cols-1"
          : "grid-cols-1 sm:grid-cols-2";
    return (
      <div className={`grid gap-3.5 sm:gap-4 ${cardCols}`}>
        {block.cards.map(([title, desc], cardIndex) => (
          <PlainCard key={title} icon={detailIcon(cardIndex)} title={title} desc={desc} />
        ))}
      </div>
    );
  }

  if ("serviceCards" in block) {
    const icons = [Search, ClipboardCheck, Landmark, BadgePercent, FileCheck2, Handshake];
    const serviceCols =
      longestLabel(block.serviceCards) <= SHORT_SERVICE
        ? "grid-cols-2 sm:gap-4 lg:grid-cols-3"
        : "grid-cols-1 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3";

    return (
      <div className={`grid gap-3.5 ${serviceCols}`}>
        {block.serviceCards.map((title, cardIndex) => {
          const Icon = icons[cardIndex % icons.length];

          return (
            <div
              key={title}
              className="group relative flex items-start gap-3.5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_28px_-24px_rgba(6,43,70,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/30 hover:shadow-[0_18px_36px_-24px_rgba(6,43,70,0.55)] md:p-5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-(--brand-navy)/8 text-(--brand-navy) transition-colors duration-300 group-hover:bg-(--brand-navy) group-hover:text-white">
                <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-relaxed text-slate-800">{title}</p>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-2 font-mono text-2xl font-black leading-none text-(--brand-navy)/5"
              >
                {String(cardIndex + 1).padStart(2, "0")}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  if ("table" in block) {
    const { headers, rows } = block.table;
    return (
      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_36px_-30px_rgba(6,43,70,0.5)]">
        <table className="w-full min-w-xl border-collapse text-left text-sm">
          <thead>
            <tr className="bg-(--brand-navy) text-white">
              {headers.map((heading) => (
                <th key={heading} scope="col" className="px-4 py-3 text-xs font-bold uppercase tracking-wider">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70">
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className={rowIndex % 2 === 1 ? "bg-sky-50/40" : "bg-white"}>
                {row.map((cell, cellIndex) =>
                  cellIndex === 0 ? (
                    <th key={cellIndex} scope="row" className="whitespace-nowrap px-4 py-3 align-top text-[13px] font-bold text-(--brand-navy)">
                      {cell}
                    </th>
                  ) : (
                    <td key={cellIndex} className="px-4 py-3 align-top text-[13.5px] leading-relaxed text-slate-600">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if ("toolCards" in block) {
    return (
      <div className={`grid gap-4 md:grid-cols-2 ${toolCardsWide && block.toolCards.length > 1 ? "lg:grid-cols-2" : "lg:grid-cols-1"}`}>
        {block.toolCards.map((card) => {
          const Icon = card.icon === "eligibility" ? Gauge : Calculator;

          return (
            <Link
              key={card.to}
              to={card.to}
              className="group relative flex min-h-36 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white to-sky-50/60 p-5 shadow-[0_16px_36px_-28px_rgba(6,43,70,0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-(--brand-navy)/30 hover:shadow-[0_24px_44px_-28px_rgba(6,43,70,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-(--brand-teal)/10 transition-transform duration-500 group-hover:scale-125"
              />
              <div className="relative mb-4 flex items-center justify-between">
                <IconBadge icon={Icon} size="lg" />
                <ArrowUpRight
                  size={20}
                  className="text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--brand-navy)"
                  aria-hidden="true"
                />
              </div>
              <h3 className="relative mb-1.5 text-base font-bold text-slate-900">{card.title}</h3>
              <p className="relative text-sm leading-relaxed text-slate-600">{card.description}</p>
              <span className="relative mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-(--brand-navy)">
                Open tool
                <ArrowUpRight size={13} strokeWidth={2.4} aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    );
  }

  if ("formula" in block) {
    const { label, expr, vars } = block.formula;
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-sky-50/70 to-white shadow-[0_14px_36px_-30px_rgba(6,43,70,0.5)]">
        <div className="flex items-center gap-3 border-b border-slate-200/70 bg-white/70 px-4 py-3 sm:px-5">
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
            <dl className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {vars.map(([symbol, meaning]) => (
                <div
                  key={symbol}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white/80 px-3 py-2"
                >
                  <dt className="grid size-6 shrink-0 place-items-center rounded-md bg-(--brand-navy) font-mono text-[11px] font-extrabold text-white">
                    {symbol}
                  </dt>
                  <dd className="text-xs leading-snug text-slate-600">{meaning}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    );
  }

  if ("statCards" in block) {
    const { title, items, note } = block.statCards;
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_14px_36px_-30px_rgba(6,43,70,0.5)] sm:p-5">
        <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <TrendingUp size={16} strokeWidth={2.2} className="shrink-0 text-(--brand-teal)" aria-hidden="true" />
          {title}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {items.map((item, statIndex) => {
            const Icon = STAT_ICONS[statIndex % STAT_ICONS.length];
            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200/70 bg-linear-to-br from-sky-50/70 to-white px-4 py-3.5"
              >
                <div className="flex items-center gap-2">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-(--brand-teal)/15 text-(--brand-teal-deep)">
                    <Icon size={14} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
                </div>
                <p className="mt-2 text-lg font-extrabold tracking-tight text-slate-900 md:text-xl">{item.value}</p>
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
      <div className="flex flex-col gap-4 rounded-2xl border border-(--brand-navy)/15 bg-linear-to-br from-sky-50/80 to-white p-4 sm:flex-row sm:items-center sm:p-5">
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
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2"
          style={{ background: "linear-gradient(120deg, var(--brand-navy), var(--brand-teal))" }}
        >
          <span className="capitalize">View {label}</span>
          <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  if ("cta" in block) return <ApplyCta label={block.cta.label} note={block.cta.note} />;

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
      <aside className="lg:sticky lg:top-6">
        {toolCardBlocks.map((block, blockIndex) => (
          <Fragment key={`tool-${blockIndex}`}>{renderBlock(block, blockIndex, false, details, section.toolCardsWide)}</Fragment>
        ))}
      </aside>
    </div>
  );
};
