import { EMAIL_REGEX, MOBILE_REGEX } from "../../utils/validation";
import { formatINRRounded } from "../../utils/formatters";
import { incomeFloorError, num, type FormState } from "./formState";
import { SALARIED } from "../../constants/masters";
import {
  LRD_ROI,
  LRD_TENURE_YEARS,
  PROJECT_MIN_CONTRIBUTION,
  commercialEligibility,
  educationEligibility,
  goldEligibility,
  lrdEligibility,
  projectEligibility,
  shareEligibility,
  termEligibility,
  turnoverEligibility,
  workingCapitalEligibility,
  type Cap,
  type EligibilityOutcome,
  type ProductSpec,
} from "./models";

export interface AssessmentInput {
  product: ProductSpec;
  form: FormState;
  occupation: string;
  age: number;
  tenureMonths: number;
  applicantIncomeMonthly: number;
  coApplicantIncomeMonthly: number;
  commercialCoApplicantMonthly: number;
  hasCoApplicant: boolean;
  coApplicantIncomeField: "coApplicantIncome" | "commercialCoApplicant";
  lapAssetType: string;
}

const coApplicantIncomeError = (input: AssessmentInput): string => {
  const { form, coApplicantIncomeField } = input;
  return incomeFloorError(
    num(form[coApplicantIncomeField]),
    SALARIED,
    "the co-applicant's",
  );
};

export const computeOutcome = (input: AssessmentInput): EligibilityOutcome => {
  const { product, form, tenureMonths, applicantIncomeMonthly } = input;

  if (product.family === "lrd") {
    return lrdEligibility({
      product,
      roi: LRD_ROI,
      monthlyRent: num(form.lrdRent),
      leaseMonths: Math.round(num(form.lrdLeaseYears) * 12),
      propertyValue: num(form.lrdPropertyValue),
      repaymentMonths: LRD_TENURE_YEARS * 12,
      creditScore: num(form.creditScore),
    });
  }

  if (product.family === "education") {
    return educationEligibility({
      product,
      months: tenureMonths,
      courseFees: num(form.eduFees),
      hostelCost: num(form.eduHostel),
      otherCost: num(form.eduOther),
      scholarships: num(form.eduScholarship),
      coApplicantIncome: num(form.monthlyIncome),
      existingEmi: num(form.existingEmi),
      creditScore: num(form.creditScore),
    });
  }

  if (product.family === "project") {
    return projectEligibility({
      product,
      months: tenureMonths,
      projectCost: num(form.projectCost),
      promoterContribution: num(form.projectContribution),
      monthlyCashFlow: num(form.projectCashFlow),
      creditScore: num(form.creditScore),
    });
  }

  if (product.family === "commercial") {
    return commercialEligibility({
      product,
      months: tenureMonths,
      propertyValue: num(form.propertyValue),
      monthlyRent: num(form.commercialRent),
      monthlyIncome: applicantIncomeMonthly,
      existingEmi: num(form.existingEmi),
      coApplicantIncome: input.commercialCoApplicantMonthly,
      coApplicantEmi: num(form.coApplicantEmi),
      creditScore: num(form.creditScore),
    });
  }

  if (product.family === "turnover") {
    return turnoverEligibility({
      product,
      turnover: num(form.turnover),
      currentAssets: num(form.wcCurrentAssets),
      currentLiabilities: num(form.wcCurrentLiabilities),
      existingLimit: num(form.wcExistingLimit),
      creditScore: num(form.creditScore),
      applicantIncome: num(form.turnover) / 12,
      applicantEmi: num(form.existingEmi),
      coApplicantIncome: input.coApplicantIncomeMonthly,
      coApplicantEmi: num(form.coApplicantEmi),
    });
  }

  if (product.family === "gold") {
    return goldEligibility({
      product,
      grams: num(form.goldGrams),
      ratePerGram: num(form.goldRate),
      months: tenureMonths,
      monthlyIncome: applicantIncomeMonthly,
      existingEmi: num(form.existingEmi),
      coApplicantIncome: input.coApplicantIncomeMonthly,
      coApplicantEmi: num(form.coApplicantEmi),
      creditScore: num(form.creditScore),
    });
  }

  if (product.family === "wc") {
    return workingCapitalEligibility({
      product,
      turnover: num(form.turnover),
      stock: num(form.stock),
      debtors: num(form.debtors),
      otherCurrentLiabilities: num(form.otherCurrentLiabilities),
      creditScore: num(form.creditScore),
      existingLimit: num(form.odExistingLimit),
      applicantIncome: num(form.turnover) / 12,
      applicantEmi: num(form.existingEmi),
    });
  }

  if (product.family === "share") {
    return shareEligibility({
      product,
      marketValue: num(form.shareValue),
      monthlyIncome: applicantIncomeMonthly,
      existingEmi: num(form.existingEmi),
      coApplicantIncome: input.coApplicantIncomeMonthly,
      coApplicantEmi: num(form.coApplicantEmi),
      months: tenureMonths,
      creditScore: num(form.creditScore),
      existingExposure: num(form.shareExposure),
    });
  }

  const asset = product.asset;
  return termEligibility({
    product,
    monthlyIncome: applicantIncomeMonthly,
    existingEmi: num(form.existingEmi),
    coApplicantIncome: input.coApplicantIncomeMonthly,
    coApplicantEmi: num(form.coApplicantEmi),
    tenureMonths,
    assetValue: asset ? num(form[asset.field]) : 0,
    assetType: product.key === "lap" ? input.lapAssetType : undefined,
    cityCategory: product.key === "lap" ? form.lapCity : undefined,
    existingLoanOnAsset: product.key === "lap" ? num(form.lapExistingLoan) : 0,
    rentalIncome: product.key === "lap" && form.lapUsage === "Rented Out" ? num(form.lapRent) : 0,
    creditScore: num(form.creditScore),
  });
};

