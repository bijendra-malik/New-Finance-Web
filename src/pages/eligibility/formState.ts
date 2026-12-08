import { type ProductSpec } from "./models";
import { GOLD_MAX_TENURE_MONTHS } from "./models/config";
import { ALL_EMPLOYMENT_TYPES, SALARIED, SELF_EMPLOYMENT } from "../../constants/masters";

import { formatINRRounded } from "../../utils/formatters";

export const MIN_MONTHLY_INCOME = 1_000;
export const MIN_ANNUAL_INCOME = MIN_MONTHLY_INCOME * 12;

export const OCCUPATIONS = ALL_EMPLOYMENT_TYPES;
export const BUSINESS_OCCUPATIONS = SELF_EMPLOYMENT;
export const INCOME_COPY: Record<string, { label: string; hint: string }> = {
  [SALARIED]: { label: "Monthly Net Income", hint: "Take Home Salary After Deduction" },
  ...Object.fromEntries(
    SELF_EMPLOYMENT.map((type) => [
      type,
      { label: "Annual net profit", hint: "Net Profit After Tax Deduction" },
    ]),
  ),
};
export const incomeIsAnnual = (occupation: string): boolean => occupation !== SALARIED;

export const incomeCopyFor = (occupation: string) => INCOME_COPY[occupation] ?? INCOME_COPY[SALARIED];

export const toMonthlyIncome = (value: number, occupation: string): number =>
  incomeIsAnnual(occupation) ? value / 12 : value;

export const incomeFloorError = (value: number, occupation: string, subject = ""): string => {
  if (toMonthlyIncome(value, occupation) >= MIN_MONTHLY_INCOME) return "";
  const annual = incomeIsAnnual(occupation);
  const floor = annual ? MIN_ANNUAL_INCOME : MIN_MONTHLY_INCOME;
  const article = annual ? "an " : "a ";
  return `Enter ${subject ? `${subject} ` : article}${annual ? "annual net profit" : "monthly net income"} of at least ${formatINRRounded(floor)}`;
};

export const LAP_PROPERTY_TYPES = ["Residential", "Commercial", "Industrial", "Other"] as const;
export const LAP_CITIES = [
  { value: "A", label: "Metropolitan" },
  { value: "B", label: "Large City" },
  { value: "C", label: "Smaller Town" },
] as const;
export const LAP_USAGES = ["Self-occupied", "Rented Out"] as const;

export const CARATS = [24, 22, 20, 18] as const;

export const num = (value: string): number => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

export const maxTenureFor = (product: ProductSpec): number =>
  product.family === "gold" ? GOLD_MAX_TENURE_MONTHS : product.maxTenureMonths;

export interface FormState {
  occupation: string;
  dob: string;
  monthlyIncome: string;
  lapPropertyType: string;
  lapPropertyOther: string;
  lapCity: string;
  lapUsage: string;
  lapRent: string;
  lapExistingLoan: string;
  lrdRent: string;
  lrdLeaseYears: string;
  lrdPropertyValue: string;
  eduFees: string;
  eduHostel: string;
  eduOther: string;
  eduScholarship: string;
  projectCost: string;
  projectContribution: string;
  projectCashFlow: string;
  commercialRent: string;
  existingEmi: string;
  coApplicantIncome: string;
  coApplicantOccupation: string;
  coApplicantEmi: string;
  propertyValue: string;
  turnover: string;
  vehiclePrice: string;
  vehicleCompany: string;
  vehicleModel: string;
  commercialCoApplicant: string;
  wcCurrentAssets: string;
  wcCurrentLiabilities: string;
  wcExistingLimit: string;
  goldGrams: string;
  goldCarat: number;
  goldRate: string;
  stock: string;
  debtors: string;
  otherCurrentLiabilities: string;
  odExistingLimit: string;
  creditScore: string;
  shareValue: string;
  shareExposure: string;
  fullName: string;
  mobile: string;
  email: string;
  authorized: boolean;
}

export const INITIAL_FORM: FormState = {
  occupation: "Salaried",
  dob: "",
  monthlyIncome: "",
  lapPropertyType: "Residential",
  lapPropertyOther: "",
  lapCity: "A",
  lapUsage: "Self-occupied",
  lapRent: "",
  lapExistingLoan: "",
  lrdRent: "",
  lrdLeaseYears: "",
  lrdPropertyValue: "",
  commercialCoApplicant: "",
  wcCurrentAssets: "",
  wcCurrentLiabilities: "",
  wcExistingLimit: "",
  eduFees: "",
  eduHostel: "",
  eduOther: "",
  eduScholarship: "",
  projectCost: "",
  projectContribution: "",
  projectCashFlow: "",
  commercialRent: "",
  existingEmi: "",
  coApplicantIncome: "",
  coApplicantOccupation: "Salaried",
  coApplicantEmi: "",
  propertyValue: "",
  turnover: "",
  vehiclePrice: "",
  vehicleCompany: "",
  vehicleModel: "",
  goldGrams: "",
  goldCarat: 22,
  goldRate: "",
  stock: "",
  debtors: "",
  otherCurrentLiabilities: "",
  odExistingLimit: "",
  creditScore: "",
  shareValue: "",
  shareExposure: "",
  fullName: "",
  mobile: "",
  email: "",
  authorized: false,
};

export const placeholderWith = (hint?: string, placeholder?: string): string | undefined =>
  hint ?? placeholder;

export const SERIF = { fontFamily: "var(--font-serif)" } as const;

export const fieldClass = (hasError?: string, background = "bg-(--surface-muted)", textColor = "text-slate-900") =>
  `w-full rounded-xl border ${background} px-3 py-2.5 text-sm font-semibold ${textColor} outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:ring-2 ${
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-100"
      : "border-slate-200 hover:border-slate-300 focus:border-(--brand-teal) focus:ring-(--brand-teal-33)"
  }`;
