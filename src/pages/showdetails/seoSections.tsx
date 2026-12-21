import { useId, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BadgeCheck, BadgePercent, Banknote, Building2, Calculator, Check, ChevronDown, ClipboardCheck, Clock, CreditCard, FileCheck2, FileText, Gauge, Handshake, Home, Info, Landmark, Lightbulb, ListChecks, Lock, Percent, PiggyBank, Scale, Search, ShieldCheck, Sparkles, Target, TrendingUp, Users, Wallet, type LucideIcon } from "lucide-react";
import type { DetailSection } from "./ShowDetailLayout";
import { ApplyCta } from "../../components/common/ApplyCta";

type BulletItem = string | readonly [string, string];

export type SeoBlock =
  | { p: string }
  | { link: { before: string; label: string; to: string; after?: string } }
  | { bullets: readonly BulletItem[] }
  | { cards: readonly (readonly [string, string])[] }
  | { imageCards: readonly { title: string; image: string }[] }
  | { serviceCards: readonly string[] }
  | { steps: readonly (readonly [string, string])[] }
  | { toolCards: readonly { title: string; description: string; to: string; icon: "eligibility" | "emi" }[] }
  | { formula: { label: string; expr: string; vars?: readonly (readonly [string, string])[] } }
  | { statCards: { title: string; items: readonly { label: string; value: string }[]; note?: string } }
  | { docCallout: { text: string; covers: string; to: string; label: string } }
  | { cta: { label: string; note?: string } };

export type SeoSection = { id: string; heading: string; blocks: readonly SeoBlock[] };

const linkStyle = { color: "var(--brand-navy)" };

const PAIRED_SECTION_IDS = new Set(["salaried", "self-employed"]);

const DETAIL_ICONS: readonly LucideIcon[] = [ShieldCheck, Wallet, Percent, Clock, Users, FileText, BadgeCheck, TrendingUp, Building2, Lightbulb, Target, Home, CreditCard, PiggyBank, Scale, Banknote, ListChecks, Lock, Sparkles];

const detailIcon = (index: number): LucideIcon => DETAIL_ICONS[index % DETAIL_ICONS.length];

const STAT_ICONS: readonly LucideIcon[] = [Wallet, Banknote, Percent, Clock];

const isTuple = (item: BulletItem): item is readonly [string, string] => typeof item !== "string";

/* ── Shared card pieces ─────────────────────────────────────────────────── */

const IconBadge = ({ icon: Icon, size = "md" }: { icon: LucideIcon; size?: "sm" | "md" | "lg" }) => {
  const box = size === "lg" ? "size-12" : size === "sm" ? "size-9" : "size-11";
  const glyph = size === "lg" ? 24 : size === "sm" ? 18 : 21;

  return (
    <span
      className={`grid ${box} shrink-0 place-items-center rounded-xl text-white shadow-sm`}
      style={{ background: "linear-gradient(135deg, var(--brand-navy), var(--brand-teal))" }}
    >
      <Icon size={glyph} strokeWidth={1.9} aria-hidden="true" />
    </span>
  );
};

/** White detail card with an icon badge, a bold title and a short description. */
const DetailCard = ({ icon, title, desc }: { icon: LucideIcon; title: string; desc: string }) => (
  <div className="group flex h-full items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_28px_-24px_rgba(6,43,70,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/30 hover:shadow-[0_18px_36px_-24px_rgba(6,43,70,0.55)] md:p-5">
    <IconBadge icon={icon} />
    <div className="min-w-0">
      <p className="text-sm font-bold leading-snug text-slate-900 md:text-[15px]">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
    </div>
  </div>
);

/** Pale tinted card used for the “cards” block (no icon data, so icons are assigned in order). */
const PlainCard = ({ icon, title, desc }: { icon: LucideIcon; title: string; desc: string }) => (
  <div
    className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white to-sky-50/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/30 hover:shadow-[0_18px_36px_-26px_rgba(6,43,70,0.55)]"
  >
    <IconBadge icon={icon} size="sm" />
    <p className="mt-3 text-sm font-bold leading-snug text-slate-900 md:text-[15px]">{title}</p>
    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
  </div>
);

/* ── FAQ accordion ─────────────────────────────────────────────────────── */

