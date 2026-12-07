import { postLoanApplication } from "./shared";
import type {
  ApplicantDetails,
  BusinessFinancials,
  BusinessIdentity,
  BusinessLocation,
  ExistingLoanAmounts,
  ExistingLoanPortfolio,
  LoanApplicationStatus,
} from "./shared";

// ── Business Loan ─────────────────────────────────────────────────────────────

interface BusinessLoanPayload
  extends ApplicantDetails,
    ExistingLoanAmounts,
    ExistingLoanPortfolio,
    BusinessIdentity,
    BusinessFinancials,
    BusinessLocation {
  product: "business";
  loanAmount: number;
  loanTenure: number;
  employmentType: string;
  // "<select> Other" companions the shared field groups do not carry.
  businessTypeOther?: string;
  natureOfBusinessOther?: string;
  industryTypeOther?: string;
  professionOther?: string;
  residenceStatusOther?: string;
  businessPlaceStatusOther?: string;
  transactionBankName?: string;
  transactionBankOther?: string;
}

export interface BusinessLoanApplication extends ApplicantDetails, ExistingLoanAmounts, ExistingLoanPortfolio, BusinessIdentity, BusinessLocation {
  _id: string;
  user?: string;
  loanType?: string;
  loanAmount: number;
  loanTenure: number;
  employmentType: string;
  businessEstablishedDate?: string;
  transactionBankName?: string;
  transactionBanks?: string[];
  lastYearTurnover?: number;
  last2YearsTurnover?: number;
  lastYearNetIncome?: number;
  last2YearsNetIncome?: number;
  profession?: string;
  currentYearTurnover?: number;
  priorYearTurnover?: number;
  currentYearNetIncome?: number;
  previousYearNetIncome?: number;
  existingBanksOther?: string[];
  existingLoanTypesOther?: string[];
  status: LoanApplicationStatus;
  createdAt: string;
  updatedAt: string;
}
// ── API Call ────────────────────────────────────────────────────────────────

export const applyBusinessLoan = (payload: BusinessLoanPayload) =>
  postLoanApplication<BusinessLoanApplication>(payload);
