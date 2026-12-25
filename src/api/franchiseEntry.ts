import axiosInstance from "./axiosInstance";
import type { FranchiseAccount } from "./franchiseProfile";

// POST /franchise/entry
export interface FranchiseEntryPayload {
  name?: string;
  email?: string;
  mobile?: string;
  dob?: string;
  panNumber?: string;
  continent?: string;
  country?: string;
  state?: string;
  city?: string;
  pincode?: string;
  planCode?: string;
  businessName?: string;
  businessType?: string;
  gstNumber?: string;
  address?: string;
  yearsInBusiness?: string;
}

// POST /franchise/entry response
interface FranchiseEntryResponse {
  success: boolean;
  message: string;
  mobileMasked?: string;
}

// POST /franchise/entry/verify
interface FranchiseVerifyOTPPayload {
  mobile: string;
  otp: string;
}

// POST /franchise/entry/verify response
interface FranchiseVerifyOTPResponse {
  success: boolean;
  message: string;
  token: string;
  franchiseId?: string;
  plan: {
    code?: string;
    name?: string;
    fee?: number;
  };
  user: FranchiseAccount;
}

export const registerFranchise = async (
  payload: FranchiseEntryPayload,
): Promise<FranchiseEntryResponse> => {
  const response = await axiosInstance.post<FranchiseEntryResponse>(
    "/franchise/entry",
    payload,
  );
  return response.data;
};

export const verifyFranchiseOTP = async (
  payload: FranchiseVerifyOTPPayload,
): Promise<FranchiseVerifyOTPResponse> => {
  const response = await axiosInstance.post<FranchiseVerifyOTPResponse>(
    "/franchise/entry/verify",
    payload,
  );
  return response.data;
};
