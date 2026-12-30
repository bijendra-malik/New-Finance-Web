import { useMemo, useRef, useState } from "react";
import type { SyntheticEvent } from "react";
import {
  ABOUT_MAX_LENGTH,
  OPEN_APPLICATION,
  RESUME_EXTENSIONS,
  RESUME_MAX_BYTES,
} from "../../constants/careersForm";
import { submitCareerApplication, type CareerJob } from "../../api/careers";
import { EMAIL_REGEX } from "../../utils/validation";

export interface CareerFormState {
  fullName: string;
  email: string;
  phone: string;
  experience: string;
  role: string;
  about: string;
}

export type CareerFormErrors = Partial<Record<keyof CareerFormState | "resume", string>>;

const MAX_RESUME_MB = Math.round(RESUME_MAX_BYTES / (1024 * 1024));
const SUBMIT_FALLBACK = "We could not send your application. Please try again.";

export const useCareerApplicationForm = ({
  jobs, matchedJob, roleParam, deptParam,
}: {
  jobs: CareerJob[];
  matchedJob: CareerJob | null;
  roleParam: string;
  deptParam: string;
}) => {
  const [form, setForm] = useState<CareerFormState>({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    role: roleParam || "",
    about: "",
  });
  const effectiveRole = form.role || matchedJob?.title || roleParam || "";
  const [errors, setErrors] = useState<CareerFormErrors>({});
  const [resume, setResume] = useState<File | null>(null);
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (field: keyof CareerFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const positionOptions = useMemo(() => {
    const list: string[] = [];
    const seen = new Set<string>();
    const add = (title: string) => {
      const key = title.trim().toLowerCase();
      if (!key || seen.has(key)) return;
      seen.add(key);
      list.push(title.trim());
    };
    jobs.forEach((job) => add(job.title));
    if (roleParam) add(roleParam);
    add(OPEN_APPLICATION);
    return list;
  }, [jobs, roleParam]);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const extension = `.${file.name.split(".").pop()?.toLowerCase() ?? ""}`;
    if (!RESUME_EXTENSIONS.includes(extension as (typeof RESUME_EXTENSIONS)[number])) {
      setResume(null);
      setErrors((prev) => ({ ...prev, resume: "Attach a PDF, DOC or DOCX file" }));
      return;
    }
    if (file.size > RESUME_MAX_BYTES) {
      setResume(null);
      setErrors((prev) => ({ ...prev, resume: `That file is ${MAX_RESUME_MB} MB+ — please attach a smaller resume` }));
      return;
    }
    setResume(file);
    setErrors((prev) => ({ ...prev, resume: "" }));
  };

  const removeFile = () => {
    setResume(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const validate = () => {
    const next: CareerFormErrors = {};
    if (form.fullName.trim().length < 2) next.fullName = "Enter your full name";
    if (!EMAIL_REGEX.test(form.email.trim())) next.email = "Enter a valid email address";
    if (form.phone.replace(/\D/g, "").length !== 10) next.phone = "Enter a valid 10-digit phone number";
    if (!form.experience) next.experience = "Choose your experience level";
    if (!effectiveRole) next.role = "Choose the role you are applying for";
    if (!form.about.trim()) next.about = "Tell us a little about yourself";
    else if (form.about.length > ABOUT_MAX_LENGTH) next.about = `Keep this within ${ABOUT_MAX_LENGTH} characters`;
    if (!resume) next.resume = "Attach your resume";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    event.preventDefault();
    if (!validate() || !resume) return;

    const selectedTitle = effectiveRole.trim().toLowerCase();
    const selectedJob =
      matchedJob ??
      jobs.find((job) => job.title.trim().toLowerCase() === selectedTitle) ??
      null;
    const jobId = selectedJob?.id;
    const department = selectedJob?.department || deptParam;

    setSubmitting(true);
    setApiError("");
    try {
      const response = await submitCareerApplication({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.replace(/\D/g, ""),
        jobId,
        role: effectiveRole,
        department,
        experience: form.experience,
        about: form.about.trim(),
        resume,
      });
      if (!response.success) {
        setApiError(response.message || SUBMIT_FALLBACK);
        return;
      }
      setSent(true);
    } catch (submitError) {
      setApiError(submitError instanceof Error ? submitError.message : SUBMIT_FALLBACK);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    form,
    errors,
    resume,
    apiError,
    submitting,
    sent,
    fileRef,
    effectiveRole,
    positionOptions,
    set,
    handleFile,
    removeFile,
    handleSubmit,
  };
};

export type CareerApplicationForm = ReturnType<typeof useCareerApplicationForm>;
