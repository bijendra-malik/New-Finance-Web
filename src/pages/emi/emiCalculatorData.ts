import { LOAN_AMOUNT_RANGES } from "../../constants/masters";
import { LOAN_MENU_ORDER } from "../../constants/routes";
import { PRODUCT_ROI, type EmiRoiKey } from "../../constants/productRoi";
import { formatINRRounded } from "../../utils/formatters";

export const T = {
  navy: "var(--brand-navy)",
  navyDeep: "#032B5C",
  gold: "var(--brand-yellow)",
  goldSoft: "#E7F98F",
  cream: "#F1FAF8",
  paper: "#FFFFFF",
  ink: "#0C2A4D",
  inkSoft: "var(--brand-gray)",
  emerald: "var(--brand-teal)",
  emeraldSoft: "#D7F5F1",
  rust: "#2E6FB5",
  rustSoft: "#DEEAF8",
  limeDark: "#8FA916",
  limeSoft: "#F2FAD1",
  line: "#E2E8E7",
  onNavyMuted: "#D5E6F3",
  cardShadow: "0 18px 44px -34px rgba(4,78,116,0.5)",
  rowAlt: "#F7FBFB",
  rowHover: "#EEF7F5",
  totalTint: "#FBF7E6",
};

export const EMI_CARD_STYLE = {
  background: T.paper,
  border: `1px solid ${T.line}`,
  boxShadow: T.cardShadow,
};

export const EMI_FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2";

export const serif = { fontFamily: "'Fraunces', Georgia, serif" };

// ── Loan type config ──────────────────────────────────────────────────────────
const loanTypeDefs = [
  { id: "personal", label: "Personal", full: "Personal Loan", minAmt: LOAN_AMOUNT_RANGES.personal.min, maxAmt: 5_000_000, minTenure: 1, maxTenure: 7 },
  { id: "business", label: "Business", full: "Business Loan", minAmt: LOAN_AMOUNT_RANGES.business.min, maxAmt: 10_000_000, minTenure: 1, maxTenure: 5 },
  { id: "home", label: "Home", full: "Home Loan", minAmt: LOAN_AMOUNT_RANGES.home.min, maxAmt: 100_000_000, minTenure: 5, maxTenure: 30 },
  { id: "lap", label: "Property", full: "Loan Against Property", minAmt: LOAN_AMOUNT_RANGES.loanAgainstProperty.min, maxAmt: 100_000_000, minTenure: 5, maxTenure: 20 },
  { id: "balance", label: "Transfer", full: "Balance Transfer", minAmt: LOAN_AMOUNT_RANGES.balanceTransfer.min, maxAmt: 50_000_000, minTenure: 1, maxTenure: 30 },
  { id: "project", label: "Project", full: "Project Loan", minAmt: LOAN_AMOUNT_RANGES.project.min, maxAmt: 500_000_000, minTenure: 1, maxTenure: 7 },
  { id: "vehicle", label: "Vehicle", full: "Vehicle Loan", minAmt: LOAN_AMOUNT_RANGES.vehicle.min, maxAmt: 20_000_000, minTenure: 1, maxTenure: 7 },
  { id: "education", label: "Education", full: "Education Loan", minAmt: LOAN_AMOUNT_RANGES.education.min, maxAmt: 30_000_000, minTenure: 1, maxTenure: 15 },
  { id: "credit", label: "Credit Card", full: "Credit Card", minAmt: 10000, maxAmt: 500000, minTenure: 1, maxTenure: 3 },
  { id: "commercial", label: "Commercial", full: "Commercial Purchase", minAmt: LOAN_AMOUNT_RANGES.commercialPurchase.min, maxAmt: 100_000_000, minTenure: 1, maxTenure: 10 },
  { id: "working", label: "Working Cap", full: "Working Capital", minAmt: LOAN_AMOUNT_RANGES.workingCapital.min, maxAmt: 50_000_000, minTenure: 1, maxTenure: 5 },
  { id: "lrd", label: "Lease Rent", full: "Lease Rental Discounting", minAmt: LOAN_AMOUNT_RANGES.leaseRental.min, maxAmt: 250_000_000, minTenure: 1, maxTenure: 10 },
  { id: "shares", label: "Shares", full: "Loan Against Shares", minAmt: LOAN_AMOUNT_RANGES.loanAgainstShare.min, maxAmt: 50_000_000, minTenure: 1, maxTenure: 10 },
  { id: "gold", label: "Gold", full: "Gold Loan", minAmt: LOAN_AMOUNT_RANGES.gold.min, maxAmt: 5_000_000, minTenure: 1, maxTenure: 3 },
  { id: "custom", label: "Custom", full: "Custom", minAmt: 0, maxAmt: 100_000_000, minTenure: 1, maxTenure: 30 },
];

// EMI calculator loan types → canonical product keys the application form expects.
export const applyProductKeys: Readonly<Record<string, EmiRoiKey>> = {
  personal: "personal",
  home: "home",
  vehicle: "vehicleLoan",
  business: "business",
  education: "educationLoan",
  lap: "lap",
  balance: "balanceTransfer",
  credit: "creditCard",
  project: "projectLoan",
  commercial: "commercialPurchase",
  working: "workingCapital",
  lrd: "leaseRentalDiscounting",
  gold: "goldLoan",
  shares: "loanAgainstShare",
};

const menuOrder: readonly string[] = LOAN_MENU_ORDER;
const menuRank = (id: string) =>
  id === "custom" ? menuOrder.length : menuOrder.indexOf(applyProductKeys[id]);

export const loanTypes = [...loanTypeDefs]
  .map((type) => ({
    ...type,
    rate: type.id === "custom" ? 0 : PRODUCT_ROI[applyProductKeys[type.id]],
  }))
  .sort((a, b) => menuRank(a.id) - menuRank(b.id));

// ── Helpers ───────────────────────────────────────────────────────────────────
export const fmt = formatINRRounded;
