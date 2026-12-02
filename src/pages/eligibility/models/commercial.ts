import type { Cap, EligibilityOutcome, ProductSpec } from "./core";
import { creditRefusal, emiForPrincipal, holding, money, principalForEmi, roundTo } from "./core";
import { FOIR_CAP, MIN_HEADROOM, MIN_LOAN, RENTAL_HAIRCUT, SECURED_LTV } from "./config";

// ── Commercial purchase ───────────────────────────────────────────────────────

interface CommercialInput {
  product: ProductSpec;
  roi?: number;
  months: number;
  propertyValue: number;
  monthlyRent?: number;
  monthlyIncome: number;
  existingEmi: number;
  coApplicantIncome?: number;
  coApplicantEmi?: number;
  creditScore?: number;
}

/** Loan = min(property value × LTV, repayment capacity on income plus rent). */
export const commercialEligibility = (input: CommercialInput): EligibilityOutcome => {
  const { product } = input;
  const refusal = creditRefusal(input.creditScore, "Indicative commercial property loan");
  if (refusal) return refusal;
  const roi =
    input.roi !== undefined && Number.isFinite(input.roi) && input.roi >= 0 ? input.roi : product.roi;
  const months = Math.min(product.maxTenureMonths, Math.max(0, Math.round(input.months)));
  const propertyValue = Math.max(0, input.propertyValue);
  const rent = Math.max(0, input.monthlyRent ?? 0) * RENTAL_HAIRCUT;
  const coApplicant = Math.max(0, input.coApplicantIncome ?? 0);
  const income = Math.max(0, input.monthlyIncome) + coApplicant + rent;
  const existing = Math.max(0, input.existingEmi) + Math.max(0, input.coApplicantEmi ?? 0);
  const ltv = SECURED_LTV;
  const foirCap = FOIR_CAP;
  const caps: Cap[] = [];

  if (propertyValue > 0) {
    caps.push({
      key: "asset",
      label: "Loan supported by the property",
      value: roundTo(Math.round(propertyValue * ltv), 1000),
    });
  }

  if (income > 0) {
    const headroom = Math.max(0, income * foirCap - existing);
    if (headroom >= MIN_HEADROOM) {
      caps.push({
        key: "foir",
        label: "Repayment capacity",
        value: roundTo(principalForEmi(headroom, roi, months), 1000),
      });
    } else {
      return {
        ...holding(
          "Indicative commercial property loan",
          existing > 0
            ? `Your existing EMIs of ${money(existing)} use up the ${money(income * foirCap)} of income lenders will count, leaving no room for a new one.`
            : "This income does not leave enough room for a new EMI.",
          [
            "Closing or part-pre-paying an existing loan frees up EMI headroom.",
            "Add the rent the property earns, or a co-applicant's income, to widen the room.",
          ],
        ),
        caps,
        roi,
        months,
      };
    }
  }

  if (caps.length === 0) {
    return holding(
      "Indicative commercial property loan",
      "Add the property's market value to see what it can support.",
      ["Your income and existing EMIs can lower the final figure."],
    );
  }

  const loan = Math.min(...caps.map((cap) => cap.value));
  const binding = caps.reduce((lowest, cap) => (cap.value < lowest.value ? cap : lowest)).label;
  const assetCap = caps.find((cap) => cap.key === "asset")?.value ?? 0;
  const incomeCap = caps.find((cap) => cap.key === "foir")?.value ?? 0;
  const emi = emiForPrincipal(loan, roi, months);
  const incomeSources = rent > 0 ? "your income and the rent together support" : "your income supports";

  if (loan < MIN_LOAN) {
    return {
      ...holding(
        "Indicative commercial property loan",
        `These figures support less than ${money(MIN_LOAN)}, below the smallest loan lenders sanction on commercial property.`,
        ["A more valuable property or a higher income supports a larger loan."],
      ),
      caps,
      binding,
      roi,
      months,
    };
  }

  return {
    eligible: true,
    headline: loan,
    headlineLabel: "Indicative commercial property loan",
    monthly: Math.round(emi),
    monthlyLabel: "Monthly EMI",
    roi,
    months,
    caps,
    binding,
    foir:
      income > 0
        ? { used: (existing + emi) / income, headroom: Math.max(0, income * foirCap - existing - emi), income, existing }
        : null,
    message:
      incomeCap > 0
        ? `The property supports ${money(assetCap)} as security, and ${incomeSources} ${money(incomeCap)} on repayment capacity; the lower of the two sets the loan.`
        : `The property supports ${money(loan)} as security, which sets the loan.`,
    suggestions: [],
  };
};
