import axiosInstance from "./axiosInstance";

export interface PanVerifyPayload {
  name: string;
  panNumber: string;
  dob: string;
  consent: boolean;
}

export interface PanVerifyResponse {
  success: boolean;
  verified?: boolean;
  message?: string;
  code?: string;
  verificationToken?: string;
}

/** POST /kyc/pan/verify — matches name, PAN and date of birth with the PAN provider. */
export const verifyPan = async (payload: PanVerifyPayload): Promise<PanVerifyResponse> => {
  const response = await axiosInstance.post<PanVerifyResponse>("/kyc/pan/verify", payload);
  return response.data;
};
