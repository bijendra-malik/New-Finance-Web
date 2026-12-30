import PageBanner from "../../components/common/PageBanner";
import useSEO from "../../hooks/useSEO";
import ResearchCoverage from "./ResearchCoverage";
import ResearchCta from "./ResearchCta";
import ResearchHeading from "./ResearchHeading";

const GlobalResearchPage = () => {
  useSEO({
    title: "Global Research",
    description:
      "Indexia Finance Global Research — insightful analyses across macroeconomic, fixed income, currency and commodity disciplines, served in 72 countries. Economic, thematic, macro strategy and FX publications.",
    path: "/global-research",
  });

  return (
    <>
      <PageBanner
        breadcrumb="Global Research"
        title="Global Financial"
        highlight="Research"
        tagline="Insight, analyses and incisive views across our coverage footprint"
      />

      <main className="bg-white">
        <div className="mx-auto max-w-6xl space-y-10 px-(--container-pad) py-10 sm:space-y-14 sm:py-14 md:space-y-20 md:py-20">
          {/* Who we are + reach */}
          <section
            aria-labelledby="who-we-are"
            className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-10"
          >
            <div className="min-w-0">
              <ResearchHeading id="who-we-are">
                Global Research – Who we are &amp; what we do
              </ResearchHeading>
              <div className="mt-5 space-y-4 wrap-break-word text-sm leading-7 text-slate-600 sm:mt-6 sm:text-[15px] sm:leading-8 md:text-base">
                <p>
                  Indexia Finance Global Research delivers insightful, relevant
                  analyses and incisive views across the Bank&apos;s coverage
                  footprint. Our award-winning team is strongly positioned to
                  inform, advise and partner with clients across macroeconomic,
                  fixed income, currency and commodity disciplines.
                </p>
                <p>
                  Our strong on-the-ground profile – particularly in Asia, Africa
                  and the Middle East – allows us to study these dynamic regions
                  in depth and provide you, our client, with a leading edge
                  through the team&apos;s local insight.
                </p>
              </div>
            </div>

            <aside
              aria-label="Our reach"
              className="relative isolate flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-(--brand-navy-deep) via-(--brand-navy) to-(--brand-dark) p-5 text-white sm:rounded-3xl sm:p-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-(--brand-teal) opacity-25 blur-3xl"
              />
              <div>
                <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded-full bg-(--brand-yellow)" />
                <p className="text-6xl font-extrabold leading-none tracking-tight text-(--brand-yellow) min-[400px]:text-7xl sm:text-8xl">
                  72
                </p>
                <p className="mt-4 text-base font-bold leading-snug text-white sm:text-lg">
                  We serve in 72 countries.
                </p>
              </div>
              <p className="mt-5 wrap-break-word text-sm leading-7 text-white/80">
                Our research draws on a strong on-the-ground profile — particularly
                in Asia, Africa and the Middle East — so our clients get local
                insight wherever they operate.
              </p>
            </aside>
          </section>

          <ResearchCoverage />

          {/* How we work with clients */}
          <section
            aria-labelledby="how-we-work"
            className="rounded-2xl border border-slate-200/80 bg-(--surface-muted) p-5 sm:rounded-3xl sm:p-8 md:p-10"
          >
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2.1fr)] lg:gap-10">
              <ResearchHeading id="how-we-work">How we work with clients</ResearchHeading>
              <div className="min-w-0 space-y-4 wrap-break-word text-sm leading-7 text-slate-600 sm:space-y-5 sm:text-[15px] sm:leading-8 md:text-base">
                <p>
                  We interact with our clients through frequent presentations and
                  the production of a range of high-quality publications
                  including OTG, our on-the-ground analysis; ACT, our actionable
                  trade ideas, and Special Reports, presenting analyses of
                  globally significant themes and their impact on economies and
                  markets.
                </p>
                <p className="rounded-2xl border border-slate-200/80 border-l-4 border-l-(--brand-teal) bg-white p-4 text-sm leading-7 text-slate-700 shadow-(--shadow-xs) sm:p-5 sm:text-[15px]">
                  To find out more about us and receive our research, visit our
                  Global Research portal. To get access, please contact your
                  Relationship Manager.
                </p>
              </div>
            </div>
          </section>

          <ResearchCta />
        </div>
      </main>
    </>
  );
};

export default GlobalResearchPage;
