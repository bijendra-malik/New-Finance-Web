import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { LOAN_RANGE_PRODUCTS } from "./productsServicesData";

const LoanRangeSection = () => (
  <section
    aria-labelledby="other-products-heading"
    className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-(--surface-muted) p-4 sm:rounded-3xl sm:p-6 md:p-8 lg:p-10"
  >
    {/* Decorative accent line */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-(--brand-navy) via-(--brand-teal) to-(--brand-yellow)"
    />

    <div className="mb-5 flex flex-col gap-3 sm:mb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-8 lg:mb-8">
      <div className="min-w-0">
        <div className="mb-2 inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-(--brand-teal)"
          />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-(--brand-teal-deep)">
            {LOAN_RANGE_PRODUCTS.length} Products
          </span>
        </div>
        <h2
          id="other-products-heading"
          className="wrap-break-word text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl md:text-3xl"
        >
          Explore Our Full{" "}
          <span className="text-(--brand-teal-deep)">Product Range</span>
        </h2>
      </div>
    </div>

    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 lg:gap-4">
      {LOAN_RANGE_PRODUCTS.map((product, index) => (
        <li key={product.key} className="h-full min-w-0">
          <Link
            to={product.href}
            className="group relative flex h-full min-w-0 items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-3.5 py-3 shadow-(--shadow-xs) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--brand-teal) hover:shadow-(--shadow-sm) active:translate-y-0 active:scale-[0.99] active:bg-(--surface-tint) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:gap-3.5 sm:rounded-2xl sm:px-4 sm:py-3.5 md:px-5 md:py-4"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--surface-tint) font-mono text-[11px] font-extrabold text-(--brand-navy) transition-colors duration-200 group-hover:bg-(--brand-navy) group-hover:text-(--brand-yellow) sm:h-9 sm:w-9 sm:rounded-xl sm:text-xs"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="min-w-0 flex-1 wrap-break-word text-[13px] font-bold leading-snug text-slate-800 transition-colors duration-200 group-hover:text-(--brand-navy) sm:text-sm">
              {product.label}
            </span>

            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-all duration-200 group-hover:bg-(--brand-teal-14) group-hover:text-(--brand-teal-deep)"
            >
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                strokeWidth={2.2}
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default LoanRangeSection;
