import axiosInstance from "./axiosInstance";

// GET /franchise/plans
export interface FranchisePlansResponse {
  success: boolean;
  message?: string;
  bestValueCode?: string | null;
  bestValueIsPinned?: boolean;
  selectedPlanCode?: string | null;
  plans: {
    _id?: string;
    code?: string;
    currency?: string;
    durationMonths?: number;
    features?: string[];
    fee?: number;
    gstPercent?: number;
    isActive?: boolean;
    isBestValue?: boolean;
    name?: string | null;
    renewalFee?: number | null;
    renewalNote?: string | null;
    sortOrder?: number;
    validityLabel?: string | null;
  }[];
}

export const fetchFranchisePlans = async (): Promise<FranchisePlansResponse> => {
  const response = await axiosInstance.get<FranchisePlansResponse>(
    "/franchise/plans",
  );
  return response.data;
};
