import type { LoanKey } from "./loanSlugs";

export type RoiKey = Exclude<LoanKey, "filmFunding" | "npaLoan" | "fdiLoan">;

/** Products that have an ROI in the eligibility calculator. */
export type EligibilityRoiKey = Exclude<RoiKey, "balanceTransfer" | "creditCard">;

/** Products that have an ROI in the EMI calculator. */
export type EmiRoiKey = Exclude<RoiKey, "odCcLimit">;

export const PRODUCT_ROI: Readonly<Record<RoiKey, number>> = {
  personal: 12,
  business: 14,
  home: 8,
  lap: 10.5,
  balanceTransfer: 9,
  projectLoan: 10.5,
  vehicleLoan: 8.5,
  educationLoan: 6,
  creditCard: 18,
  commercialPurchase: 12,
  workingCapital: 12.5,
  leaseRentalDiscounting: 10.5,
  odCcLimit: 10,
  loanAgainstShare: 11,
  goldLoan: 9,
};
