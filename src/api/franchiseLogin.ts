import axiosInstance from "./axiosInstance";
import type { FranchiseAccount } from "./franchiseProfile";

// POST /franchise/login
interface FranchiseLoginPayload {
  franchiseId: string;
  password: string;
}

interface FranchiseLoginResponse {
  success: boolean;
  message: string;
  token?: string;
  franchise?: FranchiseAccount;
}

export const loginFranchise = async (
  payload: FranchiseLoginPayload,
): Promise<FranchiseLoginResponse> => {
  const response = await axiosInstance.post<FranchiseLoginResponse>(
    "/franchise/login",
    payload,
  );
  return response.data;
};
