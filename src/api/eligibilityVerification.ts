import axios from "axios";
import axiosInstance from "./axiosInstance";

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

interface VerificationErrorBody {
  success?: boolean;
  message?: string;
  errors?: Array<{ path?: string; msg?: string }> | Record<string, string>;
}

export interface EligibilityVerificationFailure {
  message: string;
  fieldErrors?: Record<string, string>;
}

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
): EligibilityVerificationFailure => {
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as VerificationErrorBody | undefined;
    let fieldErrors: Record<string, string> | undefined;

    if (Array.isArray(body?.errors)) {
      fieldErrors = {};
      for (const item of body.errors) {
        if (item?.path && item?.msg) fieldErrors[item.path] = item.msg;
      }
    } else if (body?.errors && typeof body.errors === "object") {
      fieldErrors = body.errors;
    }

    return {
      message: body?.message || FALLBACK_MESSAGE,
      fieldErrors:
        fieldErrors && Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined,
    };
  }
  if (error instanceof Error && error.message) {
    return { message: error.message };
  }
  return { message: FALLBACK_MESSAGE };
};
