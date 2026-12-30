import { ADVERTISE_BANNER_SIZES_IMAGE, BANNER_WEIGHT_GROUPS } from "./advertiseData";

const SECTION_HEADING =
  "wrap-break-word text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl md:text-3xl";

const BannerSpecsSection = () => (
  <section aria-labelledby="banner-specs-heading" className="border-t border-slate-200 pt-8 sm:pt-10 md:pt-14">
    <div className="mb-5 flex flex-col gap-1.5 sm:mb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
      <h2 id="banner-specs-heading" className={SECTION_HEADING}>
        Banner specifications
      </h2>
      <p className="text-xs text-slate-500 sm:text-sm">Size &amp; weight, all in 72 dpi.</p>
    </div>

    <figure className="mb-5 sm:mb-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-(--surface-muted) p-2 shadow-(--shadow-xs) sm:rounded-3xl sm:p-4">
        <img
          src={ADVERTISE_BANNER_SIZES_IMAGE}
          alt="Banner ads mocked up in the eight standard sizes, from 728 x 90 to 120 x 60 pixels"
          width={1536}
          height={1024}
          loading="lazy"
          className="aspect-3/2 w-full rounded-xl border border-slate-200 bg-white object-contain sm:rounded-2xl"
        />
      </div>
      <figcaption className="mt-2.5 text-xs leading-5 text-slate-500 sm:mt-3">
        Our standard banner sizes, shown to relative scale.
      </figcaption>
    </figure>

    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {BANNER_WEIGHT_GROUPS.map((group) => (
        <div
          key={group.weightKb}
          className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-(--shadow-xs) sm:p-5 sm:last:col-span-2 lg:last:col-span-1"
        >
          <dt className="flex items-baseline gap-2">
            <span className="rounded-lg bg-(--brand-navy-14) px-2.5 py-1 text-sm font-bold tabular-nums text-(--brand-navy)">
              {group.weightKb} KB
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
              max
            </span>
          </dt>
          <dd className="mt-3.5 flex flex-wrap gap-2 sm:mt-4">
            {group.sizes.map((size) => (
              <span
                key={`${size.width}x${size.height}`}
                className="whitespace-nowrap rounded-lg border border-slate-200 bg-(--surface-muted) px-2.5 py-1.5 text-xs font-semibold tabular-nums text-slate-700"
              >
                {size.width} × {size.height} px
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default BannerSpecsSection;
