import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import useSEO from "../hooks/useSEO";
import { EMAIL_CAREERS } from "../constants/companyContact";
import { CAREER_JOB_LIMIT } from "../features/careers/careerJob";
import { useCareerJobs } from "../features/careers/useCareerJobs";
import { useCareerApplicationForm } from "../features/careers/useCareerApplicationForm";
import CareerApplyForm from "../features/careers/CareerApplyForm";
import CareerRoleDetails from "../features/careers/CareerRoleDetails";

const OUTLINE_LINK =
  "inline-flex min-h-11 items-center justify-center rounded-xl border border-(--brand-navy) px-6 py-2.5 text-sm font-bold text-(--brand-navy) transition-colors hover:bg-(--brand-navy) hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2";

const YELLOW_LINK =
  "inline-flex min-h-11 items-center justify-center rounded-xl bg-(--brand-yellow) px-6 py-2.5 text-sm font-extrabold text-(--brand-navy) shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

const CareersApplyPage = () => {
  const [searchParams] = useSearchParams();
  const roleParam = (searchParams.get("role") ?? "").trim();
  const deptParam = (searchParams.get("dept") ?? "").trim();
  const jobIdParam = (searchParams.get("jobId") ?? "").trim();

  const { jobs, loading: jobsLoading, error: jobsError } = useCareerJobs(CAREER_JOB_LIMIT);

  const matchedJob = useMemo(
    () =>
      jobs.find((job) => job.id === jobIdParam) ??
      jobs.find((job) => job.title.toLowerCase() === roleParam.toLowerCase()) ??
      null,
    [jobs, jobIdParam, roleParam],
  );

  useSEO({
    title: roleParam ? `Apply for ${roleParam} — Indexia Finance Careers` : "Apply — Indexia Finance Careers",
    description:
      "Apply to Indexia Finance. Share your details, attach your resume and our HR team will get back to you.",
    path: "/careers/apply",
  });

  const application = useCareerApplicationForm({ jobs, matchedJob, roleParam, deptParam });
  const { form, sent, effectiveRole } = application;

  return (
    <>
      <PageBanner
        breadcrumb="Careers / Apply"
        title={matchedJob || roleParam ? "Apply for" : "Apply with"}
        highlight={matchedJob?.title || roleParam || "Us"}
        tagline={matchedJob?.department || deptParam || "Send your resume and we will be in touch"}
      />

      <main className="bg-white">
        <div className="mx-auto max-w-4xl space-y-6 px-(--container-pad) py-8 sm:py-10 md:py-14">
          <Link
            to="/careers"
            className="inline-flex w-fit items-center gap-2 self-start rounded-xl text-xs font-bold uppercase tracking-wider text-(--brand-navy) transition-colors hover:text-(--brand-teal) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to careers
          </Link>

          {sent ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 px-5 py-8 text-center sm:px-10 sm:py-10">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500">
                <Check className="h-7 w-7 text-white" strokeWidth={3} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold tracking-tight text-emerald-900 sm:text-2xl">Application Sent</h2>
              <p className="mx-auto mt-2 max-w-md wrap-break-word text-sm leading-relaxed text-emerald-800">
                Thank you, {form.fullName.split(" ")[0] || "candidate"}. Your application for{" "}
                <strong>{effectiveRole}</strong> is with our HR team at {EMAIL_CAREERS}. We will get back to you
                on {form.email} if your profile matches.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link to="/careers" className={`${OUTLINE_LINK} w-full sm:w-auto`}>
                  View all roles
                </Link>
                <Link to="/" className={`${YELLOW_LINK} w-full sm:w-auto`}>
                  Back to home
                </Link>
              </div>
            </div>
          ) : (
            <>
              {matchedJob && (
                <section
                  aria-labelledby="role-summary-title"
                  className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-(--shadow-xs) sm:p-6"
                >
                  <CareerRoleDetails role={matchedJob} titleAs="h2" titleId="role-summary-title" />
                </section>
              )}

              <CareerApplyForm
                application={application}
                jobsLoading={jobsLoading}
                jobsError={jobsError}
              />
            </>
          )}
        </div>
      </main>
    </>
  );
};

export default CareersApplyPage;
