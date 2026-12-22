import axiosInstance from "./axiosInstance";
import { readApiFailure, type ApiFailure } from "./apiFailure";

/** Mobile and email that a visitor verifies before using an eligibility calculator. */
export interface EligibilityContact {
  mobile: string;
  email: string;
  fullName?: string;
  dob?: string;
}

export interface EligibilityVerificationReply {
  success?: boolean;
  message?: string;
  verificationToken?: string;
  expiresInSeconds?: number;
  [key: string]: unknown;
}

export type EligibilityVerificationFailure = ApiFailure;

const FALLBACK_MESSAGE =
  "We could not complete this step just now. Please try again in a moment.";

/** POST /eligibility/verification/:product/request-otp — sends the one-time password. */
export const requestEligibilityOtp = async (
  product: string,
  contact: EligibilityContact,
): Promise<EligibilityVerificationReply> => {
  const response = await axiosInstance.post<EligibilityVerificationReply>(
    `/eligibility/verification/${encodeURIComponent(product)}/request-otp`,
    contact,
  );
  return response.data;
};

/** POST /eligibility/verification/:product/verify-otp — confirms the one-time password. */
export const verifyEligibilityOtp = async (
  product: string,
  payload: EligibilityContact & { otp: string },
): Promise<EligibilityVerificationReply> => {
  const response = await axiosInstance.post<EligibilityVerificationReply>(
    `/eligibility/verification/${encodeURIComponent(product)}/verify-otp`,
    payload,
  );
  return response.data;
};

export const readEligibilityVerificationError = (
  error: unknown,
): EligibilityVerificationFailure => readApiFailure(error, FALLBACK_MESSAGE);
