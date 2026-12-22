import { useId, useState } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";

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
      className={`grid ${box} shrink-0 place-items-center rounded-xl text-white shadow-sm`}
      style={{ background: "linear-gradient(135deg, var(--brand-navy), var(--brand-teal))" }}
    >
      <Icon size={glyph} strokeWidth={1.9} aria-hidden="true" />
    </span>
  );
};

/** White detail card with an icon badge, a bold title and a short description. */
export const DetailCard = ({
  icon,
  title,
  desc,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
}) => (
  <div className="group flex h-full items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_28px_-24px_rgba(6,43,70,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/30 hover:shadow-[0_18px_36px_-24px_rgba(6,43,70,0.55)] md:p-5">
    <IconBadge icon={icon} />
    <div className="min-w-0">
      <p className="text-sm font-bold leading-snug text-slate-900 md:text-[15px]">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
    </div>
  </div>
);

/** Pale tinted card used for the “cards” block (no icon data, so icons are assigned in order). */
export const PlainCard = ({
  icon,
  title,
  desc,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
}) => (
  <div
    className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-linear-to-br from-white to-sky-50/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-navy)/30 hover:shadow-[0_18px_36px_-26px_rgba(6,43,70,0.55)]"
  >
    <IconBadge icon={icon} size="sm" />
    <p className="mt-3 text-sm font-bold leading-snug text-slate-900 md:text-[15px]">{title}</p>
    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
  </div>
);

export const FaqAccordion = ({ items }: { items: readonly (readonly [string, string])[] }) => {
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

