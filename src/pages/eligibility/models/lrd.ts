import type { Cap, EligibilityOutcome, ProductSpec } from "./core";
import { creditRefusal, emiForPrincipal, holding, money, roundTo } from "./core";
import {
  LRD_COVERAGE_MAX,
  LRD_COVERAGE_MIN,
  LRD_DEFAULT_COVERAGE,
  LRD_DEFAULT_DEDUCTION,
  LRD_DEFAULT_LTV,
  LRD_DEDUCTION_MAX,
  LRD_LTV_MAX,
  LRD_LTV_MIN,
  MIN_LOAN,
} from "./config";

// ── Lease rental discounting ──────────────────────────────────────────────────

const presentValueOfAnnuity = (payment: number, annualRate: number, months: number): number => {
  if (payment <= 0 || months <= 0) return 0;
  const monthlyRate = annualRate / 1200;
  if (monthlyRate <= 0) return payment * months;
  return (payment * (1 - Math.pow(1 + monthlyRate, -months))) / monthlyRate;
};

interface LrdInput {
  product: ProductSpec;
  roi?: number;
  monthlyRent: number;
  leaseMonths: number;
  propertyValue: number;
  repaymentMonths: number;
  ltvPercent?: number;
  deductionPct?: number;
  coveragePct?: number;
  creditScore?: number;
}

export const lrdEligibility = (input: LrdInput): EligibilityOutcome => {
  const { product } = input;
  const refusal = creditRefusal(input.creditScore, "Indicative lease rental loan");
  if (refusal) return refusal;

  const roi =
    input.roi !== undefined && Number.isFinite(input.roi) && input.roi >= 0 ? input.roi : product.roi;
  const rent = Math.max(0, input.monthlyRent);
  const leaseMonths = Math.max(0, Math.round(input.leaseMonths));
  const propertyValue = Math.max(0, input.propertyValue);
  const ltv = Math.min(LRD_LTV_MAX, Math.max(LRD_LTV_MIN, (input.ltvPercent || LRD_DEFAULT_LTV * 100) / 100));
  const months = Math.min(
    Math.max(0, Math.round(input.repaymentMonths)),
    leaseMonths,
    product.maxTenureMonths,
  );

  if (rent <= 0 || leaseMonths <= 0 || propertyValue <= 0 || months <= 0) {
    return holding(
      "Indicative lease rental loan",
      "Add the rent your tenant pays, the lease left to run and the property's market value, and we will value that rental stream.",
      [
        "Only a registered lease with a creditworthy tenant is discounted.",
        "Rent is discounted for the time value of money, not added up as it stands.",
      ],
    );
  }

  const deduction =
    Math.min(LRD_DEDUCTION_MAX * 100, Math.max(0, input.deductionPct ?? LRD_DEFAULT_DEDUCTION * 100)) / 100;
  const coverage =
    Math.min(LRD_COVERAGE_MAX * 100, Math.max(LRD_COVERAGE_MIN * 100, input.coveragePct ?? LRD_DEFAULT_COVERAGE * 100)) /
    100;
  const netRent = rent * (1 - deduction);
  const supportedEmi = netRent * coverage;
  const annualRent = rent * 12;
  const discountedRent = presentValueOfAnnuity(supportedEmi, roi, leaseMonths);
  const rentalLimit = roundTo(discountedRent, 1000);
  const propertyLimit = roundTo(Math.round(propertyValue * ltv), 1000);
  const caps: Cap[] = [
    { key: "lease", label: "Loan supported by the rent", value: rentalLimit },
    { key: "asset", label: "Loan supported by the property", value: propertyLimit },
  ];
  const value = Math.min(...caps.map((cap) => cap.value));
  const binding = caps.reduce((lowest, cap) => (cap.value < lowest.value ? cap : lowest)).label;
  const emi = emiForPrincipal(value, roi, months);
  const lease = {
    rent,
    annualRent,
    leaseMonths,
    propertyValue,
    ltv,
    discountedRent,
    rentalLimit,
    propertyLimit,
    netRent,
    supportedEmi,
    interest: Math.max(0, Math.round(emi * months - value)),
  };
  if (value < MIN_LOAN) {
    return {
      ...holding(
        "Indicative lease rental loan",
        `On this rent, lease and property the limit comes to under ${money(MIN_LOAN)}, the smallest most lenders will sanction.`,
        ["A longer lease, a higher rent or a more valuable property supports a larger loan."],
      ),
      roi,
      months,
      lease,
    };
  }

  return {
    eligible: true,
    headline: value,
    headlineLabel: "Indicative lease rental loan",
    monthly: Math.round(emi),
    monthlyLabel: "Monthly EMI",
    roi,
    months,
    caps,
    binding,
    foir: {
      used: netRent > 0 ? emi / netRent : 0,
      headroom: Math.max(0, supportedEmi - emi),
      income: netRent,
      existing: 0,
    },
    message: `Rent after the usual deduction leaves ${money(netRent)}; the EMI that rent can carry is ${money(supportedEmi)}, which discounts over the remaining lease to the rental-based limit. The lowest of the rental and property caps sets the estimate.`,
    suggestions: [],
    lease,
  };
};
