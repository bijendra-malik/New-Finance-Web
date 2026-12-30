import { Banknote, Landmark, TrendingUp, type LucideIcon } from "lucide-react";
import { LOAN_MENU_ORDER, LOAN_ROUTES } from "../../constants/routes";

export interface SpotlightService {
  title: string;
  tagline: string;
  desc: string;
  points: string[];
  icon: LucideIcon;
  href: string;
  cta: string;
}

export interface LoanRangeLink {
  key: string;
  label: string;
  href: string;
}

export const SPOTLIGHT_SERVICES: SpotlightService[] = [
  {
    title: "Investor",
    tagline: "Capital that grows with your business",
    desc: "Structured investment and funding solutions that connect growing businesses with the right investors.",
    icon: TrendingUp,
    href: "/contact",
    cta: "Enquire Now",
    points: [
      "Funding against company valuation, case by case",
      "Equity and structured investor participation",
      "Long-tenure growth capital for expansion",
      "End-to-end structuring and documentation support",
    ],
  },
  {
    title: "NBFC Funding",
    tagline: "Fast, flexible non-bank funding",
    desc: "Loan syndication through leading NBFCs for borrowers who need speed and flexibility over paperwork.",
    icon: Banknote,
    href: "/contact",
    cta: "Enquire Now",
    points: [
      "Faster approvals with simpler documentation",
      "Flexible structures for business and project needs",
      "Customised repayment aligned with cash flow",
      "Access to a wide network of NBFC partners",
    ],
  },
  {
    title: "Bank Funding",
    tagline: "Right bank at your doorstep",
    desc: "Direct access to leading banks and their full product range at the most competitive terms.",
    icon: Landmark,
    href: "/contact",
    cta: "Enquire Now",
    points: [
      "Personal, business, home, LAP, vehicle and more",
      "Competitive bank interest rates and tenures",
      "One application syndicated across multiple banks",
      "A dedicated loan specialist for every file",
    ],
  },
];

export const LOAN_RANGE_PRODUCTS: LoanRangeLink[] = LOAN_MENU_ORDER.map((key) => ({
  key,
  label: key === "npaLoan" ? "NPA Resolution" : LOAN_ROUTES[key].label,
  href: LOAN_ROUTES[key].detail,
}));
