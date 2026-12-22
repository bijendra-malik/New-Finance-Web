import { EMAIL_REGEX, MOBILE_REGEX } from "../../utils/validation";
import { incomeFloorError, num, type FormState } from "./formState";
import { SALARIED } from "../../constants/masters";
import { PROJECT_MIN_CONTRIBUTION, type ProductSpec } from "./models";

/** What the form checks need to know about the product and the visitor. */
export interface EligibilityInput {
  product: ProductSpec;
  form: FormState;
  occupation: string;
  age: number;
  hasCoApplicant: boolean;
  coApplicantIncomeField: "coApplicantIncome" | "commercialCoApplicant";
}

const coApplicantIncomeError = (input: EligibilityInput): string => {
  const { form, coApplicantIncomeField } = input;
  return incomeFloorError(
    num(form[coApplicantIncomeField]),
    SALARIED,
    "the co-applicant's",
  );
};

/** Field name → message. An empty object means the form can be sent. */
export const validateEligibility = (input: EligibilityInput): Record<string, string> => {
  const { product, form, occupation, age, hasCoApplicant, coApplicantIncomeField } = input;
  const next: Record<string, string> = {};

  if (product.family === "term") {
    const applicantIncomeError = incomeFloorError(num(form.monthlyIncome), occupation);
    if (applicantIncomeError) next.monthlyIncome = applicantIncomeError;
    if (product.asset && num(form[product.asset.field]) <= 0) {
      next[product.asset.field] = `Enter the ${product.asset.label.toLowerCase()}`;
    }
    if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
    if (product.key === "lap" && form.lapPropertyType === "Other" && !form.lapPropertyOther.trim()) {
      next.lapPropertyOther = "Name the property type";
    }
    if (product.key === "lap" && form.lapUsage === "Rented Out" && num(form.lapRent) <= 0) {
      next.lapRent = "Enter the monthly rent received";
    }
  }
  if (product.family === "lrd") {
    const leaseYears = num(form.lrdLeaseYears);
    if (num(form.lrdRent) <= 0) next.lrdRent = "Enter the monthly rent your tenant pays";
    if (leaseYears <= 0) next.lrdLeaseYears = "Enter the lease left to run in years";
    if (num(form.lrdPropertyValue) <= 0) next.lrdPropertyValue = "Enter the property's market value";
  }
  if (product.family === "education") {
    if (num(form.eduFees) <= 0) next.eduFees = "Enter the course fees";
    const guardianIncomeError = incomeFloorError(
      num(form.monthlyIncome),
      SALARIED,
      "the guardian's",
    );
    if (guardianIncomeError) next.monthlyIncome = guardianIncomeError;
    if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
  }
  if (product.family === "project") {
    if (num(form.projectCost) <= 0) next.projectCost = "Enter the total project cost";
    else if (num(form.projectContribution) <= 0) {
      next.projectContribution = "Enter the promoter's own contribution";
    } else if (num(form.projectContribution) < num(form.projectCost) * PROJECT_MIN_CONTRIBUTION) {
      next.projectContribution = `Promoter contribution must be at least ${Math.round(PROJECT_MIN_CONTRIBUTION * 100)}% of the project cost`;
    }
  }
  if (product.family === "commercial") {
    if (num(form.propertyValue) <= 0) next.propertyValue = "Enter the commercial property's market value";
    const applicantIncomeError = incomeFloorError(num(form.monthlyIncome), occupation, "the applicant's");
    if (applicantIncomeError) next.monthlyIncome = applicantIncomeError;
    if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
  }
  if (product.family === "turnover") {
    if (num(form.turnover) <= 0) next.turnover = "Enter your annual business turnover";
    if (num(form.wcCurrentAssets) <= 0) {
      next.wcCurrentAssets = "Enter the eligible current assets for the working capital gap method";
    }
    if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
  }
  if (product.family === "gold") {
    if (num(form.goldGrams) <= 0) next.goldGrams = "Enter the gold weight in grams";
    if (num(form.goldRate) <= 0) next.goldRate = "Enter the rate per gram";
    const applicantIncomeError = incomeFloorError(num(form.monthlyIncome), occupation);
    if (applicantIncomeError) next.monthlyIncome = applicantIncomeError;
    if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
  }
  if (product.family === "wc") {
    if (num(form.turnover) <= 0) next.turnover = "Enter your annual business turnover";
    if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
  }
  if (hasCoApplicant) {
    const error = coApplicantIncomeError(input);
    if (error) next[coApplicantIncomeField] = error;
    if (!form.coApplicantEmi.trim()) next.coApplicantEmi = "Enter the co-applicant's EMIs (0 if none)";
  }

  const score = num(form.creditScore);
  if (!form.creditScore) next.creditScore = "Enter your credit score";
  else if (score < 300 || score > 900) next.creditScore = "Credit scores run from 300 to 900";
  if (product.family === "share") {
    if (num(form.shareValue) <= 0) next.shareValue = "Enter the market value of the shares";
    const applicantIncomeError = incomeFloorError(num(form.monthlyIncome), occupation);
    if (applicantIncomeError) next.monthlyIncome = applicantIncomeError;
    if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
  }

  if (!form.dob) next.dob = "Enter your date of birth";
  else if (age < 0) next.dob = "Date of birth cannot be in the future";
  else if (age < 18) next.dob = "You must be at least 18 years old to apply for a loan";
  else if (age > 65) next.dob = "Applicants must be 65 years or younger";

  if (form.fullName.trim().length < 2) next.fullName = "Enter your full name";
  if (!MOBILE_REGEX.test(form.mobile)) next.mobile = "Enter a valid 10-digit mobile number";
  if (!EMAIL_REGEX.test(form.email.trim())) next.email = "Enter a valid email address";
  if (!form.authorized) next.authorized = "Please accept the terms to continue";

  return next;
};
