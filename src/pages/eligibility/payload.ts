import type { ProductSpec } from "./models";
import type { FormState } from "./formState";

const toNumber = (value: string): number => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

const FORM_FIELDS_FOR_PRODUCT: Readonly<Record<string, readonly (keyof FormState)[]>> = {
  personal: ["monthlyIncome", "existingEmi"],
  business: ["monthlyIncome", "existingEmi"],
  home: ["monthlyIncome", "existingEmi", "propertyValue", "coApplicantIncome", "coApplicantEmi"],
  lap: [
    "lapPropertyType",
    "lapPropertyOther",
    "lapCity",
    "lapUsage",
    "lapRent",
    "lapExistingLoan",
    "monthlyIncome",
    "existingEmi",
    "propertyValue",
    "coApplicantIncome",
    "coApplicantEmi",
  ],
  vehicleLoan: [
    "monthlyIncome",
    "existingEmi",
    "vehiclePrice",
    "vehicleCompany",
    "vehicleModel",
    "coApplicantIncome",
    "coApplicantEmi",
  ],
  educationLoan: ["eduFees", "eduHostel", "eduOther", "eduScholarship", "monthlyIncome", "existingEmi"],
  projectLoan: ["projectCost", "projectContribution", "projectCashFlow"],
  commercialPurchase: [
    "propertyValue",
    "commercialRent",
    "monthlyIncome",
    "existingEmi",
    "commercialCoApplicant",
    "coApplicantEmi",
  ],
  leaseRentalDiscounting: ["lrdRent", "lrdLeaseYears", "lrdPropertyValue"],
  goldLoan: ["goldGrams", "goldRate", "monthlyIncome", "existingEmi", "coApplicantIncome", "coApplicantEmi"],
  loanAgainstShares: [
    "shareValue",
    "shareExposure",
    "monthlyIncome",
    "existingEmi",
    "coApplicantIncome",
    "coApplicantEmi",
  ],
  workingCapital: [
    "turnover",
    "wcCurrentAssets",
    "wcCurrentLiabilities",
    "existingEmi",
    "wcExistingLimit",
    "coApplicantIncome",
    "coApplicantEmi",
  ],
  odCcLimit: [
    "turnover",
    "stock",
    "debtors",
    "otherCurrentLiabilities",
    "odExistingLimit",
    "existingEmi",
  ],
};

/** Fields the service reads as text, not numbers. */
const TEXT_FIELDS: ReadonlySet<string> = new Set([
  "lapPropertyType",
  "lapPropertyOther",
  "lapCity",
  "lapUsage",
  "vehicleCompany",
  "vehicleModel",
]);

/** Names the service uses when they differ from the form field names. */
const API_NAME: Readonly<Record<string, string>> = {
  vehicleCompany: "vehicleCompanyName",
  vehicleModel: "vehicleModelNumber",
};

// Build the body for POST /eligibility/calculator/:productSlug.
export const buildEligibilityPayload = (
  product: ProductSpec,
  form: FormState,
): Record<string, unknown> => {
  const payload: Record<string, unknown> = {
    fullName: form.fullName.trim(),
    mobile: form.mobile,
    email: form.email.trim(),
    dob: form.dob,
    creditScore: toNumber(form.creditScore),
    authorized: form.authorized,
  };

  for (const field of FORM_FIELDS_FOR_PRODUCT[product.key] ?? []) {
    const apiName = API_NAME[field] ?? field;
    const value = form[field];
    payload[apiName] = TEXT_FIELDS.has(field) ? String(value).trim() : toNumber(String(value));
  }

  if (product.key === "business") {
    payload.annualIncome = toNumber(form.monthlyIncome);
    delete payload.monthlyIncome;
  }

  if (product.family === "turnover" || product.family === "wc") {
    // Both working capital forms ask for turnover, not a monthly income.
    payload.monthlyIncome = Math.round(toNumber(form.turnover) / 12);
  }

  return payload;
};

/** Map a service field error back to the form field that holds it. */
export const FORM_FIELD_FOR_API_FIELD: Readonly<Record<string, string>> = {
  annualIncome: "monthlyIncome",
  vehicleCompanyName: "vehicleCompany",
  vehicleModelNumber: "vehicleModel",
};
