import { GalleryHorizontal, Type } from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import SectionEyebrow from "../components/common/SectionEyebrow";
import useSEO from "../hooks/useSEO";
import startingImage from "../assets/advertise-with-us/starting-img.webp";
import textAdsImage from "../assets/advertise-with-us/text-ads.webp";
import bannerAdsImage from "../assets/advertise-with-us/banner-ads.webp";
import bannerSizesImage from "../assets/advertise-with-us/banner-specifications.webp";

const INTRO_PARAGRAPHS = [
  "More than 4 Billion people of the world use the internet to stay connected and informed. Since the early 1990's there has been an exponential increase in the growth of online advertising, which has evolved into a standard for any size organisation whether small or large.",
  "Indexiafinance.com offers a medium to target and obtain website traffic for your products to deliver a marketing message to the right customers. Indexiafinance.com is geared toward defining markets through unique and useful applications so that you can expand your reach by finding new clients for your products the smart, easy and cost effective method.",
  "Indexiafinance.com has a very large viewership per day due to its high-quality content and extremely focussed Financial Product Range that lets you target the right audiences with greater precision and scale than ever before. Whether it's building awareness of your business or launching a new product, Indexiafinance.com can help you reach people that matter to you. Leverage the power of the internet and use it to increase awareness of your products.",
  "Promote your products and services using IndexiaFinance.com and get your message out to a wide prospective audience at an effective cost.",
];

const AD_OPTIONS = [
  {
    title: "Text Ads",
    icon: Type,
    image: textAdsImage,
    alt: "Illustration of a text ad headline and call to action in an Indexia Finance browser window",
    desc: "Let IndexiaFinance.com make money for you. Place a text Ad. Text ads are the most basic type of ad on the Internet. It usually allows a headline, some text, and a call to action with a URL.",
  },
  {
    title: "Banner Ads",
    icon: GalleryHorizontal,
    image: bannerAdsImage,
    alt: "Banner ads from the 1990s to today, how rich media beats plain text links, and why banners work",
    desc: "Banner ads have been around since the start of Internet time. They are basically like text ads, except that they use pictures and rich media to get the point across. If you are looking for an effective way to advertise your website, a banner ad is far more effective. They have to be in a standard size.",
  },
];

const BANNER_SPECS: { width: number; height: number; weightKb: number }[] = [
  { width: 728, height: 90, weightKb: 35 },
  { width: 300, height: 250, weightKb: 35 },
  { width: 250, height: 250, weightKb: 35 },
  { width: 120, height: 240, weightKb: 30 },
  { width: 180, height: 150, weightKb: 20 },
  { width: 125, height: 125, weightKb: 20 },
  { width: 120, height: 90, weightKb: 20 },
  { width: 120, height: 60, weightKb: 20 },
];

const BANNER_WEIGHT_GROUPS = BANNER_SPECS.reduce<
  { weightKb: number; sizes: { width: number; height: number }[] }[]
>((groups, { width, height, weightKb }) => {
  const group = groups.find((entry) => entry.weightKb === weightKb);
  if (group) group.sizes.push({ width, height });
  else groups.push({ weightKb, sizes: [{ width, height }] });
  return groups;
}, []);

