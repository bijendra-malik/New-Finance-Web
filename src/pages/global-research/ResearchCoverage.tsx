import ResearchHeading from "./ResearchHeading";
import { RESEARCH_PUBLICATIONS } from "./globalResearchData";

const ResearchCoverage = () => (
  <section aria-labelledby="our-coverage" className="border-t border-slate-200 pt-8 sm:pt-10 md:pt-14">
    <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
      <ResearchHeading id="our-coverage">Our coverage</ResearchHeading>
      <p className="max-w-xl wrap-break-word text-sm leading-7 text-slate-600 md:text-right md:text-[15px]">
        Our comprehensive range of publications includes reports on:
      </p>
    </div>

    <ul className="mt-6 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:mt-8 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
      {RESEARCH_PUBLICATIONS.map(({ label, icon: Icon }) => (
        <li
          key={label}
          className="h-full min-w-0 min-[380px]:last:col-span-2 md:last:col-span-2 xl:last:col-span-1"
        >
          <article className="group flex h-full min-w-0 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-(--surface-muted) px-3 py-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-(--brand-navy)/25 hover:bg-white hover:shadow-(--shadow-sm) motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:gap-4 sm:px-4 sm:py-6">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-(--brand-navy) ring-1 ring-slate-200 transition-colors duration-200 group-hover:bg-(--brand-navy) group-hover:text-(--brand-yellow) group-hover:ring-(--brand-navy) motion-reduce:transition-none sm:h-14 sm:w-14">
              <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} aria-hidden="true" />
            </span>
            <h3 className="wrap-break-word text-[13px] font-bold leading-snug text-slate-900 sm:text-sm md:text-[15px]">
              {label}
            </h3>
          </article>
        </li>
      ))}
    </ul>
  </section>
);

export default ResearchCoverage;
