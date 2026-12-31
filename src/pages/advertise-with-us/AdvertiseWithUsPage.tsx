import PageBanner from "../../components/common/PageBanner";
import SectionEyebrow from "../../components/common/SectionEyebrow";
import useSEO from "../../hooks/useSEO";
import BannerSpecsSection from "./BannerSpecsSection";
import {
  ADVERTISE_INTRO_PARAGRAPHS,
  ADVERTISE_OPTIONS,
  ADVERTISE_START_IMAGE,
} from "./advertiseData";

const SECTION_HEADING =
  "wrap-break-word text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl md:text-3xl";

const AdvertiseWithUsPage = () => {
  useSEO({
    title: "Advertise With Us",
    description:
      "Promote your products and services on IndexiaFinance.com and reach a wide prospective audience at an effective cost. Text and banner ad options with standard banner specifications.",
    path: "/advertise-with-us",
  });

  return (
    <>
      <PageBanner
        breadcrumb="Advertise With Us"
        title="Let's Join Hands and"
        highlight="Advertise With Us"
        tagline="Now, Right Bank Will Come at Your Doorstep"
      />

      <main className="bg-white">
        <div className="mx-auto max-w-6xl space-y-8 px-(--container-pad) py-8 sm:space-y-12 sm:py-12 md:space-y-16 md:py-16 lg:space-y-20 lg:py-20">
          {/* Intro */}
          <section
            aria-labelledby="advertise-intro-heading"
            className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12"
          >
            <div className="min-w-0">
              <SectionEyebrow>Advertise</SectionEyebrow>
              <h2
                id="advertise-intro-heading"
                className="mt-3 wrap-break-word text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-4xl"
              >
                Reach the Right Audience at the Right Cost
              </h2>
              <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-(--brand-teal) sm:mt-5" />
              <div className="mt-5 space-y-4 sm:mt-6">
                {ADVERTISE_INTRO_PARAGRAPHS.map((para, index) => (
                  <p
                    key={para.slice(0, 24)}
                    className={
                      index === 0
                        ? "wrap-break-word text-sm leading-7 text-slate-700 sm:text-base sm:leading-8"
                        : "wrap-break-word text-sm leading-7 text-slate-600 md:text-[15px]"
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <figure className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none [@media(min-width:1024px)_and_(min-height:620px)]:sticky [@media(min-width:1024px)_and_(min-height:620px)]:top-[calc(var(--header-h)+1.5rem)]">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-(--surface-muted) p-2 shadow-(--shadow-xs) sm:rounded-3xl sm:p-4">
                <img
                  src={ADVERTISE_START_IMAGE}
                  alt="A phone showing the Indexia Finance site, with the message: place your ad on this site"
                  width={1254}
                  height={1254}
                  loading="lazy"
                  className="aspect-square w-full rounded-xl object-cover sm:rounded-2xl"
                />
              </div>
              <figcaption className="mt-2.5 text-center text-xs leading-5 text-slate-500 lg:mt-3 lg:text-left">
                Your ad in front of a finance-focused audience.
              </figcaption>
            </figure>
          </section>

          {/* Ad options */}
          <section aria-labelledby="ad-options-heading" className="border-t border-slate-200 pt-8 sm:pt-10 md:pt-14">
            <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mb-7">
              <h2 id="ad-options-heading" className={`${SECTION_HEADING} min-w-0`}>
                Ad Options on{" "}
                <span className="wrap-anywhere text-(--brand-teal-deep)">IndexiaFinance.com</span>
              </h2>
              <span aria-hidden="true" className="hidden h-px flex-1 bg-slate-200 sm:block" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
              {ADVERTISE_OPTIONS.map((option) => {
                const Icon = option.icon;
                return (
                  <article
                    key={option.title}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-(--shadow-xs) transition-all duration-200 hover:-translate-y-1 hover:border-(--brand-teal)/50 hover:shadow-(--shadow-sm) motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:rounded-3xl"
                  >
                    <div className="bg-(--surface-muted) p-2.5 sm:p-5">
                      <img
                        src={option.image}
                        alt={option.alt}
                        loading="lazy"
                        className="aspect-video w-full rounded-xl bg-white object-contain ring-1 ring-slate-200/80 sm:rounded-2xl"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4 sm:p-6">
                      <div className="mb-3 flex items-center gap-3 sm:mb-3.5">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--brand-navy) text-(--brand-yellow) shadow-xs sm:h-11 sm:w-11"
                        >
                          <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                        </span>
                        <h3 className="min-w-0 wrap-break-word text-base font-bold text-slate-900 sm:text-lg">{option.title}</h3>
                      </div>
                      <p className="wrap-break-word text-sm leading-7 text-slate-600">{option.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <BannerSpecsSection />
        </div>
      </main>
    </>
  );
};

export default AdvertiseWithUsPage;