export const validateEligibility = (input: AssessmentInput): Record<string, string> => {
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

export interface ResultStat {
  label: string;
  value: string;
}

export interface ResultView {
  shownHeadline: number;
  shownHeadlineLabel: string;
  shownEmi: number;
  caps: Cap[];
  capacityCap?: Cap;
  securityCap?: Cap;
  summary: ResultStat[];
  basedOn: string;
}

const basedOnText = (
  result: { outcome: EligibilityOutcome; product: ProductSpec },
  form: FormState,
  applicantIncomeMonthly: number,
  incomeNoun: string,
): string => {
  const { outcome, product } = result;
  if (product.family === "education") {
    return `Based on ${formatINRRounded(num(form.eduFees) + num(form.eduHostel) + num(form.eduOther))} of course cost, less ${formatINRRounded(num(form.eduScholarship))} of scholarships${num(form.monthlyIncome) > 0 ? `, and a co-applicant income of ${formatINRRounded(num(form.monthlyIncome))}` : ""}.`;
  }
  if (product.family === "project") {
    return `Based on a ${formatINRRounded(num(form.projectCost))} project with ${formatINRRounded(num(form.projectContribution))} from the promoters.`;
  }
  if (product.family === "commercial") {
    return `Based on a commercial property valued at ${formatINRRounded(num(form.propertyValue))}${num(form.commercialRent) > 0 ? ` let for ${formatINRRounded(num(form.commercialRent))} a month` : ""}.`;
  }
  if (product.family === "turnover") {
    return `Based on ${formatINRRounded(num(form.turnover))} of annual turnover, ${formatINRRounded(num(form.wcCurrentAssets))} of eligible current assets and ${formatINRRounded(num(form.wcCurrentLiabilities))} of current liabilities.`;
  }
  if (product.family === "gold") {
    return `Based on ${form.goldGrams} g of ${form.goldCarat}K gold at ${formatINRRounded(num(form.goldRate))} per gram.`;
  }
  if (product.family === "wc") {
    return `Based on ${formatINRRounded(num(form.turnover))} of annual business turnover, ${formatINRRounded(num(form.stock))} of stock and ${formatINRRounded(num(form.debtors))} of receivables${num(form.otherCurrentLiabilities) > 0 ? `, after ${formatINRRounded(num(form.otherCurrentLiabilities))} of other short-term dues` : ""}.`;
  }
  if (product.family === "lrd") {
    return `Based on ${formatINRRounded(num(form.lrdRent))} of monthly rent, ${form.lrdLeaseYears} years of lease left and a property valued at ${formatINRRounded(num(form.lrdPropertyValue))}.`;
  }
  if (product.family === "share") {
    return `Based on shares worth ${formatINRRounded(num(form.shareValue))} pledged as security.`;
  }
  const emis = formatINRRounded(num(form.existingEmi) + num(form.coApplicantEmi));
  return outcome.credit
    ? `Based on ${formatINRRounded(applicantIncomeMonthly)} ${incomeNoun}, ${emis} of EMIs and a credit score of ${outcome.credit.score}.`
    : `Based on ${formatINRRounded(applicantIncomeMonthly)} ${incomeNoun} and ${emis} of existing EMIs.`;
};

export const buildResultView = (
  result: { outcome: EligibilityOutcome; product: ProductSpec },
  form: FormState,
  applicantIncomeMonthly: number,
  incomeNoun: string,
): ResultView => {
  const { outcome, product } = result;
  const caps = [...outcome.caps].sort((a, b) => Number(b.key === "foir") - Number(a.key === "foir"));
  const shownHeadline = outcome.headline;
  const shownHeadlineLabel = outcome.eligible
    ? product.family === "wc"
      ? outcome.headlineLabel
      : "A Bank or NBFC may offer"
    : "Your Estimate";
  const shownEmi = outcome.monthly;

  const capStats: ResultStat[] = caps.map((cap) => ({
    label: cap.key === "foir" ? "Your Eligibility" : cap.label,
    value: formatINRRounded(cap.value),
  }));

  const stats: ResultStat[] =
    product.family === "education"
      ? [
          ...capStats,
          { label: "Course cost", value: formatINRRounded(num(form.eduFees) + num(form.eduHostel) + num(form.eduOther)) },
          { label: "Scholarships", value: formatINRRounded(num(form.eduScholarship)) },
          { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
        ]
      : product.family === "project"
        ? [
            ...capStats,
            { label: "Project cost", value: formatINRRounded(num(form.projectCost)) },
            { label: "Promoter contribution", value: formatINRRounded(num(form.projectContribution)) },
            { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
          ]
        : product.family === "commercial"
          ? [
              ...capStats,
              { label: "Property price", value: formatINRRounded(num(form.propertyValue)) },
              { label: "Down payment", value: formatINRRounded(Math.max(0, num(form.propertyValue) - shownHeadline)) },
              { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
            ]
          : product.family === "turnover"
            ? [...capStats, { label: outcome.monthlyLabel, value: formatINRRounded(shownEmi) }]
            : product.family === "lrd"
              ? [...capStats, { label: "Monthly EMI", value: formatINRRounded(shownEmi) }]
              : product.family === "gold"
                ? [
                    ...capStats,
                    { label: "Gold value", value: formatINRRounded(outcome.gold?.value ?? 0) },
                    { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
                  ]
                : product.family === "share"
                  ? [
                      ...capStats,
                      { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
                      ...(outcome.share?.existingExposure
                        ? [
                            {
                              label: "Existing LAS exposure",
                              value: formatINRRounded(outcome.share.existingExposure),
                            },
                            { label: "Remaining eligibility", value: formatINRRounded(outcome.headline) },
                          ]
                        : []),
                    ]
                  : [
                      ...capStats,
                      { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
                      {
                        label: "Total interest",
                        value: formatINRRounded(Math.max(0, shownEmi * outcome.months - shownHeadline)),
                      },
                    ];

  return {
    shownHeadline,
    shownHeadlineLabel,
    shownEmi,
    caps,
    capacityCap: caps.find((cap) => cap.key === "foir"),
    securityCap: caps.find((cap) => cap.key === "asset" || cap.key === "gold" || cap.key === "cost"),
    summary: stats.filter(
      (stat) => !/^(tenure|interest rate|repayment tenure|remaining lease|rate)$/i.test(stat.label),
    ),
    basedOn: basedOnText(result, form, applicantIncomeMonthly, incomeNoun),
  };
};
