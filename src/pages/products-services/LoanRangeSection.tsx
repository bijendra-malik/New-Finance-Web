import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { LOAN_ROUTES } from "../../constants/routes";
import { OTHER_LOAN_PRODUCTS } from "./productsServicesData";

const LoanRangeSection = () => (
  <section aria-labelledby="other-products-heading" className="border-t border-slate-200 pt-8 sm:pt-10 md:pt-14">
    <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
      <h2
        id="other-products-heading"
        className="wrap-break-word text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl md:text-3xl"
      >
        Explore our full loan range
      </h2>
      <p className="max-w-md wrap-break-word text-sm leading-6 text-slate-500 sm:text-right">
        Retail to corporate — 15+ products with approvals within 48 hours.
      </p>
    </div>

    <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
      {OTHER_LOAN_PRODUCTS.map((key) => {
        const product = LOAN_ROUTES[key];
        return (
          <li key={key} className="h-full">
            <Link
              to={product.detail}
              className="group flex h-full items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-3.5 py-3 text-sm font-semibold text-slate-700 shadow-(--shadow-xs) transition-colors duration-200 hover:border-(--brand-teal)/60 hover:bg-(--surface-muted) hover:text-(--brand-navy) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 motion-reduce:transition-none sm:px-4 sm:py-3.5"
            >
              <span className="min-w-0 wrap-break-word">{product.label}</span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-(--brand-teal) transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                strokeWidth={2.4}
                aria-hidden="true"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  </section>
);

export default LoanRangeSection;
