export type ModelFamily =
  | "term"
  | "gold"
  | "wc"
  | "share"
  | "lrd"
  | "education"
  | "project"
  | "commercial"
  | "turnover";

export type AssetField = "propertyValue" | "turnover" | "vehiclePrice";

export interface ProductSpec {
  key: string;
  label: string;
  family: ModelFamily;
  roi: number;
  maxTenureMonths: number;
  asset?: {
    field: AssetField;
    label: string;
    hint?: string;
    ltv: number;
    ltvSlabs?: readonly { upTo: number; ltv: number }[];
    ltvByType?: Readonly<Record<string, number>>;
    ltvForOtherType?: number;
    cityAdjustment?: Readonly<Record<string, number>>;
  };
  unsecured?: boolean;
}

export const FOIR_CAP = 0.7;
export const CREDIT_SCORE_FLOOR = 650;
export const SCORE_GOOD_MIN = 700;
export const SCORE_EXCELLENT_MIN = 750;

export interface CreditBand {
  minScore: number;
  label: string;
  foirCap: number;
  securedFoirCap: number;
  lowScore: boolean;
}

export const CREDIT_BANDS: readonly CreditBand[] = [
  {
    minScore: SCORE_EXCELLENT_MIN,
    label: `${SCORE_EXCELLENT_MIN} and above, excellent`,
    foirCap: FOIR_CAP,
    securedFoirCap: FOIR_CAP,
    lowScore: false,
  },
  {
    minScore: SCORE_GOOD_MIN,
    label: `${SCORE_GOOD_MIN} to ${SCORE_EXCELLENT_MIN - 1}, good`,
    foirCap: FOIR_CAP,
    securedFoirCap: FOIR_CAP,
    lowScore: false,
  },
  {
    minScore: CREDIT_SCORE_FLOOR,
    label: `${CREDIT_SCORE_FLOOR} to ${SCORE_GOOD_MIN - 1}, fair`,
    foirCap: FOIR_CAP,
    securedFoirCap: FOIR_CAP,
    lowScore: false,
  },
];

export const MIN_HEADROOM = 500;
export const MIN_LOAN = 50_000;
export const MIN_GOLD_LOAN = 10_000;
export const MIN_SHARE_LOAN = 25_000;

/** property, vehicle, commercial and education-cost caps. */
export const SECURED_LTV = 0.9;
export const GOLD_LTV = 0.7;
export const MIN_ASSET_LTV = 0.3;

export const SHARE_LTV = 0.6;
export const SHARE_LTV_MIN = 0.2;
export const SHARE_LTV_MAX = 0.6;

export const GOLD_MAX_TENURE_MONTHS = 12;

export const WC_MARGIN = 0.25;
export const WC_TURNOVER_REQUIREMENT = 0.25;
export const WC_TURNOVER_BORROWER_MARGIN = 0.05;
/** 20% */
export const WC_TURNOVER_BANK_FINANCE = WC_TURNOVER_REQUIREMENT - WC_TURNOVER_BORROWER_MARGIN;
export const WC_BANK_SHARE = 0.75;
/** 18.75% */
export const WC_TURNOVER_NORM = WC_TURNOVER_REQUIREMENT * WC_BANK_SHARE;
export const TURNOVER_METHOD_CAP = 5_00_00_000;

export const STOCK_MARGIN = 0.25;
export const DEBTOR_MARGIN = 0.4;
export const MIN_CURRENT_RATIO = 1.33;
export const WC_TENURE_MONTHS = 12;

export const RENTAL_HAIRCUT = 0.75;
export const DSCR_MIN = 1.25;
export const DSCR_FLOOR = 1;
export const DSCR_CEILING = 3;
export const PROJECT_MIN_CONTRIBUTION = 0.2;

export const LRD_ROI = 10.5;
export const LRD_TENURE_YEARS = 10;
export const LRD_DEFAULT_LTV = 0.7;
export const LRD_LTV_MIN = 0.5;
export const LRD_LTV_MAX = 0.9;
export const LRD_DEFAULT_DEDUCTION = 0.1;
export const LRD_DEDUCTION_MAX = 0.5;
export const LRD_DEFAULT_COVERAGE = 0.7;
export const LRD_COVERAGE_MIN = 0.2;
export const LRD_COVERAGE_MAX = 1;

// ── Products: advertised rate, maximum tenure and asset LTVs ──────────────────

export const PRODUCTS: readonly ProductSpec[] = [
  { key: "personal", label: "Personal Loan", family: "term", roi: 12, maxTenureMonths: 60, unsecured: true },
  { key: "business", label: "Business Loan", family: "term", roi: 14, maxTenureMonths: 60, unsecured: true },
  {
    key: "home", label: "Home Loan", family: "term", roi: 8, maxTenureMonths: 360,
    asset: {
      field: "propertyValue",
      label: "Property Current Market Value",
      ltv: SECURED_LTV,
    },
  },
  {
    key: "lap", label: "Loan Against Property", family: "term", roi: 10.5, maxTenureMonths: 120,
    asset: {
      field: "propertyValue",
      label: "Property Current Market Value",
      ltv: 0.65,
      ltvByType: { Residential: 0.8, Commercial: 0.7, Industrial: 0.65 },
      ltvForOtherType: 0.7,
      cityAdjustment: { A: 0, B: 0.05, C: 0.1 },
    },
  },
  {
    key: "vehicleLoan", label: "Vehicle Loan", family: "term", roi: 8.5, maxTenureMonths: 60,
    asset: { field: "vehiclePrice", label: "On-Road Vehicle Price", ltv: SECURED_LTV },
  },
  { key: "educationLoan", label: "Education Loan", family: "education", roi: 6, maxTenureMonths: 120, unsecured: true },
  { key: "projectLoan", label: "Project Loan", family: "project", roi: 10.5, maxTenureMonths: 60 },
  { key: "commercialPurchase", label: "Commercial Purchase", family: "commercial", roi: 12, maxTenureMonths: 120 },
  { key: "workingCapital", label: "Working Capital", family: "turnover", roi: 12.5, maxTenureMonths: 12 },
  { key: "leaseRentalDiscounting", label: "Lease Rental Discounting", family: "lrd", roi: LRD_ROI, maxTenureMonths: LRD_TENURE_YEARS * 12 },
  { key: "odCcLimit", label: "OD / CC Limit", family: "wc", roi: 10, maxTenureMonths: 12 },
  { key: "goldLoan", label: "Gold Loan", family: "gold", roi: 9, maxTenureMonths: GOLD_MAX_TENURE_MONTHS },
  { key: "loanAgainstShares", label: "Loan Against Shares", family: "share", roi: 11, maxTenureMonths: 120 },
];
