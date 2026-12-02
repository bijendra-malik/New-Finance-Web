import type { Cap, EligibilityOutcome, ProductSpec } from "./core";
import { creditRefusal, holding, money, roundTo } from "./core";
import {
  DEBTOR_MARGIN,
  MIN_CURRENT_RATIO,
  MIN_LOAN,
  MPBF_SHARE,
  STOCK_MARGIN,
  TURNOVER_METHOD_CAP,
  WC_TENURE_MONTHS,
  WC_TURNOVER_NORM,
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
}

export const workingCapitalEligibility = (input: WorkingCapitalInput): EligibilityOutcome => {
  const { product, turnover } = input;
  const refusal = creditRefusal(input.creditScore, "Indicative drawing power");
  if (refusal) return refusal;
  const roi = input.roi && input.roi > 0 ? input.roi : product.roi;
  const stock = Math.max(0, input.stock);
  const debtors = Math.max(0, input.debtors);
  const otherCurrentLiabilities = Math.max(0, input.otherCurrentLiabilities);
  const currentAssets = stock + debtors;
  const workingCapitalGap = currentAssets - otherCurrentLiabilities;

  // Round to the rupee before flooring so float error cannot shave a thousand off.
  const turnoverLimit = roundTo(Math.round(turnover * WC_TURNOVER_NORM), 1000);
  const drawingPower = roundTo(
    Math.round(Math.max(0, stock * (1 - STOCK_MARGIN) + debtors * (1 - DEBTOR_MARGIN))),
    1000,
  );
  const mpbfMethodI = roundTo(Math.round(Math.max(0, MPBF_SHARE * workingCapitalGap)), 1000);
  const mpbfMethodII = roundTo(
    Math.round(Math.max(0, MPBF_SHARE * currentAssets - otherCurrentLiabilities)),
    1000,
  );
  const mpbf = Math.min(mpbfMethodI, mpbfMethodII);
  const hasBalanceSheet = currentAssets > 0 || otherCurrentLiabilities > 0;

  if (turnover <= 0) {
    return holding(
      "Indicative OD / CC limit",
      "Projected annual turnover is the starting point for a working-capital limit.",
      ["Use the turnover you expect in the next 12 months, not last year's audited figure."],
    );
  }

  const withinTurnoverMethod = turnover <= TURNOVER_METHOD_CAP;

  const existingLimit = Math.max(0, input.existingLimit ?? 0);

  const caps: Cap[] = [
    { key: "turnover", label: "Turnover method", value: turnoverLimit },
  ];
  if (hasBalanceSheet) {
    caps.push({ key: "drawing", label: "Drawing power on stock and receivables", value: drawingPower });
    if (mpbf > 0) caps.push({ key: "mpbf", label: "Cash flow / MPBF limit", value: mpbf });
  }
  const grossLimit = Math.min(...caps.map((cap) => cap.value));
  const limit = Math.max(0, grossLimit - existingLimit);
  const binding = caps.reduce((lowest, cap) => (cap.value < lowest.value ? cap : lowest)).label;
  const usable = hasBalanceSheet ? Math.min(drawingPower, limit) : limit;
  const currentRatio = currentAssets / (otherCurrentLiabilities + limit || 1);
  const monthlyInterest = Math.round(usable * (roi / 1200));

  if (limit < MIN_LOAN) {
    return {
      ...holding(
        "Indicative OD / CC limit",
        `These figures support less than ${money(MIN_LOAN)}, below the smallest working-capital limit banks open.`,
        ["A higher projected turnover, or stronger current assets, lifts both the turnover norm and MPBF."],
      ),
      caps,
      binding,
      roi: roi,
      months: WC_TENURE_MONTHS,
      workCapital: {
        turnoverLimit,
        mpbf,
        mpbfMethodI,
        mpbfMethodII,
        drawingPower,
        usable,
        currentRatio,
        currentRatioRequired: MIN_CURRENT_RATIO,
        grossLimit,
        existingLimit,
      },
    };
  }

  return {
    eligible: true,
    headline: limit,
    headlineLabel: "Indicative sanctioned limit",
    monthly: monthlyInterest,
    monthlyLabel: "Interest at full draw",
    roi: roi,
    months: WC_TENURE_MONTHS,
    caps,
    binding,
    foir: null,
    message:
      `The turnover norm gives ${money(turnoverLimit)}${hasBalanceSheet ? `, stock and receivables support ${money(drawingPower)}` : ""}${mpbf > 0 ? `, and MPBF reads ${money(mpbf)}` : ""}; the lowest cap sets the gross limit` +
      (existingLimit > 0
        ? `. After ${money(existingLimit)} of existing OD/CC limit, ${money(limit)} remains available.`
        : "."),
    suggestions: [
      ...(hasBalanceSheet && currentRatio < MIN_CURRENT_RATIO
        ? [
            `A current ratio below ${MIN_CURRENT_RATIO.toFixed(2)}:1 usually needs more long-term funds in the business before sanction.`,
          ]
        : []),
      ...(!withinTurnoverMethod
        ? [`Above ${money(TURNOVER_METHOD_CAP)} of turnover the turnover norm is only indicative; banks usually assess such cases on MPBF or a cash budget.`]
        : []),
    ],
    workCapital: {
      turnoverLimit,
      mpbf,
      mpbfMethodI,
      mpbfMethodII,
      drawingPower,
      usable,
      currentRatio,
      currentRatioRequired: MIN_CURRENT_RATIO,
      grossLimit,
      existingLimit,
    },
  };
};

