import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Lightbulb, X } from "lucide-react";
import type { SectionDefinition } from "./sectionTypes";
import { IconBadge, PlainCard } from "./sectionPrimitives";
import { SHORT_ITEM, detailIcon, longestLabel } from "./sectionHelpers";

const DetailDialog = ({
  detail,
  onClose,
  renderDetail,
}: {
  detail: SectionDefinition;
  onClose: () => void;
  renderDetail: (detail: SectionDefinition) => ReactNode;
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const titleId = useId();

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-80 flex items-end justify-center bg-slate-950/60 backdrop-blur-sm sm:items-center sm:p-5"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_32px_80px_-24px_rgba(2,16,32,0.75)] outline-none sm:rounded-3xl"
      >
        {/* Header */}
        <div
          className="relative shrink-0 overflow-hidden px-5 pb-5 pt-6 text-white md:px-7"
          style={{ background: "linear-gradient(120deg, var(--brand-navy) 0%, #14507f 55%, var(--brand-teal) 100%)" }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-10 size-36 rounded-full bg-(--brand-yellow)/20 blur-2xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1"
            style={{ background: "linear-gradient(90deg, var(--brand-yellow), var(--brand-teal), transparent)" }}
          />
          <div className="relative flex items-start gap-3.5 pr-11">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/15 text-(--brand-yellow)">
              <Lightbulb size={22} strokeWidth={2} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/75">
                Know the details
              </span>
              <h3 id={titleId} className="mt-1 text-lg font-extrabold leading-snug md:text-xl">
                {detail.heading}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-4 top-4 grid size-9 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X size={18} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 md:px-7 md:py-6">
          {renderDetail(detail)}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200/80 bg-slate-50/80 px-5 py-3.5 md:px-7">
          <p className="text-xs leading-relaxed text-slate-500">
            General information only. Final terms depend on the lender.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full px-5 py-2 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2"
            style={{ background: "linear-gradient(120deg, var(--brand-navy), var(--brand-teal))" }}
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export const TypeCardGrid = ({
  cards,
  details,
  renderDetail,
}: {
  cards: readonly (readonly [string, string, string?])[];
  details: ReadonlyMap<string, SectionDefinition>;
  renderDetail: (detail: SectionDefinition) => ReactNode;
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = activeId ? details.get(activeId) : undefined;
  const cardCols =
    longestLabel(cards.map(([title, desc]) => `${title} ${desc}`)) <= SHORT_ITEM
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2";

  return (
    <>
      <div className={`grid gap-3.5 sm:gap-4 ${cardCols}`}>
        {cards.map(([title, desc, detailId], cardIndex) => {
          const detail = detailId ? details.get(detailId) : undefined;
          const Icon = detailIcon(cardIndex);

          if (!detail || !detailId) {
            return <PlainCard key={title} icon={Icon} title={title} desc={desc} />;
          }

          return (
            <button
              key={title}
              type="button"
              onClick={() => setActiveId(detailId)}
              className="group relative flex h-full cursor-pointer flex-col items-start gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white to-sky-50/60 p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/30 hover:shadow-[0_18px_36px_-26px_rgba(6,43,70,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2"
            >
              <IconBadge icon={Icon} size="sm" />
              <span className="min-w-0">
                <span className="block text-sm font-bold leading-snug text-slate-900 md:text-[15px]">
                  {title}
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">{desc}</span>
              </span>
              <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-bold uppercase tracking-wider text-(--brand-navy)">
                View details
                <ArrowUpRight
                  size={13}
                  strokeWidth={2.4}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          );
        })}
      </div>
      {active ? <DetailDialog detail={active} onClose={() => setActiveId(null)} renderDetail={renderDetail} /> : null}
    </>
  );
};
