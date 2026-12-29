import axios from "axios";
import axiosInstance from "./axiosInstance";
import { readApiFailure } from "./apiFailure";

export interface EmailOtpResponse {
  success: boolean;
  message?: string;
}

export class EmailOtpUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailOtpUnavailableError";
  }
}

const FALLBACK_ERROR = "We could not reach the email service. Please try again.";

const postEmailOtp = async (
  path: string,
  payload: Record<string, string>,
): Promise<EmailOtpResponse> => {
  try {
    const response = await axiosInstance.post<EmailOtpResponse>(path, payload);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      if (!error.response || status === 404 || status === 503) {
        const message = readApiFailure(error, "Email verification is unavailable right now.").message;
        throw new EmailOtpUnavailableError(message);
      }
      throw new Error(readApiFailure(error, FALLBACK_ERROR).message, { cause: error });
    }
    throw new Error(FALLBACK_ERROR, { cause: error });
  }
};

// POST /otp/email/send { email }
export const sendEmailOtp = (email: string): Promise<EmailOtpResponse> =>
  postEmailOtp("/otp/email/send", { email });

// POST /otp/email/verify { email, otp }
export const verifyEmailOtp = (email: string, otp: string): Promise<EmailOtpResponse> =>
  postEmailOtp("/otp/email/verify", { email, otp });
