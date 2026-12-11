import axios from "axios";
import axiosInstance from "./axiosInstance";
import eligibilityHttp from "./eligibilityHttp";
/** Cap on a product, as the eligibility service returns them. */
export interface EligibilityApiCap {
  key: string;
  label: string;
  value: number;
}

/** Success reply of POST /eligibility/calculator/:productSlug. */
export interface EligibilityApiResult {
  eligible: boolean;
  headline: number;
  headlineLabel?: string;
  monthly?: number;
  monthlyLabel?: string;
  totalInterest?: number;
  roi?: number;
  tenureMonths?: number;
  tenureYears?: number;
  monthlyIncome?: number;
  existingEmi?: number;
  coApplicantIncome?: number;
  coApplicantEmi?: number;
  creditScore?: number;
  creditBand?: string;
  caps?: EligibilityApiCap[];
  binding?: string | null;
  reason?: string | null;
  message?: string;
  [key: string]: unknown;
}

/** Validation failure reply: 400 with a message per field. */
interface EligibilityErrorBody {
  success?: boolean;
  message?: string;
  code?: string;
  errors?: Record<string, string>;
}

export interface EligibilityFailure {
  message: string;
  fieldErrors?: Record<string, string>;
}

const FALLBACK_MESSAGE =
  "We could not check your eligibility just now. Please try again in a moment.";

export const checkEligibility = async (
  slug: string,
  payload: Record<string, unknown>,
  token?: string,
): Promise<EligibilityApiResult> => {
  if (token) {
    const response = await eligibilityHttp.post<EligibilityApiResult>(
      `/eligibility/calculator/${slug}`,
      payload,
    );
    return response.data;
  }
  const response = await axiosInstance.post<EligibilityApiResult>(
    `/eligibility/calculator/${slug}`,
    payload,
  );
  return response.data;
};

export const readEligibilityError = (error: unknown): EligibilityFailure => {
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as EligibilityErrorBody | undefined;
    return {
      message: body?.message || FALLBACK_MESSAGE,
      fieldErrors: body?.errors,
    };
  }
  if (error instanceof Error && error.message) {
    return { message: error.message };
  }
  return { message: FALLBACK_MESSAGE };
};
