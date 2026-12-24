import { useNavigate } from "react-router-dom";
import { ChevronDown, Layers } from "lucide-react";

interface Props {
  currentSlug: string;
  options: readonly { slug: string; label: string }[];
}

/** Product select shown in the hero panel. Changing it opens that product's page. */
const ProductSwitcher = ({ currentSlug, options }: Props) => {
  const navigate = useNavigate();

  return (
    <div className="text-left">
      <label
        htmlFor="doc-product-select"
        className="flex items-center gap-1.5 px-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-100/80"
      >
        <Layers size={12} strokeWidth={2.4} aria-hidden="true" className="text-(--brand-teal)" />
        Change product
      </label>
      <div className="group relative mt-1.5">
        <select
          id="doc-product-select"
          value={currentSlug}
          onChange={(event) => navigate(`/requireddocument/${event.target.value}`)}
          className="min-h-11 w-full cursor-pointer appearance-none rounded-xl border border-white/20 bg-white/10 py-2.5 pl-3 pr-9 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-200 hover:border-(--brand-teal)/70 hover:bg-white/15 focus:border-(--brand-teal) focus:bg-slate-900/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 sm:pl-3.5 sm:pr-10 sm:text-sm"
        >
          {options.map((option) => (
            <option key={option.slug} value={option.slug} className="bg-slate-900 text-white">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          strokeWidth={2.6}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--brand-yellow) transition-transform duration-200 group-focus-within:rotate-180 sm:right-3.5"
        />
      </div>
    </div>
  );
};

export default ProductSwitcher;
