import { CREDIT_BANDS, CREDIT_SCORE_FLOOR, FOIR_CAP, GOLD_LTV, MIN_ASSET_LTV, PRODUCTS } from "./config";

type ModelFamily =
  | "term"
  | "gold"
  | "wc"
  | "share"
  | "lrd"
  | "education"
  | "project"
  | "commercial"
  | "turnover";
type AssetField = "propertyValue" | "turnover" | "vehiclePrice";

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

export const productByKey = (key: string): ProductSpec =>
  PRODUCTS.find((product) => product.key === key) ?? (PRODUCTS.find((product) => product.key === "personal") as ProductSpec);

// ── Routes ────────────────────────────────────────────────────────────────────

export const productSlug = (product: ProductSpec): string =>
  product.label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const productBySlug = (slug: string | undefined): ProductSpec | null =>
  slug ? (PRODUCTS.find((product) => productSlug(product) === slug) ?? null) : null;

export const productPath = (key: string): string =>
  `/eligibility-calculator/${productSlug(productByKey(key))}`;

export interface Cap {
  key: "foir" | "asset" | "gold" | "turnover" | "mpbf" | "lease" | "cost" | "dscr" | "drawing";
  label: string;
  value: number;
}

export interface EligibilityOutcome {
  eligible: boolean;
  headline: number;
  headlineLabel: string;
  monthly: number;
  monthlyLabel: string;
  roi: number;
  months: number;
  caps: Cap[];
  binding: string | null;
  foir: { used: number; headroom: number; income: number; existing: number } | null;
  message: string;
  suggestions: string[];
  workCapital?: {
    turnoverLimit: number;
    mpbf: number;
    mpbfMethodI: number;
    mpbfMethodII: number;
    drawingPower: number;
    usable: number;
    currentRatio: number;
    currentRatioRequired: number;
    grossLimit?: number;
    existingLimit?: number;
  };
  gold?: { value: number; ltv: number; netWeight: number };
  credit?: { score: number; band: string; foirCap: number };
  share?: { value: number; ltv: number; gross?: number; existingExposure?: number };
  lease?: {
    rent: number;
    annualRent: number;
    leaseMonths: number;
    propertyValue: number;
    ltv: number;
    discountedRent: number;
    rentalLimit: number;
    propertyLimit: number;
    netRent?: number;
    supportedEmi?: number;
    interest: number;
  };
}

// ── Money maths ───────────────────────────────────────────────────────────────

export const principalForEmi = (emi: number, annualRate: number, months: number): number => {
  if (months <= 0 || emi <= 0) return 0;
  const r = annualRate / 1200;
  if (r === 0) return emi * months;
  const growth = Math.pow(1 + r, months);
  return (emi * (growth - 1)) / (r * growth);
};

export const emiForPrincipal = (principal: number, annualRate: number, months: number): number => {
  if (months <= 0 || principal <= 0) return 0;
  const r = annualRate / 1200;
  if (r === 0) return principal / months;
  const growth = Math.pow(1 + r, months);
  return (principal * r * growth) / (growth - 1);
};

export const roundTo = (value: number, step: number) => Math.max(0, Math.floor(value / step) * step);

export const money = (value: number) =>
  `₹${Math.round(value).toLocaleString("en-IN")}`;

export const assetLtvFor = (
  asset: NonNullable<ProductSpec["asset"]>,
  value: number,
  type?: string,
  city?: string,
): number => {
  let ltv = asset.ltv;
  if (type && asset.ltvByType) {
    ltv =
      asset.ltvByType[type] ??
      asset.ltvForOtherType ??
      Math.min(...Object.values(asset.ltvByType));
  }
  if (asset.ltvSlabs && value > 0) {
    const slab = asset.ltvSlabs.find(({ upTo, ltv: slabLtv }) => value * slabLtv <= upTo);
    if (slab) ltv = slab.ltv;
  }
  if (city && asset.cityAdjustment) ltv -= asset.cityAdjustment[city] ?? 0;
  return Math.max(MIN_ASSET_LTV, ltv);
};

export const goldLtvFor = (value: number): number => (value > 0 ? GOLD_LTV : 0);

export const holding = (headlineLabel: string, message: string, suggestions: string[]): EligibilityOutcome => ({
  eligible: false,
  headline: 0,
  headlineLabel,
  monthly: 0,
  monthlyLabel: "Monthly EMI",
  roi: 0,
  months: 0,
  caps: [],
  binding: null,
  foir: null,
  message,
  suggestions,
});

// ── Credit score policy (unsecured loans) ─────────────────────────────────────

interface CreditPolicy {
  band: string;
  foirCap: number;
  securedFoirCap: number;
  lowScore: boolean;
}

export const creditPolicyFor = (score: number): CreditPolicy | null => {
  if (!Number.isFinite(score) || score <= 0) return null;
  const band = CREDIT_BANDS.find((candidate) => score >= candidate.minScore);
  if (band) {
    return {
      band: band.label,
      foirCap: band.foirCap,
      securedFoirCap: band.securedFoirCap,
      lowScore: band.lowScore,
    };
  }
  return { band: `under ${CREDIT_SCORE_FLOOR}`, foirCap: FOIR_CAP, securedFoirCap: FOIR_CAP, lowScore: true };
};

export const creditRefusal = (
  score: number | undefined,
  headlineLabel: string,
): EligibilityOutcome | null => {
  const policy = creditPolicyFor(score ?? 0);
  if (!policy) {
    return holding(
      headlineLabel,
      "Add your credit bureau score and we will estimate the loan you can service.",
      ["A score of 750 or above usually gets the widest repayment room and the best rate."],
    );
  }
  return null;
};
