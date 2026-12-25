import { PRODUCTS, productPath } from "./models";

export const eligibilityPathForLoanKey = (key: string | null | undefined): string | null => {
  const product = key ? PRODUCTS.find((item) => item.key === key) : undefined;
  return product ? productPath(product.key) : null;
};

export const DEFAULT_ELIGIBILITY_PATH = productPath("personal");
