import { LOAN_ROUTES } from "../../constants/loanRoutes";
import type { LoanKey } from "../../constants/loanSlugs";
import { DEFAULT_ELIGIBILITY_PATH } from "../../pages/eligibility/routes";
import { PRODUCTS, productPath } from "../../pages/eligibility/models";

export type NavItem = { label: string; href: string; dropdown?: string; match?: string };

export type MenuItem = { key: string; label: string; to: string };

const LOAN_MENU_ORDER: LoanKey[] = [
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

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Loan Product", dropdown: "loans", href: "", match: "/showdetails" },
  { label: "EMI Calculator", href: "/emi-calculator" },
  { label: "Check Loan Eligibility", dropdown: "eligibility", href: DEFAULT_ELIGIBILITY_PATH, match: "/eligibility-calculator" },
  { label: "Contact Us", href: "/contact" },
  { label: "Be a Franchisee", href: "/franchise" },
];

export const FRANCHISEE_LOGIN_LINK: NavItem = { label: "Franchisee Login", href: "/franchise-login" };
export const APPLICATION_STATUS_LINK: NavItem = { label: "Check Application Status", href: "/application-status" };

/** Items shown inside a mega-menu/dropdown. */
export const menuItems = (dropdown: string): MenuItem[] =>
  dropdown === "loans"
    ? LOAN_MENU.map((item) => ({ key: item.key, label: item.label, to: item.detail }))
    : PRODUCTS.map((item) => ({ key: item.key, label: item.label, to: productPath(item.key) }));

const DROPDOWN_COLUMNS = 3;

/** Split a dropdown into balanced columns for the mega menu. */
export const dropdownColumns = (dropdown: string): MenuItem[][] => {
  const items = menuItems(dropdown);
  const base = Math.floor(items.length / DROPDOWN_COLUMNS);
  const remainder = items.length % DROPDOWN_COLUMNS;
  let cursor = 0;
  return Array.from({ length: DROPDOWN_COLUMNS }, (_, index) => {
    const size = base + (index < remainder ? 1 : 0);
    const column = items.slice(cursor, cursor + size);
    cursor += size;
    return column;
  }).filter((column) => column.length > 0);
};

export const isRouteActive = (pathname: string, href: string, match?: string) =>
  match
    ? pathname.startsWith(match)
    : href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
