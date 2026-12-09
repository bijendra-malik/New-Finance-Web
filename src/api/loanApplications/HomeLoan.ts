import { postLoanApplication } from "./shared";
import type {
  ApplicantDetails,
  CoApplicantDetails,
  BusinessFinancials,
  BusinessIdentity,
  BusinessLocation,
  ExistingLoanAmounts,
  ExistingLoanPortfolio,
  LoanDocumentMeta,
  SalariedEmploymentDetails,
} from "./shared";

// Home Loan Aligned with the backend's HomeLoan document (POST /home-loan/apply, GET /home-loan/applications). transactionBankName is a plain string for a single bank, or an object for "Multiple Transaction Banks".

interface HomeLoanPayload
  extends ApplicantDetails, CoApplicantDetails,
    ExistingLoanAmounts,
    ExistingLoanPortfolio,
    SalariedEmploymentDetails,
    BusinessIdentity,
    BusinessFinancials,
    BusinessLocation {
  product: "home";
  loanAmount: number;
  loanTenure: number;
  buyingPropertyType?: string;
  buyingPropertyTypeOther?: string;
  buyingPropertyAge?: number;
  buyingPropertyState?: string;
  buyingPropertyCity?: string;
  buyingPropertyPincode?: string;
  employmentType: string;
  // "<select> Other" companions the shared field groups do not carry.
  companyType?: string;
  companyTypeOther?: string;
  salaryReceivedAsOther?: string;
  salaryBankNameOther?: string;
  businessTypeOther?: string;
  natureOfBusinessOther?: string;
  industryTypeOther?: string;
  transactionBankOther?: string;
  professionOther?: string;
  residenceStatusOther?: string;
  businessPlaceStatusOther?: string;
}

export interface HomeLoanApplication extends HomeLoanPayload, LoanDocumentMeta {
  user?: string;
}
// ── API Call ────────────────────────────────────────────────────────────────

export const applyHomeLoan = (payload: HomeLoanPayload) =>
  postLoanApplication<HomeLoanApplication>(payload);
