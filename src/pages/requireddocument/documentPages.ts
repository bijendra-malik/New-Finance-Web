import { LOAN_MENU } from "../../constants/routes";
import type { DocumentPageContent } from "./documents/types";
import { PERSONAL_LOAN_PAGE } from "./documents/personalLoan";
import { CREDIT_CARD_PAGE } from "./documents/creditCard";
import { BUSINESS_LOAN_PAGE } from "./documents/businessLoan";
import { WORKING_CAPITAL_PAGE } from "./documents/workingCapital";
import { OD_CC_LIMIT_PAGE } from "./documents/odCcLimit";
import { PROJECT_LOAN_PAGE } from "./documents/projectLoan";
import { FILM_FUNDING_PAGE } from "./documents/filmFunding";
import { HOME_LOAN_PAGE } from "./documents/homeLoan";
import { LOAN_AGAINST_PROPERTY_PAGE } from "./documents/loanAgainstProperty";
import { BALANCE_TRANSFER_PAGE } from "./documents/balanceTransfer";
import { LEASE_RENTAL_PAGE } from "./documents/leaseRental";
import { COMMERCIAL_PURCHASE_PAGE } from "./documents/commercialPurchase";
import { VEHICLE_LOAN_PAGE } from "./documents/vehicleLoan";
import { GOLD_LOAN_PAGE } from "./documents/goldLoan";
import { LOAN_AGAINST_SHARE_PAGE } from "./documents/loanAgainstShare";
import { NPA_PAGE } from "./documents/npa";
import { FDI_PAGE } from "./documents/fdi";
import { EDUCATION_LOAN_PAGE } from "./documents/educationLoan";

export const DOCUMENT_PAGES: Record<string, DocumentPageContent> = {
  "personal-loan": PERSONAL_LOAN_PAGE,
  "home-loan": HOME_LOAN_PAGE,
  "loan-against-property": LOAN_AGAINST_PROPERTY_PAGE,
  "balance-transfer": BALANCE_TRANSFER_PAGE,
  "lease-rental": LEASE_RENTAL_PAGE,
  "commercial-purchase": COMMERCIAL_PURCHASE_PAGE,
  "business-loan": BUSINESS_LOAN_PAGE,
  "vehicle-loan": VEHICLE_LOAN_PAGE,
  "credit-card": CREDIT_CARD_PAGE,
  "gold-loan": GOLD_LOAN_PAGE,
  "loan-against-shares": LOAN_AGAINST_SHARE_PAGE,
  "working-capital": WORKING_CAPITAL_PAGE,
  "od-cc-limit": OD_CC_LIMIT_PAGE,
  "project-loan": PROJECT_LOAN_PAGE,
  "film-funding": FILM_FUNDING_PAGE,
  npa: NPA_PAGE,
  fdi: FDI_PAGE,
  "education-loan": EDUCATION_LOAN_PAGE,
};

export const DOCUMENT_PAGE_OPTIONS = LOAN_MENU.flatMap((item) => {
  const slug = item.documents.replace("/requireddocument/", "");
  const page = DOCUMENT_PAGES[slug];
  return page ? [{ slug, label: page.loanName }] : [];
});
