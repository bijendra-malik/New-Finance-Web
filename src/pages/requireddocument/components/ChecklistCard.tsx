import { Check } from "lucide-react";
import type { DocSection } from "../documents/types";

interface Props {
  section: DocSection;
  index: number;
}

const ChecklistCard = ({ section, index }: Props) => {
  const dense = section.docs.length > 4;

  return (
    <article
      id={`doc-${section.id}`}
      aria-labelledby={`doc-${section.id}-title`}
      className="scroll-mt-[calc(var(--header-h)+1.5rem)] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)]"
    >
      <header className="flex items-center gap-2.5 border-b border-slate-200/70 bg-slate-50/70 px-3 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-xl bg-(--brand-navy)/8 text-[11px] font-extrabold tracking-wide text-(--brand-navy) sm:size-9 sm:text-xs"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3
          id={`doc-${section.id}-title`}
          className="min-w-0 flex-1 text-sm font-bold leading-snug text-slate-900 sm:text-base"
        >
          {section.title}
        </h3>
        <span className="shrink-0 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600 sm:px-2.5 sm:py-1 sm:text-[11px]">
          {section.docs.length} {section.docs.length === 1 ? "doc" : "docs"}
        </span>
      </header>

      <ul className={`grid gap-1 px-2 py-2 sm:px-3 sm:py-3 ${dense ? "xl:grid-cols-2 xl:gap-x-3" : ""}`}>
        {section.docs.map((doc, docIndex) => (
          <li
            key={`${doc.name}-${docIndex}`}
            className="flex items-start gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-slate-50/80"
          >
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-(--brand-teal)/15 text-(--brand-teal-deep)"
            >
              <Check size={13} strokeWidth={3} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-relaxed text-slate-800">{doc.name}</p>
              {doc.note ? (
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{doc.note}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
};

export default ChecklistCard;
