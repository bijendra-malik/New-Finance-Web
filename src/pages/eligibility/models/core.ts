import { ROUTES } from "../../../constants/routes";
import { MIN_ASSET_LTV, PRODUCTS, type ProductSpec } from "./config";

// ── Product lookup and routes ─────────────────────────────────────────────────

export const productByKey = (key: string): ProductSpec =>
  PRODUCTS.find((product) => product.key === key) ?? (PRODUCTS.find((product) => product.key === "personal") as ProductSpec);

export const productSlug = (product: ProductSpec): string =>
  product.label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const productBySlug = (slug: string | undefined): ProductSpec | null =>
  slug ? (PRODUCTS.find((product) => productSlug(product) === slug) ?? null) : null;

export const productPath = (key: string): string =>
  `${ROUTES.eligibilityCalculator}/${productSlug(productByKey(key))}`;

// ── Result types, as the result panel reads them ──────────────────────────────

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
  message: string;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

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

export const tenureText = (months: number): string => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  if (rest) parts.push(`${rest} ${rest === 1 ? "month" : "months"}`);
  return parts.join(" ") || "0 months";
};
