import { postLoanApplication } from "./shared";
import type { ApplicantDetails, ExistingLoanAmounts, ExistingLoanPortfolio, LoanApplicationStatus } from "./shared";

// ── Types (aligned with the backend's PersonalLoan document) ──────────────────

interface PersonalLoanPayload
  extends ApplicantDetails, ExistingLoanAmounts, ExistingLoanPortfolio {
  product: "personal";
  loanAmount: number;
  loanTenure: number; // years
  employmentType: string;
  companyName?: string;
  companyType?: string;
  companyTypeOther?: string;
  monthlySalary?: number;
  salaryReceivedAs?: string;
  salaryReceivedAsOther?: string;
  salaryBankName?: string;
  salaryBankNameOther?: string;
  residenceStatusOther?: string;
}

export interface PersonalLoanApplication extends ApplicantDetails, ExistingLoanAmounts, ExistingLoanPortfolio {
  _id: string;
  user?: string;
  loanType?: string;
  loanAmount: number;
  loanTenure: number;
  employmentType: string;
  companyName?: string;
  companyType?: string;
  monthlySalary?: number;
  salaryReceivedAs?: string;
  salaryBankName?: string;
  status: LoanApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

// ── API Call ────────────────────────────────────────────────────────────────

export const applyPersonalLoan = (payload: PersonalLoanPayload) =>
  postLoanApplication<PersonalLoanApplication>(payload);
