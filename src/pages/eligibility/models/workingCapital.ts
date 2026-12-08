import type { Cap, EligibilityOutcome, ProductSpec, WcRepaymentCapacity } from "./core";
import { creditPolicyFor, creditRefusal, holding, money, principalForEmi, roundTo } from "./core";
import {
  DEBTOR_MARGIN,
  FOIR_CAP,
  MIN_CURRENT_RATIO,
  MIN_LOAN,
  STOCK_MARGIN,
  TURNOVER_METHOD_CAP,
  WC_TENURE_MONTHS,
  WC_TURNOVER_BANK_FINANCE,
} from "./config";

// ── OD / CC working capital ───────────────────────────────────────────────────

interface WorkingCapitalInput {
  product: ProductSpec;
  roi?: number;
  turnover: number;
  stock: number;
  debtors: number;
  otherCurrentLiabilities: number;
  creditScore?: number;
  existingLimit?: number;
  applicantIncome?: number;
  applicantEmi?: number;
  coApplicantIncome?: number;
  coApplicantEmi?: number;
}

export const workingCapitalEligibility = (input: WorkingCapitalInput): EligibilityOutcome => {
  const { product, turnover } = input;
  const refusal = creditRefusal(input.creditScore, "Indicative drawing power");
  if (refusal) return refusal;
  const roi = input.roi && input.roi > 0 ? input.roi : product.roi;
  const stock = Math.max(0, input.stock);
  const debtors = Math.max(0, input.debtors);
  const otherCurrentLiabilities = Math.max(0, input.otherCurrentLiabilities);
  const eligibleCurrentAssets = stock + debtors;
  const netWorkingCapital = Math.max(0, eligibleCurrentAssets - otherCurrentLiabilities);
  const hasBalanceSheet = eligibleCurrentAssets > 0;

  const turnoverLimit = roundTo(Math.round(turnover * WC_TURNOVER_BANK_FINANCE), 1000);

  const stockDp = roundTo(Math.round(stock * (1 - STOCK_MARGIN)), 1000);
  const receivableDp = roundTo(Math.round(debtors * (1 - DEBTOR_MARGIN)), 1000);
  const drawingPowerBeforeDues = roundTo(stockDp + receivableDp, 1000);
  const drawingPower = Math.min(drawingPowerBeforeDues, netWorkingCapital);

  const totalIncome =
    Math.max(0, input.applicantIncome ?? 0) + Math.max(0, input.coApplicantIncome ?? 0);
  const existingEmi = Math.max(0, input.applicantEmi ?? 0) + Math.max(0, input.coApplicantEmi ?? 0);
  const foir = creditPolicyFor(input.creditScore ?? 0)?.foirCap ?? FOIR_CAP;
  const maxEmi = Math.max(0, Math.round(totalIncome * foir - existingEmi));
  const repayment: WcRepaymentCapacity | null =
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

  if (turnover <= 0) {
    return {
      ...holding(
        "Indicative OD / CC limit",
        "Annual business turnover is the starting point for a working-capital limit.",
        ["Use the accepted turnover from your last audited financial year."],
      ),
      workCapital: {
        turnoverLimit: 0,
        eligibleCurrentAssets,
        drawingPower,
        repayment,
      },
    };
  }

  const existingLimit = Math.max(0, input.existingLimit ?? 0);

  const caps: Cap[] = [
    { key: "turnover", label: "Turnover method", value: turnoverLimit },
  ];
  if (hasBalanceSheet) {
    caps.push({ key: "drawing", label: "Drawing power method", value: drawingPower });
  }
  const grossLimit = Math.min(...caps.map((cap) => cap.value));
  const limit = Math.max(0, grossLimit - existingLimit);
  const binding = caps.reduce((lowest, cap) => (cap.value < lowest.value ? cap : lowest)).label;
  const usable = hasBalanceSheet ? Math.min(drawingPower, limit) : limit;
  const currentRatio = eligibleCurrentAssets / (otherCurrentLiabilities + limit || 1);
  const monthlyInterest = Math.round(usable * (roi / 1200));

  const breakdown = {
    turnoverLimit,
    eligibleCurrentAssets,
    drawingPower,
    repayment,
  };

  const withinTurnoverMethod = turnover <= TURNOVER_METHOD_CAP;
  const suggestions = [
    ...(hasBalanceSheet && currentRatio < MIN_CURRENT_RATIO
      ? [
          `A current ratio below ${MIN_CURRENT_RATIO.toFixed(2)}:1 usually needs more long-term funds in the business before sanction.`,
        ]
      : []),
    ...(!withinTurnoverMethod
      ? [
          `Above ${money(TURNOVER_METHOD_CAP)} of turnover the turnover method is only a benchmark; banks usually assess such cases on drawing power or a cash budget.`,
        ]
      : []),
  ];

  if (limit < MIN_LOAN) {
    return {
      ...holding(
        "Indicative OD / CC limit",
        `These figures support less than ${money(MIN_LOAN)}, below the smallest working-capital limit banks open.`,
        ["A higher annual business turnover, or stronger stock and receivables, lifts both methods."],
      ),
      caps,
      binding,
      roi,
      months: WC_TENURE_MONTHS,
      workCapital: breakdown,
    };
  }

  return {
    eligible: true,
    headline: limit,
    headlineLabel: "Indicative additional limit",
    monthly: monthlyInterest,
    monthlyLabel: "Interest at full draw",
    roi,
    months: WC_TENURE_MONTHS,
    caps,
    binding,
    foir: null,
    message: "",
    suggestions,
    workCapital: breakdown,
  };
};
