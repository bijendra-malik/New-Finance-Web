import { useId, useState } from "react";
import { ArrowUpRight, ChevronDown, type LucideIcon } from "lucide-react";

export const IconBadge = ({
  icon: Icon,
  size = "md",
}: {
  icon: LucideIcon;
  size?: "sm" | "md" | "lg";
}) => {
  const box = size === "lg" ? "size-12" : size === "sm" ? "size-9" : "size-11";
  const glyph = size === "lg" ? 24 : size === "sm" ? 18 : 21;

  return (
    <span
      className={`grid ${box} shrink-0 place-items-center rounded-xl text-white shadow-xs`}
      style={{ background: "linear-gradient(135deg, var(--brand-navy), var(--brand-teal))" }}
    >
      <Icon size={glyph} strokeWidth={1.9} aria-hidden="true" />
    </span>
  );
};

/** Shared surface for clickable action cards (apply, eligibility, tools). */
export const actionCardClass =
  "group relative flex min-h-36 h-full w-full cursor-pointer flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-[0_16px_38px_-30px_rgba(6,43,70,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/25 hover:shadow-[0_22px_44px_-30px_rgba(6,43,70,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2";

export const ActionCardBody = ({
  icon,
  title,
  description,
  label,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  label: string;
}) => (
  <>
    <span className="flex w-full items-start justify-between gap-3">
      <IconBadge icon={icon} size="lg" />
      <ArrowUpRight
        size={20}
        className="shrink-0 text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--brand-navy)"
        aria-hidden="true"
      />
    </span>
    <span className="block min-w-0">
      <span className="block text-base font-bold leading-snug text-slate-900">{title}</span>
      <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">{description}</span>
    </span>
    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-(--brand-navy)">
      {label}
      <ArrowUpRight size={13} strokeWidth={2.4} aria-hidden="true" />
    </span>
  </>
);

/** White detail card with an icon badge, a bold title and a short description. */
export const DetailCard = ({
  icon,
  title,
  desc,
  dense = false,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
  dense?: boolean;
}) => (
  <div className={`group flex h-full w-full items-center rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/25 hover:shadow-[0_20px_40px_-28px_rgba(6,43,70,0.45)] ${dense ? "gap-3 p-4" : "gap-3.5 p-4 md:p-5"}`}>
    <IconBadge icon={icon} size={dense ? "sm" : "md"} />
    <div className="min-w-0 flex-1">
      <p className="text-sm font-bold leading-snug text-slate-900 md:text-[15px]">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
    </div>
  </div>
);

/** Compact card used for the “cards” block (icons are assigned in order). */
export const PlainCard = ({
  icon,
  title,
  desc,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
}) => (
  <div className="group flex h-full w-full items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/25 hover:shadow-[0_20px_40px_-28px_rgba(6,43,70,0.45)] md:p-5">
    <IconBadge icon={icon} size="sm" />
    <div className="min-w-0 flex-1">
      <p className="text-sm font-bold leading-snug text-slate-900 md:text-[15px]">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
    </div>
  </div>
);

export const FaqAccordion = ({ items }: { items: readonly (readonly [string, string])[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)]">
      {items.map(([question, answer], index) => {
        const open = openIndex === index;
        const answerId = `${baseId}-answer-${index}`;

        return (
          <div key={question} className={open ? "bg-sky-50/60" : "bg-white"}>
            <h3>
              <button
                type="button"
                id={`${baseId}-question-${index}`}
                aria-expanded={open}
                aria-controls={answerId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-4 text-left transition-colors hover:bg-sky-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-navy) sm:gap-4 sm:px-5 md:py-5"
              >
                <span
                  aria-hidden="true"
                  className={`grid size-7 shrink-0 place-items-center rounded-lg text-[11px] font-extrabold tabular-nums transition-colors duration-300 sm:size-8 ${open ? "text-white" : "bg-slate-100 text-slate-500"}`}
                  style={open ? { background: "linear-gradient(135deg, var(--brand-navy), var(--brand-teal))" } : undefined}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`min-w-0 flex-1 text-sm font-semibold leading-snug md:text-[15px] ${open ? "text-(--brand-navy)" : "text-slate-800"}`}>
                  {question}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-6 shrink-0 place-items-center rounded-full transition-all duration-300 sm:size-7 ${open ? "bg-(--brand-navy) text-white" : "bg-slate-100 text-slate-500"}`}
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
                <div className="px-3.5 pb-5 sm:px-5 sm:pb-6 sm:pl-16">
                  <div className="border-l-2 border-(--brand-teal)/40 pl-3.5 sm:pl-4">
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
