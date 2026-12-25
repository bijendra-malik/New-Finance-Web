import axiosInstance from "./axiosInstance";

export interface FranchiseAccount {
  _id?: string;
  name?: string;
  mobile?: string;
  email?: string;
  isVerified?: boolean;
  role?: string;
  continent?: string;
  country?: string;
  state?: string;
  city?: string;
  pincode?: string;
  franchiseStatus?: string;
  panNumber?: string;
  dob?: string;
  package?: string;
  plan?: {
    plan?: string;
    code?: string;
    name?: string;
    durationMonths?: number;
    fee?: number;
    currency?: string;
    gstPercent?: number;
    gstAmount?: number;
    totalWithGst?: number;
    renewalFee?: number;
    renewalNote?: string;
  },
  businessDetails?: {
    businessName?: string;
    businessType?: string;
    gstNumber?: string;
    address?: string;
    yearsInBusiness?: string;
  };
  franchiseId?: string;
  franchiseAppliedAt?: string;
  franchiseApprovedAt?: string;
  franchiseRejectedAt?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  lastLogin?: string;
}

// GET /franchise/profile response
export interface FranchiseProfileResponse {
  success: boolean;
  franchiseStatus?: string;
  franchise: FranchiseAccount;
}

export const fetchFranchiseProfile = async (): Promise<FranchiseProfileResponse> => {
  const response = await axiosInstance.get<FranchiseProfileResponse>(
    "/franchise/profile",
  );
  return response.data;
};