const SECTION_HEADING =
  "text-2xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-3xl";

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
        tagline="Now, Right Bank will come at your doorstep"
      />

      <main className="bg-white">
        <div className="mx-auto max-w-6xl space-y-12 px-(--container-pad) py-10 sm:space-y-16 sm:py-14 md:space-y-20 md:py-20">
          {/* Intro */}
          <section
            aria-labelledby="advertise-intro-heading"
            className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12"
          >
            <div className="min-w-0">
              <SectionEyebrow>Advertise</SectionEyebrow>
              <h2
                id="advertise-intro-heading"
                className="mt-3 wrap-break-word text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-4xl"
              >
                Reach the right audience at the right cost
              </h2>
              <span aria-hidden="true" className="mt-5 block h-1 w-12 rounded-full bg-(--brand-teal)" />
              <div className="mt-6 space-y-4">
                {INTRO_PARAGRAPHS.map((para, index) => (
                  <p
                    key={para.slice(0, 24)}
                    className={
                      index === 0
                        ? "text-base leading-8 text-slate-700"
                        : "text-sm leading-7 text-slate-600 md:text-[15px]"
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <figure className="[@media(min-width:1024px)_and_(min-height:620px)]:sticky [@media(min-width:1024px)_and_(min-height:620px)]:top-[calc(var(--header-h)+1.5rem)]">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-(--surface-muted) p-3 shadow-(--shadow-xs) sm:p-4">
                <img
                  src={startingImage}
                  alt="A phone showing the Indexia Finance site, with the message: place your ad on this site"
                  width={1254}
                  height={1254}
                  loading="lazy"
                  className="w-full rounded-2xl object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-5 text-slate-500">
                Your ad in front of a finance-focused audience.
              </figcaption>
            </figure>
          </section>

          {/* Ad options */}
          <section aria-labelledby="ad-options-heading" className="border-t border-slate-200 pt-10 md:pt-14">
            <div className="mb-7 flex items-center gap-4">
              <h2 id="ad-options-heading" className={SECTION_HEADING}>
                Ad options on <span className="text-(--brand-teal-deep)">IndexiaFinance.com</span>
              </h2>
              <span aria-hidden="true" className="hidden h-px flex-1 bg-slate-200 sm:block" />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {AD_OPTIONS.map((option) => {
                const Icon = option.icon;
                return (
                  <article
                    key={option.title}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-(--shadow-xs) transition-all duration-200 hover:-translate-y-1 hover:border-(--brand-teal)/50 hover:shadow-(--shadow-sm) motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <div className="bg-(--surface-muted) p-4 sm:p-5">
                      <img
                        src={option.image}
                        alt={option.alt}
                        loading="lazy"
                        className="aspect-video w-full rounded-2xl bg-white object-contain ring-1 ring-slate-200/80"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="mb-3.5 flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--brand-navy) text-(--brand-yellow) shadow-xs"
                        >
                          <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                        </span>
                        <h3 className="text-lg font-bold text-slate-900">{option.title}</h3>
                      </div>
                      <p className="text-sm leading-7 text-slate-600">{option.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Banner specifications */}
          <section aria-labelledby="banner-specs-heading" className="border-t border-slate-200 pt-10 md:pt-14">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <h2 id="banner-specs-heading" className={SECTION_HEADING}>
                Banner specifications
              </h2>
              <p className="text-sm text-slate-500">Size &amp; weight, all in 72 dpi.</p>
            </div>

            <figure className="mb-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-(--surface-muted) p-3 shadow-(--shadow-xs) sm:p-4">
                <img
                  src={bannerSizesImage}
                  alt="Banner ads mocked up in the eight standard sizes, from 728 x 90 to 120 x 60 pixels"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  className="w-full rounded-2xl border border-slate-200 bg-white object-contain"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-5 text-slate-500">
                Our standard banner sizes, shown to relative scale.
              </figcaption>
            </figure>

            <dl className="grid gap-4 md:grid-cols-3">
              {BANNER_WEIGHT_GROUPS.map((group) => (
                <div
                  key={group.weightKb}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-(--shadow-xs)"
                >
                  <dt className="flex items-baseline gap-2">
                    <span className="rounded-lg bg-(--brand-navy-14) px-2.5 py-1 text-sm font-bold tabular-nums text-(--brand-navy)">
                      {group.weightKb} KB
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                      max
                    </span>
                  </dt>
                  <dd className="mt-4 flex flex-wrap gap-2">
                    {group.sizes.map((size) => (
                      <span
                        key={`${size.width}x${size.height}`}
                        className="rounded-lg border border-slate-200 bg-(--surface-muted) px-2.5 py-1.5 text-xs font-semibold tabular-nums text-slate-700"
                      >
                        {size.width} × {size.height} px
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

        </div>
      </main>
    </>
  );
};

export default AdvertiseWithUsPage;
