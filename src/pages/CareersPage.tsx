import { useRef } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, Briefcase, RefreshCw } from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import useSEO from "../hooks/useSEO";
import { EMAIL_CAREERS, OFFICE_ADDRESS_LINES, PHONE_LANDLINE, PHONE_LANDLINE_HREF } from "../constants/companyContact";
import { CAREER_JOB_LIMIT, careerMailtoHref } from "../features/careers/careerJob";
import { useCareerJobs } from "../features/careers/useCareerJobs";
import { useCareerFilters } from "../features/careers/useCareerFilters";
import { CAREER_VALUES, HIRING_STEPS } from "../features/careers/careersContent";
import CareerFilters from "../features/careers/CareerFilters";
import CareerPagination from "../features/careers/CareerPagination";
import CareerRoleItem from "../features/careers/CareerRoleItem";

const SECTION_HEADING = "text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl md:text-3xl";

const INLINE_LINK = "font-semibold text-(--brand-navy) underline underline-offset-4";

const CareersPage = () => {
  useSEO({
    title: "Careers at Indexia Finance — Open Roles",
    description:
      "Build your career with Indexia Finance. Explore open roles in sales, credit, technology, operations and growth — and how our hiring process works.",
    path: "/careers",
  });

  const { jobs, loading, error: jobsError, reload: retryJobs } = useCareerJobs(CAREER_JOB_LIMIT);
  const listTopRef = useRef<HTMLDivElement>(null);

  const {
    departments, employmentTypes, experienceLevels,
    activeDepartment, activeType, activeExperience,
    visibleJobs, hasActiveFilters,
    totalPages, currentPage, pageStart, pageJobs,
    setDepartment, setType, setExperience, setPage, clearFilters,
  } = useCareerFilters(jobs);

  const goToPage = (next: number) => {
    setPage(next);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    listTopRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  const showFilters =
    !loading &&
    !jobsError &&
    (departments.length > 1 || employmentTypes.length > 1 || experienceLevels.length > 1);

  return (
    <>
      <PageBanner
        breadcrumb="Careers"
        title="Build your career"
        highlight="with us"
        tagline="Lending that is fair, fast and human — built by people who care"
      />

      <main className="bg-white">
        <div className="mx-auto max-w-6xl space-y-10 px-(--container-pad) py-10 sm:space-y-12 sm:py-12 md:space-y-16 md:py-16">
          {/* Intro */}
          <header className="border-t border-slate-200 pt-5">
            <div className="grid gap-5 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:items-end">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-(--brand-navy)">
                  Careers / Indexia Finance
                </p>
                <h2 className="mt-2 max-w-2xl wrap-break-word text-2xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                  Work where the customer&apos;s{" "}
                  <span className="text-(--brand-teal-deep)">file actually moves.</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-500 md:justify-self-end md:pb-1 md:text-right">
                We are a loan facilitation business — part advisory, part operations, part product. If
                that mix appeals to you, we would like to talk.
              </p>
            </div>

          </header>

          {/* Open roles */}
          <section aria-labelledby="open-roles">
            <div ref={listTopRef}>
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 id="open-roles" className={SECTION_HEADING}>
                  Open Roles
                </h2>
                <p className="text-xs font-medium text-slate-500">{OFFICE_ADDRESS_LINES[2]}</p>
              </div>

              {showFilters && (
                <CareerFilters
                  departments={departments}
                  employmentTypes={employmentTypes}
                  experienceLevels={experienceLevels}
                  department={activeDepartment}
                  type={activeType}
                  experience={activeExperience}
                  hasActiveFilters={hasActiveFilters}
                  onDepartmentChange={setDepartment}
                  onTypeChange={setType}
                  onExperienceChange={setExperience}
                  onClear={clearFilters}
                />
              )}
            </div>

            {loading ? (
              <div role="status" aria-live="polite" className="grid gap-5 lg:grid-cols-2">
                <span className="sr-only">Loading open roles…</span>
                {[0, 1, 2, 3].map((row) => (
                  <div
                    key={row}
                    aria-hidden="true"
                    className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"
                  >
                    <div className="flex gap-1.5">
                      <span className="h-5 w-24 rounded-full bg-slate-100" />
                      <span className="h-5 w-16 rounded-full bg-slate-100" />
                    </div>
                    <div className="mt-3 h-5 w-2/3 rounded-full bg-slate-200" />
                    <div className="mt-3 h-3 w-full rounded-full bg-slate-100" />
                    <div className="mt-2 h-3 w-4/5 rounded-full bg-slate-100" />
                    <div className="mt-4 h-24 rounded-xl bg-slate-100" />
                  </div>
                ))}
              </div>
            ) : jobsError ? (
              <div
                role="alert"
                className="flex flex-col items-start gap-4 rounded-2xl border border-red-200 bg-(--form-error-bg) px-5 py-6 text-sm text-(--form-error-text) sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="flex items-start gap-2.5 leading-relaxed">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{jobsError}</span>
                </p>
                <button
                  type="button"
                  onClick={retryJobs}
                  className="inline-flex min-h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-300 bg-white px-4 py-2 text-xs font-bold text-(--form-error-text) transition-colors hover:bg-red-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Try again
                </button>
              </div>
            ) : visibleJobs.length === 0 ? (
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200/80 bg-(--surface-muted) px-5 py-10 text-center">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-(--brand-navy-14) text-(--brand-navy)">
                  <Briefcase className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <p className="max-w-md text-sm leading-relaxed text-slate-600">
                  {jobs.length === 0
                    ? "There are no open roles right now. Send an open application below and we will keep it on file."
                    : "No roles match these filters. Try another department or type, or send an open application below."}
                </p>
              </div>
            ) : (
              <>
                <div className="grid gap-5 lg:grid-cols-2">
                  {pageJobs.map((job) => (
                    <CareerRoleItem key={job.id} role={job} />
                  ))}
                </div>

                <CareerPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  firstIndex={pageStart + 1}
                  lastIndex={pageStart + pageJobs.length}
                  total={visibleJobs.length}
                  onPageChange={goToPage}
                />
              </>
            )}

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Nothing matching your skills?{" "}
              <Link to="/careers/apply?role=Open%20application" className={INLINE_LINK}>
                Send an open application
              </Link>{" "}
              or write to{" "}
              <a href={careerMailtoHref()} className={INLINE_LINK}>
                {EMAIL_CAREERS}
              </a>
              .
            </p>
          </section>

          {/* Values */}
          <section
            aria-labelledby="why-indexia"
            className="rounded-3xl border border-slate-200/80 bg-(--surface-muted) p-5 sm:p-8 md:p-10"
          >
            <div className="mb-7">
              <span aria-hidden="true" className="mb-3 block h-1 w-10 rounded-full bg-(--brand-teal)" />
              <h2 id="why-indexia" className={SECTION_HEADING}>
                Why Indexia
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {CAREER_VALUES.map((value, index) => {
                const Icon = value.icon;
                return (
                  <article
                    key={value.title}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-(--shadow-xs) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--brand-teal)/60 hover:shadow-(--shadow-sm) motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-(--brand-teal) to-(--brand-teal)/0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
                    />
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-(--brand-navy) text-(--brand-yellow) shadow-xs">
                        <Icon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <span aria-hidden="true" className="font-mono text-xs font-bold tracking-[0.2em] text-slate-300">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900">{value.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{value.desc}</p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Hiring process */}
          <section aria-labelledby="hiring-process">
            <div className="mb-6 flex items-center gap-4">
              <h2 id="hiring-process" className={SECTION_HEADING}>
                How hiring works
              </h2>
              <span aria-hidden="true" className="hidden h-px flex-1 bg-slate-200 sm:block" />
            </div>

            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
              {HIRING_STEPS.map((item, index) => (
                <li key={item.step} className="relative flex">
                  <article className="group relative flex flex-1 flex-col items-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white px-5 pb-6 pt-8 text-center shadow-(--shadow-xs) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--brand-teal)/60 hover:shadow-(--shadow-sm) motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-(--brand-teal) via-(--brand-teal)/60 to-(--brand-yellow)"
                    />
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-(--brand-navy) font-mono text-sm font-extrabold tracking-wider text-(--brand-yellow) shadow-sm transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                      {item.step}
                    </span>
                    <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </article>
                  {index < HIRING_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-7 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-(--brand-teal-deep) shadow-xs lg:inline-flex"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </section>

          {/* CTA */}
          <section
            aria-labelledby="careers-cta"
            className="overflow-hidden rounded-2xl bg-linear-to-br from-(--brand-navy-deep) via-(--brand-navy) to-(--brand-dark) text-white"
          >
            <div className="flex flex-col gap-5 px-5 py-7 sm:px-8 sm:py-8 md:flex-row md:items-center md:justify-between md:gap-8">
              <div className="min-w-0">
                <h2 id="careers-cta" className="text-lg font-extrabold tracking-tight sm:text-xl md:text-2xl">
                  Ready to apply?
                </h2>
                <p className="mt-2 max-w-2xl wrap-break-word text-sm leading-relaxed text-white/80">
                  Send your application in two minutes, or write to{" "}
                  <a href={careerMailtoHref()} className="font-semibold text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-white">
                    {EMAIL_CAREERS}
                  </a>{" "}
                  and call{" "}
                  <a href={PHONE_LANDLINE_HREF} className="font-semibold text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-white">
                    {PHONE_LANDLINE}
                  </a>
                  .
                </p>
              </div>
              <Link
                to="/careers/apply?role=Open%20application"
                className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-(--brand-yellow) px-6 py-3 text-sm font-extrabold text-(--brand-navy) shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-(--brand-navy) active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 md:w-auto"
              >
                Apply now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default CareersPage;
