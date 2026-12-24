import axiosInstance from "./axiosInstance";
import eligibilityHttp from "./eligibilityHttp";
import { readApiFailure, type ApiFailure } from "./apiFailure";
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

export type EligibilityFailure = ApiFailure;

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
      { headers: { Authorization: `Bearer ${token}` } },
    );
    return response.data;
  }
  const response = await axiosInstance.post<EligibilityApiResult>(
    `/eligibility/calculator/${slug}`,
    payload,
  );
  return response.data;
};

export const readEligibilityError = (error: unknown): EligibilityFailure =>
  readApiFailure(error, FALLBACK_MESSAGE);
