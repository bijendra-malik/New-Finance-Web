import { LOAN_MENU_ORDER } from "../../../constants/routes";
import { ELIGIBILITY_ROI, type EligibilityRoiKey } from "../../../constants/productRoi";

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
    ltv: number;
    ltvSlabs?: readonly { upTo: number; ltv: number }[];
    ltvByType?: Readonly<Record<string, number>>;
    ltvForOtherType?: number;
    cityAdjustment?: Readonly<Record<string, number>>;
  };
}

export const CREDIT_SCORE_FLOOR = 650;

// ── Limits the form shows in its hints ───────────────────────────────────────

/** Property, vehicle and commercial loans. */
export const SECURED_LTV = 0.9;
export const MIN_ASSET_LTV = 0.3;
export const GOLD_MAX_TENURE_MONTHS = 12;
export const LRD_ROI = ELIGIBILITY_ROI.leaseRentalDiscounting;
export const LRD_TENURE_YEARS = 10;
/** Part of the rent that counts as income. */
export const RENTAL_HAIRCUT = 0.75;
/** Debt service cover the project form asks for. */
export const DSCR_MIN = 1.25;
export const PROJECT_MIN_CONTRIBUTION = 0.2;

// ── Products: advertised rate, maximum tenure and asset LTVs ──────────────────

type ProductDef = Omit<ProductSpec, "roi"> & { key: EligibilityRoiKey };

const PRODUCT_DEFS: readonly ProductDef[] = [
  { key: "personal", label: "Personal Loan", family: "term", maxTenureMonths: 60 },
  { key: "business", label: "Business Loan", family: "term", maxTenureMonths: 60 },
  {
    key: "home", label: "Home Loan", family: "term", maxTenureMonths: 360,
    asset: {
      field: "propertyValue",
      label: "Property Current Market Value",
      ltv: SECURED_LTV,
    },
  },
  {
    key: "lap", label: "Loan Against Property", family: "term", maxTenureMonths: 120,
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
    key: "vehicleLoan", label: "Vehicle Loan", family: "term", maxTenureMonths: 60,
    asset: { field: "vehiclePrice", label: "On-Road Vehicle Price", ltv: SECURED_LTV },
  },
  { key: "educationLoan", label: "Education Loan", family: "education", maxTenureMonths: 120 },
  { key: "projectLoan", label: "Project Loan", family: "project", maxTenureMonths: 60 },
  { key: "commercialPurchase", label: "Commercial Purchase", family: "commercial", maxTenureMonths: 120 },
  { key: "workingCapital", label: "Working Capital", family: "turnover", maxTenureMonths: 12 },
  { key: "leaseRentalDiscounting", label: "Lease Rental Discounting", family: "lrd", maxTenureMonths: LRD_TENURE_YEARS * 12 },
  { key: "odCcLimit", label: "OD / CC Limit", family: "wc", maxTenureMonths: 12 },
  { key: "goldLoan", label: "Gold Loan", family: "gold", maxTenureMonths: GOLD_MAX_TENURE_MONTHS },
  { key: "loanAgainstShare", label: "Loan Against Shares", family: "share", maxTenureMonths: 120 },
];

const MENU_ORDER: readonly string[] = LOAN_MENU_ORDER;

export const PRODUCTS: readonly ProductSpec[] = PRODUCT_DEFS
  .map((product) => ({ ...product, roi: ELIGIBILITY_ROI[product.key] }))
  .sort((a, b) => MENU_ORDER.indexOf(a.key) - MENU_ORDER.indexOf(b.key));
