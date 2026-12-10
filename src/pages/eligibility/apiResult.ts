import type { EligibilityApiResult } from "../../api/eligibility";
import { formatINRRounded } from "../../utils/formatters";
import type { Cap, EligibilityOutcome, ProductSpec } from "./models";

/** One figure in the result panel's summary grid. */
export interface ResultStat {
  label: string;
  value: string;
}

/** What the result panel shows, built from the service reply. */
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

const CAP_KEYS: readonly Cap["key"][] = [
  "foir",
  "asset",
  "gold",
  "turnover",
  "mpbf",
  "lease",
  "cost",
  "dscr",
  "drawing",
];

const isCapKey = (key: string): key is Cap["key"] =>
  (CAP_KEYS as readonly string[]).includes(key);

export const buildApiResult = (
  api: EligibilityApiResult,
  product: ProductSpec,
): { outcome: EligibilityOutcome; view: ResultView } => {
  const caps: Cap[] = (api.caps ?? [])
    .filter((cap) => isCapKey(cap.key))
    .map((cap) => ({ key: cap.key as Cap["key"], label: cap.label, value: cap.value }));

  const months = api.tenureMonths ?? product.maxTenureMonths;
  const monthly = api.monthly ?? 0;
  const headline = api.headline ?? 0;

  const extra = (name: string) => api[name] as Record<string, unknown> | undefined;
  const amount = (value: unknown) =>
    typeof value === "number" && value > 0
      ? [{ label: "", value: formatINRRounded(value) }]
      : [];
  const extraStats: ResultStat[] = [
    ...amount(extra("vehicle")?.price).map((stat) => ({ ...stat, label: "Vehicle Price" })),
    ...amount(extra("education")?.courseCost).map((stat) => ({ ...stat, label: "Course Cost" })),
    ...amount(extra("project")?.fundingGap).map((stat) => ({ ...stat, label: "Funding Gap" })),
    ...amount(extra("commercial")?.downPayment).map((stat) => ({ ...stat, label: "Down Payment" })),
    ...amount(extra("gold")?.goldValue).map((stat) => ({ ...stat, label: "Gold Value" })),
    ...amount(extra("share")?.marketValue).map((stat) => ({ ...stat, label: "Share Value" })),
  ];

  const summary: ResultStat[] = [
    ...caps.map((cap) => ({
      label: cap.key === "foir" ? "Your Eligibility" : cap.label,
      value: formatINRRounded(cap.value),
    })),
    ...(monthly > 0
      ? [{ label: api.monthlyLabel || "Monthly EMI", value: formatINRRounded(monthly) }]
      : []),
    ...(typeof api.totalInterest === "number" && api.totalInterest > 0
      ? [{ label: "Total Interest", value: formatINRRounded(api.totalInterest) }]
      : []),
    ...extraStats,
    ...(api.creditBand ? [{ label: "Credit Band", value: api.creditBand }] : []),
  ];

  const outcome: EligibilityOutcome = {
    eligible: api.eligible,
    headline,
    headlineLabel: api.headlineLabel ?? "A Bank or NBFC may offer",
    monthly,
    monthlyLabel: api.monthlyLabel ?? "Monthly EMI",
    roi: api.roi ?? product.roi,
    months,
    caps,
    message:
      (typeof api.bindingMessage === "string" && api.bindingMessage) || api.message || "",
  };

  const basedOn =
    typeof api.creditScore === "number" && api.creditScore > 0
      ? `Based on the details you entered and a credit score of ${api.creditScore}.`
      : "Based on the details you entered.";

  const view: ResultView = {
    shownHeadline: headline,
    shownHeadlineLabel: api.headlineLabel ?? "A Bank or NBFC may offer",
    shownEmi: monthly,
    caps,
    capacityCap: caps.find((cap) => cap.key === "foir"),
    securityCap: caps.find(
      (cap) => cap.key === "asset" || cap.key === "gold" || cap.key === "cost",
    ),
    summary,
    basedOn,
  };

  return { outcome, view };
};
