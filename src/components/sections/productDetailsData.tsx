import { PRODUCTS as ELIGIBILITY_PRODUCTS } from "../../pages/eligibility/models/config";
import { LOAN_MENU_ORDER } from "../../constants/routes";
import { ArrowLeftRight, BadgeCheck, Banknote, Building2, CalendarRange, Car, Clock, FileText, Gift, Globe, Landmark, Layers, Lock, Percent, PiggyBank, Receipt, RefreshCw, Scale, ShieldCheck, SlidersHorizontal, TrendingUp, Users, Wallet, Zap } from "lucide-react";
export interface Feature {
  icon: React.ReactNode;
  title: string;
  desc: string;
}
export interface Product {
  id: string;
  label: string;
  heading: string;
  subtitle: string;
  features: Feature[];
}

export const products: Product[] = [
  {
    id: "personal",
    label: "Personal Loan",
    heading: "Personal Loan",
    subtitle: "Fulfill Your Dreams Instantly With Collateral-Free Personal Loans",
    features: [
      { icon: <Banknote />, title: "Instant Disbursal", desc: "Amount Credited To Your Account Within 24 Hours Of Document Verification" },
      { icon: <ShieldCheck />, title: "No Collateral", desc: "100% Unsecured Loan — No Property Or Asset Required As Security" },
      { icon: <CalendarRange />, title: "Flexible Tenure", desc: "Repay Comfortably Over 12 To 60 Months At Competitive Interest Rates" },
      { icon: <FileText />, title: "Minimal Paperwork", desc: "Digital KYC And E-Signature. Apply With Just Aadhaar, PAN And Bank Statement" },
    ],
  },
  {
    id: "business",
    label: "Business Loan",
    heading: "Business Loan",
    subtitle: "Fuel Your Business Growth With Fast, Flexible Funding",
    features: [
      { icon: <PiggyBank />, title: "Flexible Funding", desc: "Unsecured Business Loans For Expansion, Inventory, Working Capital And Equipment" },
      { icon: <Landmark />, title: "Overdraft Facility", desc: "Flexible Overdraft Limit To Manage Cash Flow Fluctuations With Ease" },
      { icon: <Users />, title: "Dedicated Manager", desc: "Assigned Relationship Manager Guides You From Application To Disbursal" },
      { icon: <ShieldCheck />, title: "Collateral Free", desc: "No Security Deposit Required — Just Healthy Business Financials And Credit History" },
    ],
  },
  {
    id: "home",
    label: "Home Loan",
    heading: "Home Loan",
    subtitle: "Make Your Dream Home A Reality With Loans At Lowest Rates",
    features: [
      { icon: <PiggyBank />, title: "Home Financing", desc: "Finance Your Dream Home — Purchase, Construction, Or Renovation — At Competitive Rates" },
      { icon: <CalendarRange />, title: "30-Year Tenure", desc: "Extended Repayment Period Up To 30 Years Keeping Your EMIs Affordable" },
      { icon: <Receipt />, title: "Tax Savings", desc: "Save Up To ₹3.5 Lakhs Annually On Interest And Principal Under 80C And 24(b)" },
      { icon: <ArrowLeftRight />, title: "Balance Transfer", desc: "Switch Your Existing Home Loan To Us And Save Significantly On Interest Outgo" },
    ],
  },
  {
    id: "lap",
    label: "Loan Against Property",
    heading: "Loan Against Property",
    subtitle: "Leverage Your Property To Meet Large Financial Needs At Lower Interest Rates",
    features: [
      { icon: <PiggyBank />, title: "Property-Based Funding", desc: "Funding Based On The Market Value Of Your Property" },
      { icon: <Percent />, title: "Lower Interest Rate", desc: "Secured Nature Means Significantly Lower Rates Compared To Personal Loans" },
      { icon: <Layers />, title: "Multi-Purpose Use", desc: "Use For Business Expansion, Education, Medical Emergencies, Or Any Personal Need" },
      { icon: <CalendarRange />, title: "Up To 15 Years", desc: "Comfortable Repayment Tenure With Part-Prepayment Allowed Without Penalty" },
    ],
  },
  {
    id: "balanceTransfer",
    label: "Balance Transfer",
    heading: "Balance Transfer",
    subtitle: "Move Your Existing High-Interest Loans To Us And Save Thousands Every Month",
    features: [
      { icon: <Wallet />, title: "Lower EMIs", desc: "Switch To Lower Interest Rates And Immediately Reduce Your Monthly EMI Outgo" },
      { icon: <TrendingUp />, title: "Top-Up Loan", desc: "Get Additional Funds Over Your Transferred Amount At No Extra Documentation" },
      { icon: <Zap />, title: "Quick Processing", desc: "Seamless Takeover Processed In As Little As 5 Working Days" },
      { icon: <ShieldCheck />, title: "Zero Prepayment", desc: "No Hidden Charges Or Prepayment Penalties When You Close Early" },
    ],
  },
  {
    id: "vehicleLoan",
    label: "Vehicle Loan",
    heading: "Vehicle Loan",
    subtitle: "Drive Your Dream Vehicle Today With Fast Approvals And Flexible EMI Options",
    features: [
      { icon: <BadgeCheck />, title: "Same-Day Approval", desc: "Get Loan Approved Within Hours — Drive Out Of The Showroom The Same Day" },
      { icon: <PiggyBank />, title: "Up To 100% Funding", desc: "Finance The Entire On-Road Price Of Your New Or Used Vehicle With Us" },
      { icon: <CalendarRange />, title: "Flexible Tenure", desc: "Choose Repayment Tenure From 12 To 84 Months To Suit Your Budget" },
      { icon: <Car />, title: "Any Brand", desc: "Loans Available For All Major Vehicle Brands — New, Used, And Commercial Vehicles" },
    ],
  },
  {
    id: "creditCard",
    label: "Credit Card",
    heading: "Premium Credit Cards",
    subtitle: "Unlock Exclusive Rewards And Benefits With Our Range Of Credit Cards",
    features: [
      {
        icon: <Gift />,
        title: "Rewards Program",
        desc: "Earn Points On Every Transaction And Redeem For Exclusive Rewards And Travel Benefits",
      },
      {
        icon: <Lock />,
        title: "Zero Fraud Liability",
        desc: "Advanced Security Features Protect You From Unauthorized Transactions 24/7",
      },
      {
        icon: <Globe />,
        title: "Global Acceptance",
        desc: "Use Your Card At 50+ Million Locations Worldwide With Zero Foreign Transaction Fees",
      },
      {
        icon: <BadgeCheck />,
        title: "Instant Approval",
        desc: "Get Approval In Minutes With Our Digital-First Application Process",
      },
    ],
  },
  {
    id: "educationLoan",
    label: "Education Loan",
    heading: "Education Loan",
    subtitle: "Invest In Your Future With Flexible Education Financing",
    features: [
      { icon: <PiggyBank />, title: "All-Inclusive Coverage", desc: "Cover Tuition, Accommodation, Travel And All Academic Expenses For Top Institutions Globally" },
      { icon: <Clock />, title: "Moratorium Period", desc: "No Repayment During Course Duration + 6 Months Grace Period After Completion" },
      { icon: <Receipt />, title: "Tax Benefits", desc: "Claim Deduction On Interest Paid Under Section 80E Of Income Tax Act" },
      { icon: <Banknote />, title: "Quick Disbursal", desc: "Funds Disbursed Directly To Institution Within 7 Working Days Of Approval" },
    ],
  },
  {
    id: "projectLoan",
    label: "Project Loan",
    heading: "Project Loan",
    subtitle: "Finance Your Business Projects With Tailored Funding",
    features: [
      { icon: <PiggyBank />, title: "Project Financing", desc: "Structured Financing For Infrastructure, Manufacturing, And Development Projects" },
      { icon: <Banknote />, title: "Quick Disbursal", desc: "Seamless Fund Disbursement Based On Project Milestones" },
      { icon: <Users />, title: "Expert Support", desc: "Project Management Guidance From Seasoned Finance Professionals" },
      { icon: <CalendarRange />, title: "Flexible Tenure", desc: "Repayment Aligned With Project Cash Flow" },
    ],
  },
  {
    id: "commercialPurchase",
    label: "Commercial Purchase",
    heading: "Commercial Purchase",
    subtitle: "Buy Commercial Properties And Spaces With Secured Financing",
    features: [
      { icon: <Scale />, title: "Property Financing", desc: "Financing Based On Commercial Property Value" },
      { icon: <Percent />, title: "Competitive Rates", desc: "Industry-Leading Interest Rates From 11% p.a." },
      { icon: <BadgeCheck />, title: "Quick Approval", desc: "Fast-Track Approval Within 48 Hours For Eligible Properties" },
      { icon: <CalendarRange />, title: "Extended Tenure", desc: "Up To 20 Years Repayment Period For Commercial Property" },
    ],
  },
  {
    id: "leaseRentalDiscounting",
    label: "Lease Rental Discounting",
    heading: "Lease Rental Discounting",
    subtitle: "Unlock Working Capital Against Lease Rental Agreements",
    features: [
      { icon: <PiggyBank />, title: "Instant Liquidity", desc: "Immediate Cash Against Future Lease Rental Income" },
      { icon: <Zap />, title: "Simple Process", desc: "Minimal Documentation — Just Lease Agreement And Financials" },
      { icon: <SlidersHorizontal />, title: "Flexible Terms", desc: "Customize Repayment To Match Your Business Needs" },
      { icon: <ShieldCheck />, title: "No Collateral", desc: "Lease Itself Acts As Security — No Additional Guarantees Needed" },
    ],
  },
  {
    id: "workingCapital",
    label: "Working Capital",
    heading: "Working Capital",
    subtitle: "Boost Business Operations With Flexible Working Capital",
    features: [
      { icon: <Zap />, title: "Quick Access", desc: "Immediate Funds To Manage Inventory And Receivables" },
      { icon: <Landmark />, title: "Overdraft Facility", desc: "Flexible Line Of Credit For Seasonal Business Variations" },
      { icon: <Wallet />, title: "Flexible Repayment", desc: "Pay Only Interest During Low-Revenue Months" },
      { icon: <FileText />, title: "Minimal Documentation", desc: "Easy Approval Based On Business Financials" },
    ],
  },
  {
    id: "filmFunding",
    label: "Film Funding",
    heading: "Film Funding",
    subtitle: "Finance Your Creative Projects With Dedicated Film Production Loans",
    features: [
      { icon: <Layers />, title: "Creative Financing", desc: "Tailored Solutions For Film Production, Distribution, And Marketing" },
      { icon: <Banknote />, title: "Quick Disbursement", desc: "Funds Disbursed At Different Project Milestones" },
      { icon: <Users />, title: "Industry Experts", desc: "Dedicated Team With Film Industry Expertise" },
      { icon: <SlidersHorizontal />, title: "Flexible Terms", desc: "Repayment Aligned With Film Revenue Collection" },
    ],
  },
  {
    id: "odCcLimit",
    label: "OD/CC Limit",
    heading: "OD & CC Limit",
    subtitle: "Flexible Overdraft And Cash Credit Limits Against Your Property — Pay Interest Only On What You Use",
    features: [
      { icon: <Wallet />, title: "Pay-As-You-Use", desc: "Interest Charged Only On The Utilised Amount, Not On The Sanctioned Limit" },
      { icon: <RefreshCw />, title: "Renewable Limit", desc: "Renew Your Limit Annually With Minimal Documentation And No Fresh Processing" },
      { icon: <Building2 />, title: "Against Property", desc: "Sanctioned Against Residential, Commercial, Or Industrial Property At Attractive Rates" },
      { icon: <TrendingUp />, title: "Instant Top-Up", desc: "Withdraw And Deposit Funds Anytime Within Your Sanctioned Limit" },
    ],
  },
  {
    id: "loanAgainstShare",
    label: "Loan Against Share",
    heading: "Loan Against Share",
    subtitle: "Unlock Liquidity From Your Shares And Securities Without Selling Your Portfolio",
    features: [
      { icon: <TrendingUp />, title: "Stay Invested", desc: "Keep Your Portfolio Intact While Accessing Funds Against Pledged Securities" },
      { icon: <PiggyBank />, title: "Same-Day Liquidity", desc: "Funds Disbursed Quickly After Pledge Creation In Your Demat Account" },
      { icon: <Percent />, title: "Lower Interest", desc: "Secured Against Shares And Mutual Funds — Rates Lower Than Personal Loans" },
      { icon: <Lock />, title: "No Selling Pressure", desc: "Avoid Capital Gains Tax And Market-Timing Pressure — Pledge Instead Of Selling" },
    ],
  },
  {
    id: "goldLoan",
    label: "Gold Loan",
    heading: "Gold Loan",
    subtitle: "Get Instant Cash Against Your Gold Jewellery At Attractive Interest Rates",
    features: [
      { icon: <Clock />, title: "45-Minute Approval", desc: "Walk In With Your Gold, Walk Out With Funds — Approval Within The Hour" },
      { icon: <Lock />, title: "Safe Custody", desc: "Your Gold Is Insured And Stored In Tamper-Proof Sealed Packets" },
      { icon: <Scale />, title: "Best Valuation", desc: "Transparent, Certified Valuation Of Your Ornaments At The Highest Market Rates" },
      { icon: <Wallet />, title: "Flexible Repayment", desc: "Pay Only Interest During The Tenure And Principal At Maturity, Or Choose EMIs" },
    ],
  },
  {
    id: "fdiLoan",
    label: "FDI",
    heading: "Foreign Direct Investment (FDI)",
    subtitle: "Structured FDI Funding Solutions For Businesses Expanding Into India",
    features: [
      { icon: <Layers />, title: "End-to-End Structuring", desc: "Complete Guidance On FEMA-Compliant FDI Structure And Documentation" },
      { icon: <BadgeCheck />, title: "Regulatory Compliance", desc: "RBI Reporting, Sectoral Caps, And Approval-Route Filings Handled By Experts" },
      { icon: <PiggyBank />, title: "Competitive Funding", desc: "Funding Against Company Valuation Or Collateral Property, On A Case-By-Case Basis" },
      { icon: <PiggyBank />, title: "Growth Capital", desc: "Long-Tenure Capital For Expansion, Capex, And Working-Capital Needs" },
    ],
  },
  {
    id: "npaLoan",
    label: "NPA",
    heading: "NPA (Non-Performing Assets)",
    subtitle: "Restructure And Resolve NPAs With Specialized Financial Solutions",
    features: [
      { icon: <RefreshCw />, title: "NPA Resolution", desc: "Structured Solutions To Resolve Non-Performing Assets" },
      { icon: <RefreshCw />, title: "Fast Restructuring", desc: "Quick Approval And Restructuring Of Existing NPAs" },
      { icon: <Users />, title: "Expert Handling", desc: "Experienced Team For Seamless NPA Restructuring" },
      { icon: <Wallet />, title: "Flexible Payment", desc: "Customized Repayment Schedules For NPA Borrowers" },
    ],
  },
];

