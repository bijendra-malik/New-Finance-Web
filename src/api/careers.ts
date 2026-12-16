import type { AxiosResponse } from "axios";
import axiosInstance from "./axiosInstance";
import { getApiErrorMessage } from "../utils/apiError";

export interface CareerJob {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  salaryLabel: string;
  description: string;
  requirements: string[];
  skills: string[];
  isAcceptingApplications: boolean;
}

const JOBS_FALLBACK = "We could not load the open roles. Please try again.";
const APPLY_FALLBACK = "We could not send your application just now. Please try again.";

const asRecord = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};

const asText = (value: unknown): string => {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
};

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

const parseCareerJob = (payload: unknown): CareerJob | null => {
  const raw = asRecord(payload);
  const id = asText(raw.id) || asText(raw._id);
  const title = asText(raw.title) || asText(raw.name);
  if (!id || !title) return null;

  return {
    id,
    title,
    slug: asText(raw.slug),
    department: asText(raw.department) || asText(raw.team) || asText(raw.category),
    location: asText(raw.location),
    employmentType:
      asText(raw.employmentType) || asText(raw.type) || asText(raw.jobType),
    experience: asText(raw.experience),
    salaryLabel: asText(raw.salaryLabel),
    description: asText(raw.description) || asText(raw.summary),
    requirements: asTextList(raw.requirements),
    skills: asTextList(raw.skills),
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
    throw new Error(getApiErrorMessage(error, JOBS_FALLBACK), { cause: error });
  }

  const body = asRecord(response.data);
  if (body.success === false) {
    throw new Error(asText(body.message) || JOBS_FALLBACK);
  }

  const list = Array.isArray(body.data)
    ? body.data
    : Array.isArray(asRecord(body.data).jobs)
      ? (asRecord(body.data).jobs as unknown[])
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
