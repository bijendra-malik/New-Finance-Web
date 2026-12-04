import type { Cap, EligibilityOutcome, ProductSpec } from "./core";
import { creditRefusal, emiForPrincipal, goldLtvFor, holding, money, principalForEmi, roundTo } from "./core";
import { FOIR_CAP, GOLD_MAX_TENURE_MONTHS, MIN_GOLD_LOAN, MIN_HEADROOM } from "./config";

// ── Gold loans ────────────────────────────────────────────────────────────────

interface GoldInput {
  product: ProductSpec;
  roi?: number;
  grams: number;
  ratePerGram: number;
  months: number;
  monthlyIncome: number;
  existingEmi: number;
  coApplicantIncome?: number;
  coApplicantEmi?: number;
  creditScore?: number;
}

export const goldEligibility = (input: GoldInput): EligibilityOutcome => {
  const { product, grams, ratePerGram } = input;
  const income = Math.max(0, input.monthlyIncome) + Math.max(0, input.coApplicantIncome ?? 0);
  const existing = Math.max(0, input.existingEmi) + Math.max(0, input.coApplicantEmi ?? 0);
  const refusal = creditRefusal(input.creditScore, "Indicative gold loan");
  if (refusal) return refusal;
  const roi = input.roi && input.roi > 0 ? input.roi : product.roi;
  const months = Math.max(1, Math.min(GOLD_MAX_TENURE_MONTHS, Math.round(input.months) || GOLD_MAX_TENURE_MONTHS));
  const netWeight = Math.max(0, grams);

  if (netWeight <= 0 || ratePerGram <= 0) {
    return holding(
      "Indicative gold loan",
      "Add the net weight of the jewellery and today's rate for its purity to value the pledge.",
      ["Net weight is gross weight minus stones, beads, thread and lac."],
    );
  }

  const value = netWeight * ratePerGram;
  const ltv = goldLtvFor(value);
  const ltvCap = roundTo(Math.round(value * ltv), 1000);

  const headroom = Math.max(0, income * FOIR_CAP - existing);
  const capacity = income > 0 ? roundTo(principalForEmi(headroom, roi, months), 1000) : 0;

  const caps: Cap[] = [{ key: "gold", label: "Loan supported by the gold", value: ltvCap }];
  if (income > 0 && capacity > 0) caps.push({ key: "foir", label: "Repayment capacity", value: capacity });

  const loan = Math.min(...caps.map((cap) => cap.value));
  const binding = caps.reduce((lowest, cap) => (cap.value < lowest.value ? cap : lowest)).label;
  const emi = emiForPrincipal(loan, roi, months);
  const foir = income > 0
    ? { used: (existing + emi) / income, headroom: Math.max(0, income * FOIR_CAP - existing - emi), income, existing }
    : null;

  if (existing > 0 && income <= 0) {
    return holding(
      "Indicative gold loan",
      "You have other EMIs on record but no income — add your Monthly Net Income so we can weigh them, or clear the EMI field.",
      ["Lenders check that the total EMI bill, including this loan, fits within your income."],
    );
  }

  if (income > 0 && income * FOIR_CAP - existing < MIN_HEADROOM) {
    return holding(
      "Indicative gold loan",
      existing > 0
        ? `Other EMIs of ${money(existing)} already use up the ${money(income * FOIR_CAP)} of income a lender will count, so this loan cannot be serviced.`
        : "This income does not leave enough room for a new EMI.",
      [
        "Closing or part-pre-paying an existing loan frees up room for a gold loan.",
        "Leave the income and EMI fields blank to value the loan on the gold alone.",
      ],
    );
  }

  if (loan < MIN_GOLD_LOAN) {
    return {
      ...holding(
        "Indicative gold loan",
        `This pledge values at ${money(value)}, which supports less than the ${money(MIN_GOLD_LOAN)} minimum gold loan.`,
        ["Pledge additional ornaments or check the rate per gram you entered."],
      ),
      caps,
      binding,
      roi: roi,
      months,
      gold: { value, ltv, netWeight },
      foir,
    };
  }

  return {
    eligible: true,
    headline: loan,
    headlineLabel: "Indicative gold loan",
    monthly: Math.round(emi),
    monthlyLabel: "Monthly EMI",
    roi: roi,
    months,
    caps,
    binding,
    foir,
    message: `${Math.round(netWeight)} g of gold values at ${money(value)}; at ${Math.round(ltv * 100)}% LTV the pledge supports ${money(ltvCap)}.`,
    suggestions: [],
    gold: { value, ltv, netWeight },
  };
};

