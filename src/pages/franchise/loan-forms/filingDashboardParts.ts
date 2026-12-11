import type { ReactNode } from "react";
import type { FranchiseCustomer } from "../../../api/franchiseCustomers";
import type { LockableField } from "../../../utils/accountProfile";
import {
  readPendingCreditScoreDraft,
  type PendingCreditScoreDraft,
} from "../../../utils/applicationFlowState";

export type StepKey = "client" | "form" | "credit-score";

export interface StepMeta {
  key: StepKey;
  label: string;
  short: string;
  icon: ReactNode;
  desc: string;
}

export const asText = (value: unknown): string => {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
};

/** The identity fields the customer record fills into the form. */
export const customerIdentity = (
  customer: FranchiseCustomer,
): Partial<Record<LockableField, string>> => {
  const candidates: [LockableField, string][] = [
    ["fullName", asText(customer.fullName)],
    ["mobile", asText(customer.mobile).replace(/\D/g, "").slice(-10)],
    ["email", asText(customer.email).toLowerCase()],
    ["dob", asText(customer.dob).slice(0, 10)],
    ["panNumber", asText(customer.panNumber).toUpperCase()],
    ["state", asText(customer.state)],
    ["city", asText(customer.city)],
    ["pincode", asText(customer.pincode)],
  ];
  return candidates.reduce<Partial<Record<LockableField, string>>>((acc, [key, value]) => {
    if (value) acc[key] = value;
    return acc;
  }, {});
};

/**
 * The draft an owner has awaiting a credit score. `revision` is the subscription
 * tick — it re-runs the read when the draft changes, so it must stay a
 * dependency of the memo that calls this.
 */
export const pendingDraftFor = (
  owner: string | null,
  revision: number,
): PendingCreditScoreDraft | null => {
  void revision;
  return owner ? readPendingCreditScoreDraft(owner) : null;
};
