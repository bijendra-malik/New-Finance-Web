import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const PRIMARY_CTA =
  "inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-(--brand-yellow) px-6 py-3 text-sm font-extrabold text-(--brand-navy) shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-(--brand-navy) active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:w-auto";

const SECONDARY_CTA =
  "inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-white/35 px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0 active:scale-[0.98] active:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-(--brand-navy) motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:w-auto";

const ResearchCta = () => (
  <section
    aria-labelledby="group-website"
    className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-(--brand-navy-deep) via-(--brand-navy) to-(--brand-dark) text-white"
  >
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-(--brand-yellow) via-(--brand-teal) to-transparent"
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-(--brand-teal) opacity-20 blur-3xl"
    />
    <div className="relative flex flex-col gap-6 px-4 py-7 sm:gap-7 sm:px-8 sm:py-10 md:flex-row md:items-center md:justify-between md:gap-10">
      <div className="min-w-0 max-w-2xl">
        <h2
          id="group-website"
          className="wrap-break-word text-xl font-extrabold leading-snug tracking-tight sm:text-2xl md:text-3xl"
        >
          Visit Our Group Website:{" "}
          <a
            href="https://www.indexiagroup.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="wrap-break-word text-(--brand-yellow) underline decoration-(--brand-yellow)/50 decoration-2 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            www.indexiagroup.com
          </a>
        </h2>
      </div>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3 md:shrink-0">
        <Link to="/products-services" className={PRIMARY_CTA}>
          Explore Product &amp; Services
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link to="/contact" className={SECONDARY_CTA}>
          Contact Us
        </Link>
      </div>
    </div>
  </section>
);

export default ResearchCta;
