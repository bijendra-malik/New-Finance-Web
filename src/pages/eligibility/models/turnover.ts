import type { Cap, EligibilityOutcome, ProductSpec, WcMethodResult } from "./core";
import { creditPolicyFor, creditRefusal, holding, money, principalForEmi, roundTo } from "./core";
import {
  FOIR_CAP,
  MIN_CURRENT_RATIO,
  MIN_LOAN,
  TURNOVER_METHOD_CAP,
  WC_MARGIN,
  WC_TENURE_MONTHS,
  WC_TURNOVER_BANK_FINANCE,
} from "./config";

// ── Working capital loan ──────────────────────────────────────────────────────

interface TurnoverInput {
  product: ProductSpec;
  roi?: number;
  turnover: number;
  marginPct?: number;
  currentAssets?: number;
  currentLiabilities?: number;
  existingLimit?: number;
  creditScore?: number;
  applicantIncome?: number;
  applicantEmi?: number;
  coApplicantIncome?: number;
  coApplicantEmi?: number;
}

export const turnoverEligibility = (input: TurnoverInput): EligibilityOutcome => {
  const { product } = input;
  const refusal = creditRefusal(input.creditScore, "Indicative working capital limit");
  if (refusal) return refusal;

  const roi =
    input.roi !== undefined && Number.isFinite(input.roi) && input.roi >= 0 ? input.roi : product.roi;
  const turnover = Math.max(0, input.turnover);
  const marginPct = Math.min(100, Math.max(0, input.marginPct ?? WC_MARGIN * 100));
  const bankSharePct = 100 - marginPct;
  const currentAssets = Math.max(0, input.currentAssets ?? 0);
  const currentLiabilities = Math.max(0, input.currentLiabilities ?? 0);
  const hasBalanceSheet = currentAssets > 0;
  const existingLimit = Math.max(0, input.existingLimit ?? 0);

  const totalIncome =
    Math.max(0, input.applicantIncome ?? 0) + Math.max(0, input.coApplicantIncome ?? 0);
  const existingEmi = Math.max(0, input.applicantEmi ?? 0) + Math.max(0, input.coApplicantEmi ?? 0);
  const foir = creditPolicyFor(input.creditScore ?? 0)?.foirCap ?? FOIR_CAP;
  const maxEmi = Math.max(0, Math.round(totalIncome * foir - existingEmi));
  const repayment =
    totalIncome > 0
      ? {
          totalIncome,
          existingEmi,
          foir,
          maxEmi,
          surplus: Math.max(0, Math.round(totalIncome - existingEmi)),
          maxLoan: roundTo(Math.round(principalForEmi(maxEmi, roi, WC_TENURE_MONTHS)), 1000),
        }
      : null;

  // Round to the rupee before flooring so float error cannot shave a thousand off.
  const turnoverFinance = roundTo(Math.round(turnover * WC_TURNOVER_BANK_FINANCE), 1000);
  const gapFinance = roundTo(
    Math.round(Math.max(0, currentAssets * (bankSharePct / 100) - currentLiabilities)),
    1000,
  );
  const netOf = (assessed: number) => Math.max(0, assessed - existingLimit);

  const methods: WcMethodResult[] = [
    {
      key: "turnover",
      label: "Turnover method",
      net: netOf(turnoverFinance),
      available: turnover > 0,
    },
    {
      key: "gap",
      label: "Working capital gap method",
      net: netOf(gapFinance),
      available: hasBalanceSheet,
    },
  ];

  const wcLoan = { methods, existingLimit, repayment };

  if (turnover <= 0) {
    return {
      ...holding(
        "Indicative working capital limit",
        "Annual turnover is the starting point for a working-capital limit.",
        ["Use the accepted turnover from your last audited financial year."],
      ),
      roi,
      months: WC_TENURE_MONTHS,
      wcLoan,
    };
  }

  const available = methods.filter((method) => method.available);
  const best = available.reduce((top, method) => (method.net > top.net ? method : top), available[0]);
  const headline = best.net;
  const caps: Cap[] = available.map((method) => ({
    key: method.key === "turnover" ? "turnover" : "mpbf",
    label: method.label,
    value: method.net,
  }));
  const currentRatio = currentAssets / (currentLiabilities || 1);
  const suggestions: string[] = [
    ...(hasBalanceSheet && currentRatio < MIN_CURRENT_RATIO
      ? [
          `A current ratio below ${MIN_CURRENT_RATIO.toFixed(2)}:1 usually needs more long-term funds in the business before sanction.`,
        ]
      : []),
    ...(turnover > TURNOVER_METHOD_CAP
      ? [
          `Above ${money(TURNOVER_METHOD_CAP)} the turnover method is only a benchmark; banks usually assess large cases on MPBF or a cash budget.`,
        ]
      : []),
  ];

  if (headline < MIN_LOAN) {
    return {
      ...holding(
        "Indicative working capital limit",
        `Both assessments fall below the ${money(MIN_LOAN)} banks open for working-capital limits.`,
        [
          "A higher annual turnover or stronger eligible current assets lifts both methods.",
          ...suggestions,
        ],
      ),
      caps,
      binding: best.label,
      roi,
      months: WC_TENURE_MONTHS,
      wcLoan,
    };
  }

  return {
    eligible: true,
    headline,
    headlineLabel: "Indicative working capital limit",
    monthly: Math.round(headline * (roi / 1200)),
    monthlyLabel: "Interest at full draw",
    roi,
    months: WC_TENURE_MONTHS,
    caps,
    binding: best.label,
    foir: null,
    message: "",
    suggestions,
    wcLoan,
  };
};
