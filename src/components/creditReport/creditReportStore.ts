import {
  CREDIT_BUREAUS,
  creditBureauById,
  type CreditBureauId,
  type CreditBureauOption,
} from "../../constants/creditBureaus";
import type {
  CreditScoreOrderResponse,
  CreditScoreProductsResponse,
  CreditScoreStatusResponse,
  PayuParams,
} from "../../api/creditScore";
import { isValidScore } from "../loan-eligibility/creditScoreEvaluation";
import {
  readSession,
  readStorage,
  removeSession,
  writeSession,
  writeStorage,
} from "../../utils/storage";

export interface CreditReportResult {
  bureauId: CreditBureauId;
  bureauName: string;
  shortName: string;
  price: number;
  priceLabel: string;
  score: number;
  reference: string;
  generatedAt: string;
  orderId?: string;
  status?: string;
  reportUrl?: string;
  paymentStatus?: string;
  provider?: string;
  checkedAt?: string;
  bandLabel?: string;
  reportData?: unknown;
}

export interface CreditReportOrder {
  orderId: string;
  bureauId: CreditBureauId;
  bureauName: string;
  shortName: string;
  amount: number;
  priceLabel: string;
  status: string;
  payuAction?: string;
  payuParams?: PayuParams;
  score?: number;
  reportUrl?: string;
  paymentStatus?: string;
  provider?: string;
  checkedAt?: string;
  bandLabel?: string;
  reportData?: unknown;
  message?: string;
  updatedAt: string;
}

const RETURN_PATH_KEY = "indexia_credit_report_return_path";
const PENDING_PAYMENT_KEY = "indexia_credit_report_pending_payment";

export interface PendingPaymentCheckout {
  orderId: string;
  payuAction: string;
  payuParams: PayuParams;
}

export const savePendingPayment = (
  orderId: string,
  payuAction: string,
  payuParams: PayuParams,
): void => {
  if (!orderId) return;
  writeSession(PENDING_PAYMENT_KEY, JSON.stringify({ orderId, payuAction, payuParams }));
};

export const readPendingPayment = (orderId: string): PendingPaymentCheckout | null => {
  if (!orderId) return null;
  const raw = readSession(PENDING_PAYMENT_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<PendingPaymentCheckout>;
    if (
      parsed.orderId === orderId &&
      typeof parsed.payuAction === "string" &&
      parsed.payuAction &&
      parsed.payuParams &&
      typeof parsed.payuParams === "object"
    ) {
      return { orderId, payuAction: parsed.payuAction, payuParams: parsed.payuParams };
    }
  } catch {
    // Ignore malformed saved payment details.
  }
  return null;
};

export const clearPendingPayment = (orderId?: string): void => {
  if (orderId) {
    const saved = readPendingPayment(orderId);
    if (!saved) return;
  }
  removeSession(PENDING_PAYMENT_KEY);
};

export const saveCreditOrderReturnPath = (path: string): void => {
  const safePath = path.startsWith("/") && !path.startsWith("/know-your-score") ? path : "/";
  writeStorage(RETURN_PATH_KEY, safePath);
};

export const readCreditOrderReturnPath = (): string => {
  const saved = readStorage(RETURN_PATH_KEY);
  return saved && saved.startsWith("/") && !saved.startsWith("/know-your-score") ? saved : "/";
};

const PAID_STATUSES = new Set([
  "paid",
  "success",
  "succeeded",
  "completed",
  "complete",
  "report_ready",
  "ready",
  "processing",
]);

export const isPaymentSuccessful = (status: string | undefined): boolean =>
  typeof status === "string" && PAID_STATUSES.has(status.trim().toLowerCase());

export const formatOrderStatus = (status: string): string => {
  const cleaned = status.replace(/_/g, " ").trim();
  if (!cleaned) return "Pending";
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
};

interface PaymentErrorInfo {
  title: string;
  message: string;
}

export const getPaymentErrorInfo = (status: string): PaymentErrorInfo => {
  const normalized = status.trim().toLowerCase();

  if (
    normalized === "cancelled" ||
    normalized === "canceled" ||
    normalized === "usercancelled" ||
    normalized === "aborted"
  ) {
    return {
      title: "Payment Cancelled",
      message: "Your payment was cancelled. No amount was charged. Please try again to view your credit score.",
    };
  }

  if (normalized === "failed" || normalized === "payment_failed" || normalized === "bounced") {
    return {
      title: "Payment Failed",
      message: "Your payment failed. Please try again or use a different payment method.",
    };
  }

  if (normalized === "declined") {
    return {
      title: "Payment Declined",
      message: "Your bank or payment provider declined the transaction. Please try again.",
    };
  }

  if (normalized === "expired" || normalized === "timeout" || normalized === "timed_out") {
    return {
      title: "Payment Expired",
      message: "Your payment session timed out before completion. Please start a new payment.",
    };
  }

  if (normalized === "pending_payment" || normalized === "pending" || normalized === "initiated") {
    return {
      title: "Payment Pending",
      message: "Your payment is still pending. Please complete payment to view your credit score.",
    };
  }

  return {
    title: "Payment Not Completed",
    message: `Payment could not be verified (status: ${formatOrderStatus(status)}). Please try again.`,
  };
};

