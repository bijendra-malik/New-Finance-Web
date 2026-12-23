import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Lightbulb, X } from "lucide-react";
import Button from "../../components/ui/Button";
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
  const titleId = useId();

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const root = dialogRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === root || document.activeElement === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="detail-dialog-backdrop fixed inset-0 z-80 flex items-end justify-center bg-slate-950/60 backdrop-blur-sm sm:items-center sm:p-5"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        className="detail-dialog-panel relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_32px_80px_-24px_rgba(2,16,32,0.75)] outline-none sm:rounded-3xl"
      >
        {/* Header */}
        <div
          className="relative shrink-0 px-5 pb-5 pt-6 text-white md:px-7"
          style={{ background: "linear-gradient(120deg, var(--brand-navy) 0%, #10527c 65%, #14656f 100%)" }}
        >
          <div className="flex items-start gap-3.5 pr-11">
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
          <Button type="button" size="sm" onClick={onClose} className="shrink-0">
            Got it
          </Button>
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
                <PlainCard icon={Icon} title={title} desc={desc} />
              </div>
            );
          }

          return (
            <div key={title} className={itemWidth}>
              <button
                type="button"
                onClick={() => setActiveId(detailId)}
                className="group flex h-full w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/25 hover:shadow-[0_20px_40px_-28px_rgba(6,43,70,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2 md:p-5"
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
