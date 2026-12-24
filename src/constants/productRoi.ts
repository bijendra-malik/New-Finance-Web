import type { LoanKey } from "./loanSlugs";

/** Products that have an ROI in the eligibility calculator. */
export type EligibilityRoiKey = Exclude<
  LoanKey,
  "balanceTransfer" | "creditCard" | "filmFunding" | "npaLoan" | "fdiLoan"
>;

/** Products that have an ROI in the EMI calculator. */
export type EmiRoiKey = Exclude<LoanKey, "odCcLimit" | "filmFunding" | "npaLoan" | "fdiLoan">;

/** Eligibility calculator ROI (% per year), in Loan Product menu order. */
export const ELIGIBILITY_ROI: Readonly<Record<EligibilityRoiKey, number>> = {
  personal: 12,
  business: 14,
  home: 8,
  lap: 10.5,
  projectLoan: 10.5,
  vehicleLoan: 8.5,
  educationLoan: 6,
  commercialPurchase: 12,
  workingCapital: 12.5,
  leaseRentalDiscounting: 10.5,
  odCcLimit: 10,
  loanAgainstShare: 11,
  goldLoan: 9,
};

/** EMI calculator ROI (% per year), in Loan Product menu order. */
export const EMI_ROI: Readonly<Record<EmiRoiKey, number>> = {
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
  loanAgainstShare: 11,
  goldLoan: 9,
};