export const submitPayuCheckout = (payuAction: string, payuParams: PayuParams): void => {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = payuAction;
  form.style.display = "none";

  for (const [name, value] of Object.entries(payuParams)) {
    if (value == null) continue;
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = String(value);
    form.appendChild(input);
  }

  document.body.appendChild(form);
  form.submit();
};

export const toCreditReportResult = (order: CreditReportOrder): CreditReportResult | null => {
  if (typeof order.score !== "number" || !isValidScore(order.score)) return null;
  const bureau = creditBureauById(order.bureauId) ?? CREDIT_BUREAUS[0];
  return {
    bureauId: bureau.id,
    bureauName: order.bureauName || bureau.name,
    shortName: order.shortName || bureau.shortName,
    price: order.amount || bureau.price,
    priceLabel: order.priceLabel || bureau.priceLabel,
    score: order.score,
    reference: order.orderId,
    generatedAt: order.updatedAt,
    orderId: order.orderId,
    status: order.status,
    reportUrl: order.reportUrl,
    paymentStatus: order.paymentStatus,
    provider: order.provider,
    checkedAt: order.checkedAt,
    bandLabel: order.bandLabel,
    reportData: order.reportData,
  };
};

/** Merge live GET /credit-score/products response onto default bureau definitions. */
export const mergeCreditScoreProducts = (
  response: CreditScoreProductsResponse,
): readonly CreditBureauOption[] => {
  const products = Array.isArray(response?.products) ? response.products : [];
  if (products.length === 0) return CREDIT_BUREAUS;

  return CREDIT_BUREAUS.map((bureau) => {
    const match = products.find(
      (item) => String(item.bureau ?? "").toLowerCase() === bureau.id,
    );
    if (!match) return bureau;

    const apiPrice =
      typeof match.price === "number" && Number.isFinite(match.price) && match.price > 0
        ? match.price
        : bureau.price;

    return {
      ...bureau,
      shortName: typeof match.label === "string" && match.label.trim()
        ? match.label.trim()
        : bureau.shortName,
      price: apiPrice,
      priceLabel: `₹${apiPrice}`,
      advantages: bureau.advantages.map((point) =>
        bureau.id === "crif" ? point.replace(/₹\d+/, `₹${apiPrice}`) : point,
      ),
    };
  });
};

export const extractOrderDetails = (
  response: CreditScoreOrderResponse,
  bureauId: CreditBureauId,
  bureaus: readonly CreditBureauOption[] = CREDIT_BUREAUS,
): CreditReportOrder => {
  const bureau =
    bureaus.find((item) => item.id === bureauId) ?? creditBureauById(bureauId) ?? CREDIT_BUREAUS[0];
  const amount =
    typeof response.amount === "number" && Number.isFinite(response.amount)
      ? response.amount
      : bureau.price;

  return {
    orderId: response.orderId ?? "",
    bureauId: bureau.id,
    bureauName: bureau.name,
    shortName: bureau.shortName,
    amount,
    priceLabel: `₹${amount}`,
    status: "pending_payment",
    payuAction: response.payuAction,
    payuParams: response.payuParams,
    message: typeof response.message === "string" ? response.message : undefined,
    updatedAt: new Date().toISOString(),
  };
};

export const mergeOrderStatus = (
  existing: CreditReportOrder,
  response: CreditScoreStatusResponse,
): CreditReportOrder => {
  const bureauId: CreditBureauId =
    response.bureau === "cibil" || response.bureau === "crif"
      ? response.bureau
      : existing.bureauId;
  const amount =
    typeof response.amount === "number" && Number.isFinite(response.amount)
      ? response.amount
      : existing.amount;

  return {
    ...existing,
    bureauId,
    amount,
    priceLabel: `₹${amount}`,
    status: typeof response.status === "string" && response.status ? response.status : existing.status,
    score: typeof response.score === "number" ? response.score : existing.score,
    reportUrl: typeof response.reportUrl === "string" ? response.reportUrl : existing.reportUrl,
    paymentStatus: typeof response.paymentStatus === "string" ? response.paymentStatus : existing.paymentStatus,
    provider: typeof response.provider === "string" ? response.provider : existing.provider,
    checkedAt: typeof response.checkedAt === "string" ? response.checkedAt : existing.checkedAt,
    bandLabel:
      typeof response.band?.label === "string" && response.band.label
        ? response.band.label
        : existing.bandLabel,
    reportData: response.reportData !== undefined ? response.reportData : existing.reportData,
    payuAction:
      typeof response.payuAction === "string" && response.payuAction
        ? response.payuAction
        : existing.payuAction,
    payuParams:
      response.payuParams && typeof response.payuParams === "object"
        ? (response.payuParams as PayuParams)
        : existing.payuParams,
    message: typeof response.message === "string" ? response.message : existing.message,
    updatedAt: new Date().toISOString(),
  };
};
