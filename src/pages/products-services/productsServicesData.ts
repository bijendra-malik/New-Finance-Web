import { Banknote, Globe, Landmark, TrendingUp, type LucideIcon } from "lucide-react";
import { LOAN_MENU_ORDER } from "../../constants/routes";

export interface SpotlightService {
  title: string;
  tagline: string;
  desc: string;
  points: string[];
  icon: LucideIcon;
}

export const SPOTLIGHT_SERVICES: SpotlightService[] = [
  {
    title: "Investor",
    tagline: "Capital that grows with your business",
    desc: "Structured investment and funding solutions that connect growing businesses with the right investors.",
    icon: TrendingUp,
    points: [
      "Funding against company valuation, case by case",
      "Equity and structured investor participation",
      "Long-tenure growth capital for expansion",
      "End-to-end structuring and documentation support",
    ],
  },
  {
    title: "FDI",
    tagline: "Foreign Direct Investment, done right",
    desc: "FEMA-compliant FDI solutions for businesses expanding into India, with full regulatory guidance.",
    icon: Globe,
    points: [
      "Complete guidance on FEMA-compliant FDI structure",
      "RBI reporting, sectoral caps and approval-route filings",
      "Funding against company valuation or collateral property",
      "Handled end to end by experts",
    ],
  },
  {
    title: "NBFC Funding",
    tagline: "Fast, flexible non-bank funding",
    desc: "Loan syndication through leading NBFCs for borrowers who need speed and flexibility over paperwork.",
    icon: Banknote,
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
    points: [
      "Personal, business, home, LAP, vehicle and more",
      "Competitive bank interest rates and tenures",
      "One application syndicated across multiple banks",
      "A dedicated loan specialist for every file",
    ],
  },
];

export const OTHER_LOAN_PRODUCTS = LOAN_MENU_ORDER.filter(
  (key) => key !== "fdiLoan" && key !== "npaLoan",
);
