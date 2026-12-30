import { ChevronDown } from "lucide-react";
import { FAQ_GROUPS } from "../../constants/faqs";

interface FaqSectionSelectProps {
  active: string;
  onSelect: (id: string) => void;
}

/** Phones and tablets: compact sticky dropdown to jump between FAQ sections. */
const FaqSectionSelect = ({ active, onSelect }: FaqSectionSelectProps) => (
  <div
    id="faq-section-jump"
    className="sticky top-(--header-h) z-(--z-sticky) -mx-6 mt-5 border-y border-slate-200/80 bg-white/95 px-6 py-2.5 backdrop-blur md:-mx-8 md:px-8 lg:hidden"
  >
    <label htmlFor="faq-section-select" className="sr-only">
      Jump to FAQ section
    </label>
    <div className="relative">
      <select
        id="faq-section-select"
        value={active}
        onChange={(event) => onSelect(event.target.value)}
        className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-10 text-[13px] font-bold text-slate-700 transition-colors hover:border-(--brand-teal) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2"
      >
        {FAQ_GROUPS.map((group) => (
          <option key={group.id} value={group.id}>
            {group.title}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        size={16}
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
      />
    </div>
  </div>
);

export default FaqSectionSelect;
