import type { AxiosResponse } from "axios";
import axiosInstance from "./axiosInstance";
import { getApiErrorMessage } from "../utils/apiError";
import { asRecord, asText } from "../utils/objects";

export interface CareerJob {
  id: string;
  title: string;
  slug: string;
  applyUrl: string;
  department: string;
  location: string;
  employmentType: string;
  workMode: string;
  workingDays: string;
  workTiming: string;
  experience: string;
  salaryMin: number | null;
  salaryMax: number | null;
  salaryNegotiable: boolean;
  salaryLabel: string;
  educationQualification: string;
  genderPreferenceLabel: string;
  description: string;
  requirements: string[];
  skills: string[];
  publishedAt: string;
  isAcceptingApplications: boolean;
}

export const CAREER_JOBS_FALLBACK = "We could not load the open roles. Please try again.";
const APPLY_FALLBACK = "We could not send your application just now. Please try again.";

const asTextList = (value: unknown): string[] => {
  if (Array.isArray(value)) {
    return value.map(asText).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(/\r?\n|;/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const asNumberOrNull = (value: unknown): number | null => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
};

const parseCareerJob = (payload: unknown): CareerJob | null => {
  const raw = asRecord(payload) ?? {};
  const id = asText(raw.id) || asText(raw._id);
  const title = asText(raw.title) || asText(raw.name);
  if (!id || !title) return null;

  return {
    id,
    title,
    slug: asText(raw.slug),
    applyUrl: asText(raw.applyUrl),
    department: asText(raw.department) || asText(raw.team) || asText(raw.category),
    location: asText(raw.location),
    employmentType:
      asText(raw.employmentType) || asText(raw.type) || asText(raw.jobType),
    workMode: asText(raw.workMode),
    workingDays: asText(raw.workingDays),
    workTiming: asText(raw.workTiming),
    experience: asText(raw.experience),
    salaryMin: asNumberOrNull(raw.salaryMin),
    salaryMax: asNumberOrNull(raw.salaryMax),
    salaryNegotiable: raw.salaryNegotiable === true,
    salaryLabel: asText(raw.salaryLabel),
    educationQualification: asText(raw.educationQualification),
    genderPreferenceLabel: asText(raw.genderPreferenceLabel),
    description: asText(raw.description) || asText(raw.summary),
    requirements: asTextList(raw.requirements),
    skills: asTextList(raw.skills),
    publishedAt: asText(raw.publishedAt) || asText(raw.createdAt),
    isAcceptingApplications: raw.isAcceptingApplications !== false,
  };
};

interface CareerJobsResponse {
  success?: boolean;
  message?: string;
  data?: unknown;
}

/** GET /careers/jobs?limit=50 — open roles published by the backend. */
export const fetchCareerJobs = async (limit = 50): Promise<CareerJob[]> => {
  let response: AxiosResponse<CareerJobsResponse>;
  try {
    response = await axiosInstance.get<CareerJobsResponse>("/careers/jobs", {
      params: { limit },
    });
  } catch (error) {
    throw new Error(getApiErrorMessage(error, CAREER_JOBS_FALLBACK), { cause: error });
  }

  const body = asRecord(response.data) ?? {};
  if (body.success === false) {
    throw new Error(asText(body.message) || CAREER_JOBS_FALLBACK);
  }

  const nestedData = asRecord(body.data) ?? {};
  const list = Array.isArray(body.data)
    ? body.data
    : Array.isArray(nestedData.jobs)
      ? (nestedData.jobs as unknown[])
      : [];

  return list
    .map(parseCareerJob)
    .filter((job): job is CareerJob => job !== null);
};

interface CareerApplicationPayload {
  fullName: string;
  email: string;
  phone: string;
  jobId?: string;
  role?: string;
  department?: string;
  experience?: string;
  about?: string;
  resume: File;
}

interface CareerApplicationResponse {
  success: boolean;
  message: string;
}

/** POST /careers/applications — sends the form fields and resume file as multipart. */
export const submitCareerApplication = async (
  payload: CareerApplicationPayload,
): Promise<CareerApplicationResponse> => {
  const form = new FormData();
  form.append("fullName", payload.fullName);
  form.append("email", payload.email);
  form.append("phone", payload.phone);
  if (payload.jobId) form.append("jobId", payload.jobId);
  if (payload.role) form.append("role", payload.role);
  if (payload.department) form.append("department", payload.department);
  if (payload.experience) form.append("experience", payload.experience);
  if (payload.about) form.append("about", payload.about);
  form.append("resume", payload.resume, payload.resume.name);

  let response: AxiosResponse<CareerApplicationResponse>;
  try {
    // Override the instance JSON default so the browser sends multipart with its boundary.
    response = await axiosInstance.post<CareerApplicationResponse>(
      "/careers/applications",
      form,
      { headers: { "Content-Type": "multipart/form-data" } },
    );
  } catch (error) {
    throw new Error(getApiErrorMessage(error, APPLY_FALLBACK), { cause: error });
  }

  const data = response.data;
  const message = asText(data?.message);
  if (data?.success === false) {
    throw new Error(message || APPLY_FALLBACK);
  }
  return { success: true, message: message || "Application sent." };
};
