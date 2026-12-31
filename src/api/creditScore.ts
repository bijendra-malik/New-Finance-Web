import axiosInstance from "./axiosInstance";
import { readApiFailure, type ApiFailure } from "./apiFailure";

type CreditScoreApiBureau = "cibil" | "crif";

/** A bureau product returned by GET /credit-score/products. */
interface CreditScoreProduct {
  bureau: CreditScoreApiBureau | string;
  label: string;
  price: number;
  [key: string]: unknown;
}

export interface CreditScoreProductsResponse {
  success: boolean;
  products: CreditScoreProduct[];
  message?: string;
}

/** Request body for POST /credit-score/order. */
interface CreditScoreOrderPayload {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  bureau: CreditScoreApiBureau;
  consent: boolean;
}

/** Hidden form parameters returned by POST /credit-score/order for PayU checkout. */
export interface PayuParams {
  key: string;
  txnid: string;
  amount: string;
  productinfo: string;
  firstname: string;
  email: string;
  phone: string;
  surl: string;
  furl: string;
  udf1?: string;
  udf2?: string;
  hash: string;
  [key: string]: string | undefined;
}

export interface CreditScoreOrderResponse {
  success: boolean;
  orderId: string;
  amount: number;
  payuAction: string;
  payuParams: PayuParams;
  message?: string;
}

export interface CreditScoreStatusResponse {
  success: boolean;
  orderId: string;
  status: string;
  bureau: CreditScoreApiBureau | string;
  amount: number;
  score?: number;
  band?: { key?: string; label?: string };
  provider?: string;
  paymentStatus?: string;
  checkedAt?: string;
  reportUrl?: string;
  reportData?: unknown;
  message?: string;
  [key: string]: unknown;
}

const FALLBACK_MESSAGE =
  "Unable to reach the credit score service right now. Please try again in a moment.";

/**
 * Fetch available credit score products.
 * GET /credit-score/products
 */
export const getCreditScoreProducts = async (): Promise<CreditScoreProductsResponse> => {
  const response = await axiosInstance.get<CreditScoreProductsResponse>(
    "/credit-score/products",
  );
  return response.data;
};

/**
 * Create a credit score report order and receive PayU checkout parameters.
 * POST /credit-score/order
 */
export const createCreditScoreOrder = async (
  payload: CreditScoreOrderPayload,
): Promise<CreditScoreOrderResponse> => {
  const response = await axiosInstance.post<CreditScoreOrderResponse>(
    "/credit-score/order",
    payload,
  );
  return response.data;
};

/**
 * Check the status (and score/report when ready) of a credit score order.
 * GET /credit-score/status/:orderId
 */
export const getCreditScoreOrderStatus = async (
  orderId: string,
): Promise<CreditScoreStatusResponse> => {
  const response = await axiosInstance.get<CreditScoreStatusResponse>(
    `/credit-score/status/${encodeURIComponent(orderId)}`,
  );
  return response.data;
};

export const readCreditScoreError = (error: unknown): ApiFailure =>
  readApiFailure(error, FALLBACK_MESSAGE);
