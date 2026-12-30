import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { OFFICE } from "./contactData";

const ContactOfficeSection = () => (
  <section
    aria-labelledby="office-heading"
    className="mt-8 overflow-hidden rounded-2xl border border-(--border-subtle) bg-white shadow-sm"
  >
    <div className="border-b border-(--border-subtle) bg-(--surface-muted) px-4 py-4 sm:px-6 sm:py-5 md:px-8">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-(--brand-navy)">
        Our Office
      </p>
      <h2 id="office-heading" className="mt-1 text-lg font-bold text-(--text-strong) md:text-xl">
        {OFFICE.name}
      </h2>
    </div>

    <div className="grid lg:grid-cols-5">
      <div className="flex flex-col justify-center gap-5 p-4 sm:p-6 md:p-8 lg:col-span-2">
        <div className="flex items-start gap-3.5">
          <span
            className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--surface-tint) text-(--brand-teal-deep) ring-1 ring-inset ring-(--brand-teal-26)"
            aria-hidden="true"
          >
            <MapPin className="h-5 w-5" />
          </span>
          <address className="min-w-0 not-italic text-[13px] leading-6 text-(--text-body) sm:text-sm sm:leading-7">
            {OFFICE.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>

        <div className="flex flex-col items-start gap-3">
          <a
            href={OFFICE.phone.href}
            className="inline-flex w-fit items-center gap-2.5 rounded-xl border border-(--brand-teal-26) bg-(--surface-tint) px-4 py-2.5 text-sm font-bold text-(--brand-navy) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--brand-teal) hover:bg-(--brand-teal-20) active:translate-y-0 active:scale-[0.98] active:bg-(--brand-teal-26) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-33) motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
          >
            <Phone className="h-4 w-4 shrink-0 text-(--brand-teal-deep)" aria-hidden="true" />
            Call {OFFICE.phone.label}
          </a>

          <a
            href={OFFICE.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-1.5 rounded-sm text-[13px] font-bold text-(--brand-teal-deep) transition-colors hover:text-(--brand-navy) hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-33)"
          >
            Get directions on Google Maps
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="min-w-0 border-t border-(--border-subtle) p-3 sm:p-4 lg:col-span-3 lg:border-l lg:border-t-0 lg:p-5">
        <iframe
          src={OFFICE.mapEmbedUrl}
          title="Indexia Finserve Pvt. Ltd., Naraina Vihar, New Delhi on Google Maps"
          className="h-64 w-full rounded-xl border-0 bg-(--surface-muted) sm:h-72 lg:h-full lg:min-h-72"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  </section>
);

export default ContactOfficeSection;
