import { ListChecks, Zap } from "lucide-react";
import Button from "../../../components/ui/Button";
import type { DocSection } from "../documents/types";

interface Props {
  sections: DocSection[];
  totalDocs: number;
  onApply: () => void;
}

/** Sticky desktop aside with section links and the Apply Now button. */
const ChecklistOverview = ({ sections, totalDocs, onApply }: Props) => (
  <aside className="hidden lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:block">
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)] overscroll-contain sm:p-5 lg:max-h-[calc(100dvh-var(--header-h)-3rem)] lg:overflow-y-auto">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-(--brand-teal)/15 text-(--brand-teal-deep)"
        >
          <ListChecks size={16} strokeWidth={2.2} />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-900">Checklist overview</p>
          <p className="text-xs text-slate-500">
            {sections.length} sections · {totalDocs} documents
          </p>
        </div>
      </div>

      <nav aria-label="Document sections" className="mt-4 flex flex-col gap-1">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#doc-${section.id}`}
            title={section.title}
            className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-(--brand-navy)"
          >
            <span className="min-w-0 flex-1 truncate">{section.title}</span>
            <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-500">
              {section.docs.length}
            </span>
          </a>
        ))}
      </nav>

      <div className="mt-5 border-t border-slate-200/80 pt-4">
        <Button type="button" variant="teal" fullWidth onClick={onApply}>
          <Zap size={16} strokeWidth={2.4} aria-hidden="true" />
          Apply Now
        </Button>
      </div>
    </div>
  </aside>
);

export default ChecklistOverview;
