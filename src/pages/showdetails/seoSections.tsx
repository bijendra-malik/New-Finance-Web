import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BadgePercent,
  Calculator,
  FileCheck2,
  Gauge,
  Handshake,
  Landmark,
  Search,
  ClipboardCheck,
} from "lucide-react";
import type { DetailSection } from "./ShowDetailLayout";
import { BulletList, NumberedList } from "../../components/ui/DetailContent";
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
  | { cta: { label: string; note?: string } };

export type SeoSection = { id: string; heading: string; blocks: readonly SeoBlock[] };

const linkClass = "font-semibold underline decoration-2 underline-offset-2";
const linkStyle = { color: "var(--brand-navy)" };

const renderBlock = (block: SeoBlock): ReactNode => {
  if ("p" in block) return <p className="text-gray-600 leading-relaxed">{block.p}</p>;
  if ("link" in block) {
    const { before, label, to, after } = block.link;
    return (
      <p className="text-gray-600 leading-relaxed">
        {before}{" "}
        <Link to={to} className={linkClass} style={linkStyle}>
          {label}
        </Link>
        {after ? <> {after}</> : null}
      </p>
    );
  }
  if ("bullets" in block) return <BulletList size="md" items={block.bullets} />;
  if ("serviceCards" in block) {
    const icons = [Search, ClipboardCheck, Landmark, BadgePercent, FileCheck2, Handshake];

    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {block.serviceCards.map((title, index) => {
          const Icon = icons[index];

          return (
            <div
              key={title}
              className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-md shadow-gray-200/60 transition-all duration-300 hover:-translate-y-1 hover:border-(--brand-navy)/30 hover:shadow-lg sm:block sm:p-5"
            >
              <div className="shrink-0 sm:mb-2 sm:flex sm:items-start sm:justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-(--brand-navy)/10 text-(--brand-navy)">
                  <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="hidden font-mono text-xs font-semibold tracking-[0.2em] text-gray-300 sm:inline">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="flex-1 text-sm font-semibold leading-relaxed text-gray-800 sm:flex-none">{title}</p>
            </div>
          );
        })}
      </div>
    );
  }
  if ("imageCards" in block) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {block.imageCards.map((card) => (
          <div
            key={card.title}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-(--brand-yellow-30) shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-(--brand-navy)/30 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2"
          >
            <div className="aspect-2/1 overflow-hidden bg-gray-100">
              <img
                src={card.image}
                alt=""
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
            </div>
            <p className="px-4 py-3 text-sm font-semibold text-center leading-snug text-gray-800">
              {card.title}
            </p>
          </div>
        ))}
      </div>
    );
  }
  if ("steps" in block) return <NumberedList size="md" items={block.steps} />;
  if ("toolCards" in block) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
        {block.toolCards.map((card) => {
          const Icon = card.icon === "eligibility" ? Gauge : Calculator;

          return (
            <Link
              key={card.to}
              to={card.to}
              className="group relative flex min-h-36 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-md shadow-gray-200/70 transition-all duration-300 hover:-translate-y-1 hover:border-(--brand-navy)/30 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-(--brand-navy) text-white shadow-sm">
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-gray-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--brand-navy)"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900">{card.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{card.description}</p>
            </Link>
          );
        })}
      </div>
    );
  }
  if ("cta" in block) return <ApplyCta label={block.cta.label} note={block.cta.note} />;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {block.cards.map(([title, desc]) => (
        <div key={title} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
          <p className="font-semibold text-gray-800 text-sm mb-1">{title}</p>
          <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
        </div>
      ))}
    </div>
  );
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
      p: `Document requirements vary by lender, loan type and applicant profile. The full list covers ${covers}.`,
    },
    {
      link: {
        before: "See the full",
        label,
        to,
        after: "checklist on the dedicated documents page.",
      },
    },
  ],
});

/** Builds detail page sections from compact text blocks. */
export const buildSections = (sections: readonly SeoSection[]): DetailSection[] =>
  sections.map((section) => {
    const hasToolCards = section.blocks.some((block) => "toolCards" in block);

    if (!hasToolCards) {
      return {
        id: section.id,
        heading: section.heading,
        content: <div className="space-y-4">{section.blocks.map(renderBlock)}</div>,
      };
    }

    const contentBlocks = section.blocks.filter((block) => !("toolCards" in block));
    const toolCardBlocks = section.blocks.filter((block) => "toolCards" in block);

    return {
      id: section.id,
      heading: section.heading,
      content: (
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_30rem]">
          <div className="space-y-4">{contentBlocks.map(renderBlock)}</div>
          <aside className="lg:sticky lg:top-6">{toolCardBlocks.map(renderBlock)}</aside>
        </div>
      ),
    };
  });
