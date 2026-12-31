import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { SPOTLIGHT_SERVICES } from "./productsServicesData";

const ENQUIRE_LINK =
  "inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-(--brand-navy) transition-colors duration-200 hover:border-(--brand-navy) hover:bg-(--brand-navy) hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 motion-reduce:transition-none sm:w-auto";

const SpotlightSection = () => (
  <section aria-labelledby="spotlight-heading">
    <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mb-8">
      <h2
        id="spotlight-heading"
        className="min-w-0 wrap-break-word text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl md:text-3xl"
      >
        Our <span className="text-(--brand-teal-deep)">Spotlight</span> Services
      </h2>
      <span aria-hidden="true" className="hidden h-px flex-1 bg-slate-200 sm:block" />
    </div>

    <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
      {SPOTLIGHT_SERVICES.map((item, index) => {
        const Icon = item.icon;
        return (
          <article
            key={item.title}
            className="group flex min-w-0 flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-(--shadow-xs) transition-all duration-200 hover:border-(--brand-teal)/60 hover:shadow-(--shadow-sm) motion-reduce:transition-none sm:rounded-3xl sm:p-6 md:last:col-span-2 lg:p-7 lg:last:col-span-1"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--brand-navy) text-(--brand-yellow) shadow-xs sm:h-11 sm:w-11">
                <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-xs font-bold tracking-[0.2em] text-slate-300"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mt-4 wrap-break-word text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl md:text-2xl">
              <Link
                to={item.href}
                className="rounded-sm underline-offset-4 transition-colors duration-200 group-hover:text-(--brand-teal-deep) group-hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                {item.title}
              </Link>
            </h3>
            <p className="mt-1 text-sm font-semibold text-(--brand-navy)">{item.tagline}</p>
            <p className="mt-3 wrap-break-word text-sm leading-7 text-slate-600">{item.desc}</p>

            <ul className="mt-4 flex-1 space-y-2">
              {item.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 wrap-break-word text-sm leading-6 text-slate-600"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-(--brand-teal-deep)"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 sm:mt-6">
              <Link to={item.href} className={ENQUIRE_LINK}>
                {item.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);

export default SpotlightSection;
