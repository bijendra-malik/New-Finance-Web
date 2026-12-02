import type { Cap, EligibilityOutcome, ProductSpec } from "./core";
import { assetLtvFor, creditPolicyFor, emiForPrincipal, holding, money, principalForEmi, roundTo } from "./core";
import { MIN_HEADROOM, MIN_LOAN, RENTAL_HAIRCUT, SECURED_LTV } from "./config";

// ── Term loans ────────────────────────────────────────────────────────────────

interface TermInput {
  product: ProductSpec;
  roi?: number;
  monthlyIncome: number;
  existingEmi: number;
  assetType?: string;
  cityCategory?: string;
  existingLoanOnAsset?: number;
  rentalIncome?: number;
  coApplicantIncome?: number;
  coApplicantEmi?: number;
  tenureMonths: number;
  assetValue: number;
  downPayment?: number;
  creditScore?: number;
}

export const termEligibility = (input: TermInput): EligibilityOutcome => {
  const { product, monthlyIncome, existingEmi } = input;
  const isVehicle = product.key === "vehicleLoan";
  const rental = Math.max(0, input.rentalIncome ?? 0) * RENTAL_HAIRCUT;
  const income = monthlyIncome + Math.max(0, input.coApplicantIncome ?? 0) + rental;
  const existing = existingEmi + Math.max(0, input.coApplicantEmi ?? 0);
  const roi = input.roi && input.roi > 0 ? input.roi : product.roi;
  const credit = creditPolicyFor(input.creditScore ?? 0);

  if (!credit) {
    return holding(
      "Indicative loan amount",
      "Add your credit bureau score and we will estimate the loan you can service.",
      ["A score of 750 or above usually gets the widest repayment room and the best rate."],
    );
  }

  const foirCap = product.unsecured ? credit.foirCap : credit.securedFoirCap;
  const emiCap = income * foirCap;
  const headroom = Math.max(0, emiCap - existing);
  const months = Math.min(product.maxTenureMonths, input.tenureMonths);

  if (income <= 0) {
    return holding(
      "Indicative loan amount",
      "Add your net Monthly Net Income and we will estimate the loan you can service.",
      ["Include only the take-home amount that reaches your bank account."],
    );
  }

  if (headroom < MIN_HEADROOM) {
    return holding(
      "Indicative loan amount",
      existing > 0
        ? `Your existing EMIs of ${money(existing)} use up the income lenders will count, leaving no room for a new one.`
        : "This income does not leave enough room for a new EMI.",
      [
        "Closing or part-pre-paying an existing loan frees up EMI headroom.",
      ],
    );
  }

  const capacity = principalForEmi(headroom, roi, months);
  const caps: Cap[] = [{ key: "foir", label: "Repayment capacity", value: roundTo(capacity, 1000) }];

  if (product.asset && input.assetValue > 0) {
    const effectiveLtv = isVehicle
      ? SECURED_LTV
      : assetLtvFor(product.asset, input.assetValue, input.assetType, input.cityCategory);
    let secured = Math.max(0, input.assetValue * effectiveLtv - Math.max(0, input.existingLoanOnAsset ?? 0));
    let assetLabel =
      product.asset.field === "vehiclePrice"
        ? "Loan supported by the vehicle"
        : "Loan supported by the property";
    if (product.asset.field === "vehiclePrice") {
      const afterDownPayment = Math.max(0, input.assetValue - Math.max(0, input.downPayment ?? 0));
      if (afterDownPayment < secured) {
        secured = afterDownPayment;
        assetLabel = "On-road price less down payment";
      }
    }
    caps.push({
      key: "asset",
      label: assetLabel,
      value: roundTo(Math.round(secured), 1000),
    });
  }

  const loan = Math.min(...caps.map((cap) => cap.value));
  const binding = caps.reduce((lowest, cap) => (cap.value < lowest.value ? cap : lowest)).label;
  const emi = emiForPrincipal(loan, roi, months);

  if (loan < MIN_LOAN) {
    return {
      ...holding(
        "Indicative loan amount",
        `On these figures the limit comes to under ${money(MIN_LOAN)}, the smallest most lenders will sanction.`,
        product.asset
          ? [`Declare a higher ${product.asset.label.toLowerCase()}.`]
          : ["A smaller loan amount brings the EMI within reach."],
      ),
      caps,
      binding,
      months,
      roi: roi,
    };
  }

  return {
    eligible: true,
    headline: loan,
    headlineLabel: "Indicative loan amount",
    monthly: Math.round(emi),
    monthlyLabel: "Monthly EMI",
    roi: roi,
    months,
    caps,
    binding,
    foir: {
      used: income > 0 ? (existing + emi) / income : 0,
      headroom: Math.max(0, headroom - emi),
      income,
      existing,
    },
    credit: credit ? { score: Math.round(input.creditScore ?? 0), band: credit.band, foirCap } : undefined,
    message: "",
    suggestions: [],
  };
};

export const tenureText = (months: number): string => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  if (rest) parts.push(`${rest} ${rest === 1 ? "month" : "months"}`);
  return parts.join(" ") || "0 months";
};