const FaqAccordion = ({ items }: { items: readonly (readonly [string, string])[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_18px_44px_-32px_rgba(6,43,70,0.45)]">
      {items.map(([question, answer], index) => {
        const open = openIndex === index;
        const answerId = `${baseId}-answer-${index}`;

        return (
          <div key={question} className={open ? "bg-linear-to-r from-sky-50/80 via-white to-white" : "bg-white"}>
            <h3>
              <button
                type="button"
                id={`${baseId}-question-${index}`}
                aria-expanded={open}
                aria-controls={answerId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-sky-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-navy) sm:gap-4 sm:px-5 md:py-5"
              >
                <span
                  aria-hidden="true"
                  className={`grid size-8 shrink-0 place-items-center rounded-lg text-[11px] font-extrabold tabular-nums transition-colors duration-300 ${open ? "text-white" : "bg-slate-100 text-slate-500"}`}
                  style={open ? { background: "linear-gradient(135deg, var(--brand-navy), var(--brand-teal))" } : undefined}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`min-w-0 flex-1 text-sm font-semibold leading-snug md:text-[15px] ${open ? "text-(--brand-navy)" : "text-slate-800"}`}>
                  {question}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-7 shrink-0 place-items-center rounded-full transition-all duration-300 ${open ? "bg-(--brand-navy) text-white" : "bg-slate-100 text-slate-500"}`}
                >
                  <ChevronDown
                    size={16}
                    strokeWidth={2.4}
                    className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={answerId}
              role="region"
              aria-labelledby={`${baseId}-question-${index}`}
              aria-hidden={!open}
              inert={!open}
              className={`grid overflow-hidden transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-5 sm:px-5 sm:pb-6 sm:pl-16">
                  <div className="border-l-2 border-(--brand-teal)/40 pl-4">
                    <p className="text-sm leading-relaxed text-slate-600 md:text-[15px]">{answer}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ── Block renderers ───────────────────────────────────────────────────── */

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

const renderBlock = (block: SeoBlock, index: number, compact = false): ReactNode => {
  if ("p" in block) return renderParagraph(block.p, index === 0);

  if ("link" in block) {
    const { before, label, to, after } = block.link;
    return (
      <p className="text-[15px] leading-7 text-slate-600">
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
      </p>
    );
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
      return (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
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
    return (
      <ul className={`grid grid-cols-1 gap-2.5 sm:gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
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
      <ol className={`grid grid-cols-1 gap-3.5 sm:gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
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

  if ("cards" in block) {
    return (
      <div className={`grid grid-cols-1 gap-3.5 sm:gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        {block.cards.map(([title, desc], cardIndex) => (
          <PlainCard key={title} icon={detailIcon(cardIndex)} title={title} desc={desc} />
        ))}
      </div>
    );
  }

  if ("serviceCards" in block) {
    const icons = [Search, ClipboardCheck, Landmark, BadgePercent, FileCheck2, Handshake];

    return (
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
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

  if ("imageCards" in block) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {block.imageCards.map((card, cardIndex) => (
          <div
            key={card.title}
            className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_32px_-26px_rgba(6,43,70,0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-(--brand-navy)/30 hover:shadow-[0_22px_44px_-26px_rgba(6,43,70,0.6)]"
          >
            <div className="relative aspect-2/1 overflow-hidden bg-slate-100">
              <img
                src={card.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              <span
                aria-hidden="true"
                className="absolute left-3 top-3 grid size-7 place-items-center rounded-lg bg-white/90 text-xs font-extrabold text-(--brand-navy) shadow-sm backdrop-blur"
              >
                {cardIndex + 1}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-(--brand-yellow) to-(--brand-teal) transition-transform duration-300 group-hover:scale-x-100"
              />
            </div>
            <div className="flex items-start gap-2.5 px-4 py-3.5">
              <Check
                size={16}
                strokeWidth={2.6}
                className="mt-0.5 shrink-0 text-(--brand-teal)"
                aria-hidden="true"
              />
              <p className="text-sm font-semibold leading-snug text-slate-800">{card.title}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if ("toolCards" in block) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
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

/** Standard short pointer to the product's dedicated required-documents page. */
export const documentsSection = ({
  id = "documents",
  heading = "Documents Required",
  to,
  label,
  covers,
}: {
  id?: string;
  heading?: string;
  to: string;
  label: string;
  covers: string;
}): SeoSection => ({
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

/** Builds detail page sections from compact text blocks. */
export const buildSections = (sections: readonly SeoSection[]): DetailSection[] =>
  sections.map((section) => {
    const hasToolCards = section.blocks.some((block) => "toolCards" in block);

    const compact = PAIRED_SECTION_IDS.has(section.id);

    const isFaq = section.id === "faq";

    if (!hasToolCards) {
      return {
        id: section.id,
        heading: section.heading,
        content: (
          <div className={isFaq ? "space-y-5 md:space-y-6" : "space-y-4 md:space-y-5"}>
            {isFaq ? (
              <div>{section.blocks.map((block, blockIndex) => renderBlock(block, blockIndex, compact))}</div>
            ) : (
              section.blocks.map((block, blockIndex) => renderBlock(block, blockIndex, compact))
            )}
          </div>
        ),
      };
    }

    const contentBlocks = section.blocks.filter((block) => !("toolCards" in block));
    const toolCardBlocks = section.blocks.filter((block) => "toolCards" in block);

    return {
      id: section.id,
      heading: section.heading,
      content: (
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_30rem]">
          <div className="space-y-4 md:space-y-5">
            {contentBlocks.map((block, blockIndex) => renderBlock(block, blockIndex))}
          </div>
          <aside className="lg:sticky lg:top-6">
            {toolCardBlocks.map((block, blockIndex) => renderBlock(block, blockIndex))}
          </aside>
        </div>
      ),
    };
  });
