import { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";
import type { CardList, SectionDefinition } from "./sectionTypes";
import { IconBadge, InfoCard, infoCardClass } from "./sectionPrimitives";
import { SHORT_ITEM, detailIcon, longestLabel } from "./sectionHelpers";
import { DetailDialog } from "./DetailDialog";

export const TypeCardGrid = ({
  cards,
  details,
  renderDetail,
}: {
  cards: CardList;
  details: ReadonlyMap<string, SectionDefinition>;
  renderDetail: (detail: SectionDefinition) => ReactNode;
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = activeId ? details.get(activeId) : undefined;
  const threeCols = longestLabel(cards.map(([title, desc]) => `${title} ${desc}`)) <= SHORT_ITEM;
  const itemWidth = threeCols
    ? "w-full sm:w-[calc(50%_-_0.5rem)] lg:w-[calc(33.333%_-_0.667rem)]"
    : "w-full sm:w-[calc(50%_-_0.5rem)]";

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3.5 sm:gap-4">
        {cards.map(([title, desc, detailId], cardIndex) => {
          const detail = detailId ? details.get(detailId) : undefined;
          const Icon = detailIcon(cardIndex);

          if (!detail || !detailId) {
            return (
              <div key={title} className={itemWidth}>
                <InfoCard icon={Icon} title={title} desc={desc} size="sm" />
              </div>
            );
          }

          return (
            <div key={title} className={itemWidth}>
              <button
                type="button"
                onClick={() => setActiveId(detailId)}
                className={`group flex h-full w-full cursor-pointer items-center gap-3.5 ${infoCardClass} p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2 md:p-5`}
              >
                <IconBadge icon={Icon} size="sm" />
                <span className="flex min-w-0 flex-1 flex-col items-start">
                  <span className="block text-sm font-bold leading-snug text-slate-900 md:text-[15px]">
                    {title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">{desc}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-(--brand-navy)">
                    View details
                    <ArrowUpRight
                      size={13}
                      strokeWidth={2.4}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </button>
            </div>
          );
        })}
      </div>
      {active
        ? createPortal(
            <DetailDialog detail={active} onClose={() => setActiveId(null)} renderDetail={renderDetail} />,
            document.body,
          )
        : null}
    </>
  );
};
