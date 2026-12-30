import type { CareerJob } from "../../api/careers";
import { EMAIL_CAREERS } from "../../constants/companyContact";

export const CAREER_JOB_LIMIT = 50;

export const CAREER_PAGE_SIZE = 4;

export const isFresherRole = (experience: string): boolean => /^fresher$/i.test(experience.trim());

export const careerApplyHref = (job: CareerJob): string =>
  `/careers/apply?role=${encodeURIComponent(job.title)}&dept=${encodeURIComponent(job.department)}&jobId=${encodeURIComponent(job.id)}`;

export const formatPublishedDate = (value: string): string => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export const careerMailtoHref = (role?: string): string =>
  `mailto:${EMAIL_CAREERS}?subject=${encodeURIComponent(role ? `Application — ${role}` : "Career enquiry")}`;
