import { useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Scale,
  SlidersHorizontal,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import useSEO from "../hooks/useSEO";
import { EMAIL_CAREERS, OFFICE_ADDRESS_LINES, PHONE_LANDLINE, PHONE_LANDLINE_HREF } from "../constants/companyContact";
import { CAREER_JOB_LIMIT, CAREER_PAGE_SIZE, careerMailtoHref } from "../features/careers/careerJob";
import { useCareerJobs } from "../features/careers/useCareerJobs";
import CareerRoleItem from "../features/careers/CareerRoleItem";

const VALUES = [
  {
    icon: Target,
    title: "Own the outcome",
    desc: "Small teams, short chains of approval. If you find the problem, you get to fix it.",
  },
  {
    icon: Scale,
    title: "Fair by default",
    desc: "Transparent pricing and honest advice to customers — the same standard we hold each other to.",
  },
  {
    icon: BookOpen,
    title: "Learn in the open",
    desc: "Credit, compliance and engineering sit close together, so what you build meets what the business needs.",
  },
  {
    icon: TrendingUp,
    title: "Grow with the group",
    desc: "Indexia Group's businesses span financial services across India — careers move across them.",
  },
];

const HIRING_STEPS = [
  { step: "01", title: "Apply", desc: "Send your CV with the role in the subject line. Every application is read by a person." },
  { step: "02", title: "Conversation", desc: "A 30-minute call about your experience, what you want next and how the role fits." },
  { step: "03", title: "Meet the team", desc: "One or two focused interviews with the people you would work with, plus a practical discussion." },
  { step: "04", title: "Offer", desc: "We come back with a clear offer and a start date, usually within two weeks of the first call." },
];

const SECTION_HEADING = "text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl md:text-3xl";

const INLINE_LINK = "font-semibold text-(--brand-navy) underline underline-offset-4";

const isFresherRole = (experience: string) => /^fresher$/i.test(experience.trim());

const pageBtnCls = (active = false) =>
  `inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-xl border px-3 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 ${active
    ? "border-(--brand-navy) bg-(--brand-navy) text-white shadow-xs"
    : "border-slate-200 bg-white text-slate-600 hover:border-(--brand-teal) hover:text-(--brand-navy)"
  }`;

const FilterSelect = ({
  id, label, allLabel, options, value, onChange,
}: {
  id: string;
  label: string;
  allLabel: string;
  options: string[];
  value: string;
  onChange: (next: string) => void;
}) => (
  <div className="min-w-0">
    <label htmlFor={id} className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
      {label}
    </label>
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none rounded-xl border bg-white px-3.5 py-2.5 pr-9 text-sm font-semibold transition-colors focus:outline-none focus:border-(--brand-teal) focus:ring-2 focus:ring-(--brand-teal-33) ${value !== "All"
            ? "border-(--brand-teal) text-(--brand-navy)"
            : "border-(--form-field-border) text-slate-700 hover:border-slate-300"
          }`}
      >
        <option value="All">{allLabel}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
    </div>
  </div>
);

const CareersPage = () => {
  useSEO({
    title: "Careers at Indexia Finance — Open Roles",
    description:
      "Build your career with Indexia Finance. Explore open roles in sales, credit, technology, operations and growth — and how our hiring process works.",
    path: "/careers",
  });

  const { jobs, loading, error: jobsError, reload: retryJobs } = useCareerJobs(CAREER_JOB_LIMIT);
  const [searchParams, setSearchParams] = useSearchParams();
  const listTopRef = useRef<HTMLDivElement>(null);

  const department = searchParams.get("department") ?? "All";
  const employmentType = searchParams.get("type") ?? "All";
  const experienceLevel = searchParams.get("experience") ?? "All";
  const pageParam = Number(searchParams.get("page") ?? "1");
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const updateParams = (updates: {
    department?: string;
    type?: string;
    experience?: string;
    page?: number;
  }) => {
    const next = new URLSearchParams(searchParams);
    const setOrDelete = (key: string, value: string | undefined) => {
      if (!value || value === "All") next.delete(key);
      else next.set(key, value);
    };
    if ("department" in updates) setOrDelete("department", updates.department);
    if ("type" in updates) setOrDelete("type", updates.type);
    if ("experience" in updates) setOrDelete("experience", updates.experience);
    if (updates.page !== undefined) {
      if (updates.page <= 1) next.delete("page");
      else next.set("page", String(updates.page));
    }
    setSearchParams(next);
  };

  const goToPage = (next: number) => {
    updateParams({ page: next });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    listTopRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  const departments = useMemo(
    () =>
      [...new Set(jobs.map((job) => job.department).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [jobs],
  );

  const employmentTypes = useMemo(
    () =>
      [...new Set(jobs.map((job) => job.employmentType).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [jobs],
  );

  const experienceLevels = useMemo(() => {
    const hasFresher = jobs.some((job) => isFresherRole(job.experience));
    const hasExperienced = jobs.some((job) => job.experience !== "" && !isFresherRole(job.experience));
    return [...(hasFresher ? ["Fresher"] : []), ...(hasExperienced ? ["Experienced"] : [])];
  }, [jobs]);

  const activeDepartment = department !== "All" && departments.includes(department) ? department : "All";
  const activeType =
    employmentType !== "All" && employmentTypes.includes(employmentType) ? employmentType : "All";
  const activeExperience =
    experienceLevel !== "All" && experienceLevels.includes(experienceLevel) ? experienceLevel : "All";
  const visibleJobs = jobs.filter(
    (job) =>
      (activeDepartment === "All" || job.department === activeDepartment) &&
      (activeType === "All" || job.employmentType === activeType) &&
      (activeExperience === "All" ||
        (isFresherRole(job.experience) ? "Fresher" : "Experienced") === activeExperience),
  );
  const hasActiveFilters =
    activeDepartment !== "All" || activeType !== "All" || activeExperience !== "All";
  const clearFilters = () => {
    updateParams({ department: "All", type: "All", experience: "All", page: 1 });
  };
  const totalPages = Math.max(1, Math.ceil(visibleJobs.length / CAREER_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * CAREER_PAGE_SIZE;
  const pageJobs = visibleJobs.slice(pageStart, pageStart + CAREER_PAGE_SIZE);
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
                <div className="mb-6 rounded-2xl border border-slate-200/80 bg-(--surface-muted) p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                      <SlidersHorizontal className="h-4 w-4 text-(--brand-navy)" aria-hidden="true" />
                      Filter roles
                    </p>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:border-(--brand-navy) hover:text-(--brand-navy) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        Clear filters
                      </button>
                    )}
                  </div>

                  <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
                    {departments.length > 1 && (
                      <FilterSelect
                        id="career-filter-department"
                        label="Department"
                        allLabel="All roles"
                        options={departments}
                        value={activeDepartment}
                        onChange={(next) => updateParams({ department: next, page: 1 })}
                      />
                    )}
                    {employmentTypes.length > 1 && (
                      <FilterSelect
                        id="career-filter-type"
                        label="Job type"
                        allLabel="All types"
                        options={employmentTypes}
                        value={activeType}
                        onChange={(next) => updateParams({ type: next, page: 1 })}
                      />
                    )}
                    {experienceLevels.length > 1 && (
                      <FilterSelect
                        id="career-filter-experience"
                        label="Experience"
                        allLabel="All levels"
                        options={experienceLevels}
                        value={activeExperience}
                        onChange={(next) => updateParams({ experience: next, page: 1 })}
                      />
                    )}
                  </div>
                </div>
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

                {totalPages > 1 && (
                  <nav aria-label="Roles pagination" className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-medium text-slate-500">
                      Showing {pageStart + 1}–{pageStart + pageJobs.length} of {visibleJobs.length} roles
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous page"
                        disabled={currentPage === 1}
                        onClick={() => goToPage(currentPage - 1)}
                        className={pageBtnCls()}
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                        <button
                          key={number}
                          type="button"
                          aria-label={`Page ${number}`}
                          aria-current={number === currentPage ? "page" : undefined}
                          onClick={() => goToPage(number)}
                          className={pageBtnCls(number === currentPage)}
                        >
                          {number}
                        </button>
                      ))}
                      <button
                        type="button"
                        aria-label="Next page"
                        disabled={currentPage === totalPages}
                        onClick={() => goToPage(currentPage + 1)}
                        className={pageBtnCls()}
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </nav>
                )}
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
              {VALUES.map((value, index) => {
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
