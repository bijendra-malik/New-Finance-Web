import { AlertTriangle } from "lucide-react";
import Button from "../../components/ui/Button";
import { ABOUT_MAX_LENGTH, EXPERIENCE_LEVELS } from "../../constants/careersForm";
import { EMAIL_CAREERS, PHONE_LANDLINE, PHONE_LANDLINE_HREF } from "../../constants/companyContact";
import { FieldLabel, SelectInput, TextAreaInput, TextInput } from "./CareerFormField";
import CareerResumeField from "./CareerResumeField";
import type { CareerApplicationForm } from "./useCareerApplicationForm";

const FOOTER_LINK =
  "font-semibold text-(--brand-navy) underline underline-offset-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2";

const CareerApplyForm = ({
  application, jobsLoading, jobsError,
}: {
  application: CareerApplicationForm;
  jobsLoading: boolean;
  jobsError: string;
}) => {
  const {
    form, errors, resume, apiError, submitting, fileRef, effectiveRole, positionOptions,
    set, handleFile, removeFile, handleSubmit,
  } = application;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-(--shadow-sm) sm:p-6 md:p-8">
      <header className="mb-6 border-b border-slate-100 pb-5">
        <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl md:text-2xl">Your application</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
          Fill the form and we will send your application straight to our HR team. Fields marked{" "}
          <span aria-hidden="true" className="font-bold text-(--form-error-text)">*</span> are required.
        </p>
      </header>

      {!jobsLoading && jobsError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
          <span>
            We could not load the current job list, so this form shows a local role list. Your
            application cannot include a job ID. You can still send an open application, or email{" "}
            <a href={`mailto:${EMAIL_CAREERS}`} className="font-semibold underline underline-offset-2">
              {EMAIL_CAREERS}
            </a>{" "}
            directly to apply for a specific role.
          </span>
        </div>
      )}

      {apiError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-(--form-error-bg) px-4 py-3 text-sm leading-relaxed text-(--form-error-text)"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{apiError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="career-name">Full Name</FieldLabel>
            <TextInput
              id="career-name"
              type="text"
              autoComplete="name"
              value={form.fullName}
              onChange={(e) => set("fullName", e.target.value)}
              placeholder="Your full name"
              error={errors.fullName}
            />
          </div>
          <div>
            <FieldLabel htmlFor="career-email">Email</FieldLabel>
            <TextInput
              id="career-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="you@example.com"
              error={errors.email}
            />
          </div>
          <div>
            <FieldLabel htmlFor="career-phone">Phone</FieldLabel>
            <TextInput
              id="career-phone"
              type="tel"
              autoComplete="tel"
              inputMode="numeric"
              maxLength={10}
              value={form.phone}
              onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
              placeholder="10-digit mobile number"
              error={errors.phone}
            />
          </div>
          <div>
            <FieldLabel htmlFor="career-experience">Experience</FieldLabel>
            <SelectInput
              id="career-experience"
              value={form.experience}
              onChange={(e) => set("experience", e.target.value)}
              error={errors.experience}
            >
              <option value="">Select experience</option>
              {EXPERIENCE_LEVELS.map((level) => (
                <option key={level} value={level}>{level}</option>
              ))}
            </SelectInput>
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="career-role">Position</FieldLabel>
          <SelectInput
            id="career-role"
            value={effectiveRole}
            onChange={(e) => set("role", e.target.value)}
            error={errors.role}
            disabled
          >
            <option value="">
              {jobsLoading ? "Loading roles…" : "Select the role you are applying for"}
            </option>
            {positionOptions.map((title) => (
              <option key={title} value={title}>{title}</option>
            ))}
          </SelectInput>
        </div>

        <CareerResumeField
          resume={resume}
          error={errors.resume}
          onFile={handleFile}
          onRemove={removeFile}
          fileRef={fileRef}
        />

        <div>
          <FieldLabel htmlFor="career-about">Tell us about yourself</FieldLabel>
          <TextAreaInput
            id="career-about"
            rows={4}
            maxLength={ABOUT_MAX_LENGTH}
            value={form.about}
            onChange={(e) => set("about", e.target.value.slice(0, ABOUT_MAX_LENGTH))}
            placeholder="Why are you a great fit for this role?"
            error={errors.about}
            aria-describedby="career-about-count"
          />
          <div className="mt-1.5 flex justify-end">
            <span
              id="career-about-count"
              className={`text-[11px] tabular-nums ${form.about.length >= ABOUT_MAX_LENGTH ? "font-bold text-amber-600" : "text-slate-400"
                }`}
            >
              {form.about.length}/{ABOUT_MAX_LENGTH}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-slate-100 pt-5">
          <Button
            type="submit"
            variant="gradient"
            size="lg"
            loading={submitting}
            className="w-full sm:w-auto sm:min-w-56"
          >
            {submitting ? "Sending…" : "Submit Application"}
          </Button>
          <p className="wrap-break-word text-center text-xs leading-relaxed text-slate-500">
            Your application will be sent to{" "}
            <a href={`mailto:${EMAIL_CAREERS}`} className={FOOTER_LINK}>{EMAIL_CAREERS}</a>.
            You can also call{" "}
            <a href={PHONE_LANDLINE_HREF} className={FOOTER_LINK}>{PHONE_LANDLINE}</a>.
          </p>
        </div>
      </form>
    </div>
  );
};

export default CareerApplyForm;
