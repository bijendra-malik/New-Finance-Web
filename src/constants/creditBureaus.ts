export type CreditBureauId = "transunion" | "crif";

export interface CreditBureauOption {
  id: CreditBureauId;
  name: string;
  shortName: string;
  price: number;
  priceLabel: string;
  badge: string;
  summary: string;
  advantages: readonly string[];
}

export const CREDIT_BUREAUS: readonly CreditBureauOption[] = [
  {
    id: "transunion",
    name: "TransUnion CIBIL",
    shortName: "TransUnion",
    price: 99,
    priceLabel: "₹99",
    badge: "Most used",
    summary: "The CIBIL score that most banks and NBFCs check in India.",
    advantages: [
      "Most widely accepted by Indian banks & NBFCs",
      "Best before home, personal, business, or auto loans",
      "Covers accounts, enquiries, and repayment history",
      "Spot errors or overdues before applying",
      "Soft check — won't affect your score",
    ],
  },
  {
    id: "crif",
    name: "CRIF High Mark",
    shortName: "CRIF",
    price: 49,
    priceLabel: "₹49",
    badge: "Best price",
    summary: "A full credit report at a lower price from an RBI-licensed bureau.",
    advantages: [
      "RBI-licensed full credit report at ₹49",
      "Strong retail, MSME & microfinance coverage",
      "Shows open accounts, balances, and repayments",
      "Low-cost check before comparing loan offers",
      "Soft check — won't affect your score",
    ],
  },
];

export const creditBureauById = (id: string | null | undefined): CreditBureauOption | null =>
  CREDIT_BUREAUS.find((bureau) => bureau.id === id) ?? null;