const menuOrder: readonly string[] = LOAN_MENU_ORDER;
products.sort((a, b) => menuOrder.indexOf(a.id) - menuOrder.indexOf(b.id));

export const VISIBLE_COUNT = 5;

// Display label for cards that do not use the eligibility ROI below.
const STATIC_PRODUCT_META: Record<string, string> = {
  personal: "Start With 10.5% P.A.",
  business: "Start With 11.5% P.A.",
  home: "Start With 7.25% P.A.",
  vehicleLoan: "Start With 7.5% P.A.",
  educationLoan: "Start With 6% P.A.",
  commercialPurchase: "Start With 10.5% P.A.",
  leaseRentalDiscounting: "Start With 9% P.A.",
  workingCapital: "Start With 10.5% P.A.",
  loanAgainstShare: "Start With 10% P.A.",
  goldLoan: "Start With 8% P.A.",
  balanceTransfer: "Save Up To 40%",
  creditCard: "0% Interest",
  filmFunding: "Equity Against Valuation",
  fdiLoan: "Tailored Funding",
  npaLoan: "Start With 12.5% P.A.",
};

const eligibilityRateLabel = (id: string): string | undefined => {
  const spec = ELIGIBILITY_PRODUCTS.find((product) => product.key === id);
  return spec ? `Start With ${spec.roi}% P.A.` : undefined;
};

const productMeta: Record<string, string> = { ...STATIC_PRODUCT_META };
for (const { id } of products) {
  const label = eligibilityRateLabel(id);
  if (label && !productMeta[id]) productMeta[id] = label;
}

export const PRODUCT_META: Record<string, string> = productMeta;
