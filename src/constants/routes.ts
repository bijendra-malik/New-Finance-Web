import { LOAN_SLUGS, loanKeyFor } from "./loanSlugs";
import type { LoanKey } from "./loanSlugs";

/** Site routes that are not tied to one loan product. */
export const ROUTES = {
  home: "/",
  login: "/login",
  requiredDocuments: "/requireddocument",
  productsServices: "/products-services",
  contact: "/contact",
  advertiseWithUs: "/advertise-with-us",
  termsOfUse: "/terms-of-use",
  termsConditions: "/terms-conditions",
  privacyPolicy: "/privacy-policy",
  globalResearch: "/global-research",
  emiCalculator: "/emi-calculator",
  eligibilityCalculator: "/eligibility-calculator",
  eligibilityCalculatorLegacy: "/eligibility/calculator",
  creditScore: "/credit-score",
  knowYourScore: "/know-your-score",
  knowYourScoreVerify: "/know-your-score/verify",
  knowYourScoreResult: "/know-your-score/result",
  improveCreditScore: "/how-to-improve-credit-score",
  faqs: "/faqs",
  careers: "/careers",
  careersApply: "/careers/apply",
  franchise: "/franchise",
  beAFranchisor: "/be-a-franchisor",
  franchiseLogin: "/franchise-login",
  franchisorDashboard: "/franchisor-dashboard",
  franchiseFiling: "/franchisor-dashboard/apply/:productKey",
  franchiseLoanForms: "/franchise/loan-forms",
  applications: "/applications",
  applicationStatus: "/application-status",
  franchiseApplicationStatus: "/franchise-application-status",
  notFound: "*",
} as const;

export interface LoanRouteEntry {
  label: string;
  detail: string;
  dashboard: string;
  documents: string;
}

/** Routes for each loan product: detail page, dashboard and required documents. */
export const LOAN_ROUTES: Readonly<Record<LoanKey, LoanRouteEntry>> = {
  personal: {
    label: "Personal Loan",
    detail: "/personal-loan",
    dashboard: "/dashboard/personalloan",
    documents: "/requireddocument/personal-loan",
  },
  business: {
    label: "Business Loan",
    detail: "/business-loan",
    dashboard: "/dashboard/businessloan",
    documents: "/requireddocument/business-loan",
  },
  home: {
    label: "Home Loan",
    detail: "/home-loan",
    dashboard: "/dashboard/homeloan",
    documents: "/requireddocument/home-loan",
  },
  lap: {
    label: "Loan Against Property",
    detail: "/loan-against-property",
    dashboard: "/dashboard/loanagainstproperty",
    documents: "/requireddocument/loan-against-property",
  },
  balanceTransfer: {
    label: "Balance Transfer",
    detail: "/balance-transfer",
    dashboard: "/dashboard/balancetransfer",
    documents: "/requireddocument/balance-transfer",
  },
  vehicleLoan: {
    label: "Vehicle Loan",
    detail: "/vehicle-loan",
    dashboard: "/dashboard/vehicleloan",
    documents: "/requireddocument/vehicle-loan",
  },
  creditCard: {
    label: "Credit Card",
    detail: "/credit-card",
    dashboard: "/dashboard/creditcard",
    documents: "/requireddocument/credit-card",
  },
  educationLoan: {
    label: "Education Loan",
    detail: "/education-loan",
    dashboard: "/dashboard/educationloan",
    documents: "/requireddocument/education-loan",
  },
  projectLoan: {
    label: "Project Loan",
    detail: "/project-loan",
    dashboard: "/dashboard/projectloan",
    documents: "/requireddocument/project-loan",
  },
  commercialPurchase: {
    label: "Commercial Purchase",
    detail: "/commercial-purchase",
    dashboard: "/dashboard/commercialpurchase",
    documents: "/requireddocument/commercial-purchase",
  },
  leaseRentalDiscounting: {
    label: "Lease Rental Discounting",
    detail: "/lease-rental",
    dashboard: "/dashboard/leaserental",
    documents: "/requireddocument/lease-rental",
  },
  workingCapital: {
    label: "Working Capital",
    detail: "/working-capital",
    dashboard: "/dashboard/workingcapital",
    documents: "/requireddocument/working-capital",
  },
  filmFunding: {
    label: "Film Funding",
    detail: "/film-loan",
    dashboard: "/dashboard/filmfunding",
    documents: "/requireddocument/film-funding",
  },
  odCcLimit: {
    label: "OD/CC Limit",
    detail: "/od-cc-limit",
    dashboard: "/dashboard/odcclimit",
    documents: "/requireddocument/od-cc-limit",
  },
  loanAgainstShare: {
    label: "Loan Against Share",
    detail: "/loan-against-shares",
    dashboard: "/dashboard/loanagainstshare",
    documents: "/requireddocument/loan-against-shares",
  },
  goldLoan: {
    label: "Gold Loan",
    detail: "/gold-loan",
    dashboard: "/dashboard/goldloan",
    documents: "/requireddocument/gold-loan",
  },
  fdiLoan: {
    label: "FDI",
    detail: "/fdi",
    dashboard: "/dashboard/fdi",
    documents: "/requireddocument/fdi",
  },
  npaLoan: {
    label: "NPA",
    detail: "/non-performing-assets",
    dashboard: "/dashboard/npa",
    documents: "/requireddocument/npa",
  },
};

/** Canonical product order, shared by the Loan Product menu and every product list. */
export const LOAN_MENU_ORDER: LoanKey[] = [
  "personal",
  "business",
  "home",
  "lap",
  "balanceTransfer",
  "projectLoan",
  "vehicleLoan",
  "educationLoan",
  "creditCard",
  "commercialPurchase",
  "workingCapital",
  "leaseRentalDiscounting",
  "odCcLimit",
  "loanAgainstShare",
  "filmFunding",
  "npaLoan",
  "goldLoan",
  "fdiLoan",
];

export const LOAN_MENU = LOAN_MENU_ORDER.map((key) => ({ key, ...LOAN_ROUTES[key] }));

const KEY_BY_SLUG = Object.fromEntries(
  Object.entries(LOAN_SLUGS).map(([key, slug]) => [slug, key]),
) as Readonly<Record<string, LoanKey>>;

export const loanRouteFor = (product: string): LoanRouteEntry | null => {
  const key =
    product in LOAN_ROUTES
      ? (product as LoanKey)
      : loanKeyFor(product) ?? KEY_BY_SLUG[product] ?? null;
  return key ? LOAN_ROUTES[key] : null;
};

export const loanLabelFor = (key: string | null | undefined): string | null =>
  key && key in LOAN_ROUTES ? LOAN_ROUTES[key as LoanKey].label : null;
