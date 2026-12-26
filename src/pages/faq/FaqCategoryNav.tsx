import { FAQ_GROUPS } from "../../constants/faqs";
import { faqSectionId } from "./useFaqNavigation";

const CATEGORIES = FAQ_GROUPS.map((group) => ({
  id: group.id,
  title: group.title,
  count: group.items.length,
}));

interface FaqCategoryNavProps {
  active: string;
  onSelect: (id: string) => void;
}

/** Desktop section links; shown in the left rail on large screens only. */
const FaqCategoryNav = ({ active, onSelect }: FaqCategoryNavProps) => (
  <ul className="flex flex-col gap-1.5">
    {CATEGORIES.map((category) => {
      const selected = active === category.id;
      return (
        <li key={category.id}>
          <a
            href={`#${faqSectionId(category.id)}`}
            aria-label={`${category.title}, ${category.count} questions`}
            aria-current={selected ? "location" : undefined}
            onClick={(event) => {
              event.preventDefault();
              onSelect(category.id);
            }}
            className={`inline-flex w-full cursor-pointer items-center justify-between gap-3 whitespace-nowrap rounded-xl border px-3.5 py-2.5 text-[13px] font-bold transition-all ${selected
              ? "border-(--brand-navy) bg-(--brand-navy) text-white shadow-[0_4px_12px_rgba(6,106,156,0.22)]"
              : "border-slate-200 bg-white text-slate-600 hover:border-(--brand-teal) hover:bg-(--brand-teal-14) hover:text-(--brand-navy)"
              }`}
          >
            <span>{category.title}</span>
            <span
              aria-hidden="true"
              className={`inline-flex min-w-6 shrink-0 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums ${selected ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                }`}
            >
              {category.count}
            </span>
          </a>
        </li>
      );
    })}
  </ul>
);

export default FaqCategoryNav;
