import type { EmploymentFormValues } from "../../../../components/form/employmentForm";

export interface IdentityFields {
  fullName: string;
  mobile: string;
  email: string;
  dob: string;
  panNumber: string;
}

export interface ResidenceFields {
  state: string;
  city: string;
  pincode: string;
  residenceStatus: string;
  residenceStatusOther: string;
}

export interface LoanRequirementFields {
  loanAmount: number;
  loanTenureYears: number;
  loanTenureYearsCustom: number;
}

export interface ExposureFields {
  existingEMI: string;
  existingLoanAmount: string;
  existingBanks: string[];
  existingBanksOther: string[];
  existingLoanTypes: string[];
  existingLoanTypesOther: string[];
}

export interface CoApplicantFields {
  coApplicantFullName: string;
  coApplicantMobile: string;
  coApplicantEmail: string;
  coApplicantDob: string;
  coApplicantPan: string;
  coApplicantIncome: string;
  coApplicantEmi: string;
}

export type BaseFormState = IdentityFields &
  ResidenceFields &
  LoanRequirementFields &
  ExposureFields &
  CoApplicantFields;

/** Employment inputs that must be cleared when the employment type changes. */
export const EMPLOYMENT_BRANCH_FIELDS = [
  "companyName", "companyType", "companyTypeOther", "monthlyNetSalary",
  "salaryReceivedAs", "salaryBankName", "salaryBankNameOther",
  "businessName", "businessType", "businessTypeOther",
  "gstNumber", "companyPanNumber", "natureOfBusiness", "natureOfBusinessOther",
  "industryType", "industryTypeOther", "subIndustry",
  "businessEstablishedDate", "transactionBankName", "transactionBankNameOther", "transactionBanks",
  "lastYearTurnover", "last2YearsTurnover", "lastYearNetIncome", "last2YearsNetIncome",
  "profession", "professionOther",
  "currentYearTurnover", "priorYearTurnover", "currentYearNetIncome", "previousYearNetIncome",
] as const;

export const EMPLOYMENT_BRANCH_FIELDS_WITH_PLACE = [
  ...EMPLOYMENT_BRANCH_FIELDS,
  "businessState", "businessCity", "businessPincode", "businessPlaceStatus", "businessPlaceStatusOther",
] as const;

export const initialEmploymentFields = (): EmploymentFormValues => ({
  employmentType: "",
  companyName: "",
  companyType: "",
  companyTypeOther: "",
  monthlyNetSalary: 0,
  salaryReceivedAs: "",
  salaryBankName: "",
  salaryBankNameOther: "",
  businessName: "",
  businessType: "",
  businessTypeOther: "",
  gstNumber: "",
  companyPanNumber: "",
  natureOfBusiness: "",
  natureOfBusinessOther: "",
  industryType: "",
  industryTypeOther: "",
  subIndustry: "",
  businessEstablishedDate: "",
  transactionBankName: "",
  transactionBankNameOther: "",
  transactionBanks: [],
  lastYearTurnover: 0,
  last2YearsTurnover: 0,
  lastYearNetIncome: 0,
  last2YearsNetIncome: 0,
  profession: "",
  professionOther: "",
  currentYearTurnover: 0,
  priorYearTurnover: 0,
  currentYearNetIncome: 0,
  previousYearNetIncome: 0,
  businessState: "",
  businessCity: "",
  businessPincode: "",
  businessPlaceStatus: "",
  businessPlaceStatusOther: "",
  existingEMI: "",
});

export const initialBaseForm = (
  account?: { name?: string; mobile?: string; email?: string },
  userName = "",
  userEmail = "",
): BaseFormState => ({
  fullName: account?.name || userName,
  mobile: account?.mobile || "",
  email: account?.email || userEmail,
  dob: "",
  panNumber: "",
  state: "",
  city: "",
  pincode: "",
  residenceStatus: "",
  residenceStatusOther: "",
  loanAmount: 0,
  loanTenureYears: 0,
  loanTenureYearsCustom: 0,
  existingEMI: "",
  existingLoanAmount: "",
  existingBanks: [],
  existingBanksOther: [],
  existingLoanTypes: [],
  existingLoanTypesOther: [],
  coApplicantFullName: "",
  coApplicantMobile: "",
  coApplicantEmail: "",
  coApplicantDob: "",
  coApplicantPan: "",
  coApplicantIncome: "",
  coApplicantEmi: "",
});
