/** Loan catalogue shown by the ProductDetails section — data only, no layout. */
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
    subtitle: "Fulfill Your Dreams Instantly With Collateral-Free Personal Loans Up To ₹40 Lakhs",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Instant Disbursal", desc: "Amount Credited To Your Account Within 24 Hours Of Document Verification" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "No Collateral", desc: "100% Unsecured Loan — No Property Or Asset Required As Security" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/><path d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Flexible Tenure", desc: "Repay Comfortably Over 12 To 60 Months At Competitive Interest Rates" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Minimal Paperwork", desc: "Digital KYC And E-Signature. Apply With Just Aadhaar, PAN And Bank Statement" },
    ],
  },
  {
    id: "business",
    label: "Business Loan",
    heading: "Business Loan",
    subtitle: "Fuel Your Business Growth With Fast, Flexible Funding Up To ₹2 Crores",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Up To ₹2 Crores", desc: "Unsecured Business Loans For Expansion, Inventory, Working Capital And Equipment" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Overdraft Facility", desc: "Flexible Overdraft Limit To Manage Cash Flow Fluctuations With Ease" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Dedicated Manager", desc: "Assigned Relationship Manager Guides You From Application To Disbursal" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Collateral Free", desc: "No Security Deposit Required — Just Healthy Business Financials And Credit History" },
    ],
  },
  {
    id: "home",
    label: "Home Loan",
    heading: "Home Loan",
    subtitle: "Make Your Dream Home A Reality With Loans Up To ₹5 Crores At Lowest Rates",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Up To ₹5 Crores", desc: "Finance Your Dream Home — Purchase, Construction, Or Renovation — At Competitive Rates" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "30-Year Tenure", desc: "Extended Repayment Period Up To 30 Years Keeping Your EMIs Affordable" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Tax Savings", desc: "Save Up To ₹3.5 Lakhs Annually On Interest And Principal Under 80C And 24(b)" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Balance Transfer", desc: "Switch Your Existing Home Loan To Us And Save Significantly On Interest Outgo" },
    ],
  },
  {
    id: "lap",
    label: "Loan Against Property",
    heading: "Loan Against Property",
    subtitle: "Leverage Your Property To Meet Large Financial Needs At Lower Interest Rates",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "High Loan Value", desc: "Get Up To 70% Of Your Property's Market Value As Loan Amount" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Lower Interest Rate", desc: "Secured Nature Means Significantly Lower Rates Compared To Personal Loans" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Multi-Purpose Use", desc: "Use For Business Expansion, Education, Medical Emergencies, Or Any Personal Need" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Up To 15 Years", desc: "Comfortable Repayment Tenure With Part-Prepayment Allowed Without Penalty" },
    ],
  },
  {
    id: "balanceTransfer",
    label: "Balance Transfer",
    heading: "Balance Transfer",
    subtitle: "Move Your Existing High-Interest Loans To Us And Save Thousands Every Month",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Lower EMIs", desc: "Switch To Lower Interest Rates And Immediately Reduce Your Monthly EMI Outgo" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Top-Up Loan", desc: "Get Additional Funds Over Your Transferred Amount At No Extra Documentation" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Quick Processing", desc: "Seamless Takeover Processed In As Little As 5 Working Days" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/></svg>, title: "Zero Prepayment", desc: "No Hidden Charges Or Prepayment Penalties When You Close Early" },
    ],
  },
  {
    id: "vehicleLoan",
    label: "Vehicle Loan",
    heading: "Vehicle Loan",
    subtitle: "Drive Your Dream Vehicle Today With Fast Approvals And Flexible EMI Options",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Same-Day Approval", desc: "Get Loan Approved Within Hours — Drive Out Of The Showroom The Same Day" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V7m0 1v8m0 0v1" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Up To 100% Funding", desc: "Finance The Entire On-Road Price Of Your New Or Used Vehicle With Us" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Flexible Tenure", desc: "Choose Repayment Tenure From 12 To 84 Months To Suit Your Budget" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Any Brand", desc: "Loans Available For All Major Vehicle Brands — New, Used, And Commercial Vehicles" },
    ],
  },
  {
    id: "creditCard",
    label: "Credit Card",
    heading: "Premium Credit Cards",
    subtitle: "Unlock Exclusive Rewards And Benefits With Our Range Of Credit Cards",
    features: [
      {
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
        title: "Rewards Program",
        desc: "Earn Points On Every Transaction And Redeem For Exclusive Rewards And Travel Benefits",
      },
      {
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
        title: "Zero Fraud Liability",
        desc: "Advanced Security Features Protect You From Unauthorized Transactions 24/7",
      },
      {
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0110.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
        title: "Global Acceptance",
        desc: "Use Your Card At 50+ Million Locations Worldwide With Zero Foreign Transaction Fees",
      },
      {
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
        title: "Instant Approval",
        desc: "Get Approval In Minutes With Our Digital-First Application Process",
      },
    ],
  },
  {
    id: "educationLoan",
    label: "Education Loan",
    heading: "Education Loan",
    subtitle: "Invest In Your Future With Flexible Education Financing Up To ₹75 Lakhs",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5z"/><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Up To ₹75 Lakhs", desc: "Cover Tuition, Accommodation, Travel And All Academic Expenses For Top Institutions Globally" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Moratorium Period", desc: "No Repayment During Course Duration + 6 Months Grace Period After Completion" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Tax Benefits", desc: "Claim Deduction On Interest Paid Under Section 80E Of Income Tax Act" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2" strokeLinecap="round"/></svg>, title: "Quick Disbursal", desc: "Funds Disbursed Directly To Institution Within 7 Working Days Of Approval" },
    ],
  },
  {
    id: "projectLoan",
    label: "Project Loan",
    heading: "Project Loan",
    subtitle: "Finance Your Business Projects With Tailored Funding Up To ₹5 Crores",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 012-2h4a2 2 0 012 2v6m-6-6V9a2 2 0 012-2h4a2 2 0 012 2v4" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Project Financing", desc: "Structured Financing For Infrastructure, Manufacturing, And Development Projects" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Quick Disbursal", desc: "Seamless Fund Disbursement Based On Project Milestones" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Expert Support", desc: "Project Management Guidance From Seasoned Finance Professionals" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Flexible Tenure", desc: "Repayment Aligned With Project Cash Flow" },
    ],
  },
  {
    id: "commercialPurchase",
    label: "Commercial Purchase",
    heading: "Commercial Purchase Loan",
    subtitle: "Buy Commercial Properties And Spaces With Secured Financing Up To ₹3 Crores",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "High LTV Ratio", desc: "Up To 80% Financing On Commercial Property Value" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Competitive Rates", desc: "Industry-Leading Interest Rates From 11% p.a." },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Quick Approval", desc: "Fast-Track Approval Within 48 Hours For Eligible Properties" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Extended Tenure", desc: "Up To 20 Years Repayment Period For Commercial Property" },
    ],
  },
  {
    id: "leaseRentalDiscounting",
    label: "Lease Rental Discounting",
    heading: "Lease Rental Discounting",
    subtitle: "Unlock Working Capital Against Lease Rental Agreements Up To ₹2 Crores",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Instant Liquidity", desc: "Immediate Cash Against Future Lease Rental Income" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Simple Process", desc: "Minimal Documentation — Just Lease Agreement And Financials" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Flexible Terms", desc: "Customize Repayment To Match Your Business Needs" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "No Collateral", desc: "Lease Itself Acts As Security — No Additional Guarantees Needed" },
    ],
  },
  {
    id: "workingCapital",
    label: "Working Capital",
    heading: "Working Capital Loan",
    subtitle: "Boost Business Operations With Flexible Working Capital Up To ₹1.5 Crores",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Quick Access", desc: "Immediate Funds To Manage Inventory And Receivables" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 012-2h4a2 2 0 012 2v6m-6-6V9" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Overdraft Facility", desc: "Flexible Line Of Credit For Seasonal Business Variations" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Flexible Repayment", desc: "Pay Only Interest During Low-Revenue Months" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Minimal Documentation", desc: "Easy Approval Based On Business Financials" },
    ],
  },
  {
    id: "filmFunding",
    label: "Film Funding",
    heading: "Film Funding",
    subtitle: "Finance Your Creative Projects With Dedicated Film Production Loans Up To ₹50 Crores",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M7 4v16a1 1 0 001 1h8a1 1 0 001-1V4m0 0L7 4m0 0l9 0" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Creative Financing", desc: "Tailored Solutions For Film Production, Distribution, And Marketing" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Quick Disbursement", desc: "Funds Disbursed At Different Project Milestones" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Industry Experts", desc: "Dedicated Team With Film Industry Expertise" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Flexible Terms", desc: "Repayment Aligned With Film Revenue Collection" },
    ],
  },
  {
    id: "odCcLimit",
    label: "OD CC Limit",
    heading: "OD & CC Limit",
    subtitle: "Flexible Overdraft And Cash Credit Limits Against Your Property — Pay Interest Only On What You Use",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Pay-As-You-Use", desc: "Interest Charged Only On The Utilised Amount, Not On The Sanctioned Limit" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Renewable Limit", desc: "Renew Your Limit Annually With Minimal Documentation And No Fresh Processing" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Against Property", desc: "Sanctioned Against Residential, Commercial, Or Industrial Property At Attractive Rates" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Instant Top-Up", desc: "Withdraw And Deposit Funds Anytime Within Your Sanctioned Limit" },
    ],
  },
  {
    id: "loanAgainstShare",
    label: "Loan Against Share",
    heading: "Loan Against Share",
    subtitle: "Unlock Liquidity From Your Shares And Securities Without Selling Your Portfolio",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 3v18h18M8 16l4-6 4 4 4-8" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Stay Invested", desc: "Keep Your Portfolio Intact While Accessing Funds Against Pledged Securities" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Same-Day Liquidity", desc: "Funds Disbursed Quickly After Pledge Creation In Your Demat Account" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Lower Interest", desc: "Secured Against Shares And Mutual Funds — Rates Lower Than Personal Loans" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "No Selling Pressure", desc: "Avoid Capital Gains Tax And Market-Timing Pressure — Pledge Instead Of Selling" },
    ],
  },
  {
    id: "goldLoan",
    label: "Gold Loan",
    heading: "Gold Loan",
    subtitle: "Get Instant Cash Against Your Gold Jewellery At Attractive Interest Rates",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "45-Minute Approval", desc: "Walk In With Your Gold, Walk Out With Funds — Approval Within The Hour" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Safe Custody", desc: "Your Gold Is Insured And Stored In Tamper-Proof Sealed Packets" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Best Valuation", desc: "Transparent, Certified Valuation Of Your Ornaments At The Highest Market Rates" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Flexible Repayment", desc: "Pay Only Interest During The Tenure And Principal At Maturity, Or Choose EMIs" },
    ],
  },
  {
    id: "fdiLoan",
    label: "FDI",
    heading: "Foreign Direct Investment (FDI)",
    subtitle: "Structured FDI Funding Solutions For Businesses Expanding Into India",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "End-to-End Structuring", desc: "Complete Guidance On FEMA-Compliant FDI Structure And Documentation" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Regulatory Compliance", desc: "RBI Reporting, Sectoral Caps, And Approval-Route Filings Handled By Experts" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Competitive Funding", desc: "Funding Against Company Valuation Or Collateral Property, On A Case-By-Case Basis" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Growth Capital", desc: "Long-Tenure Capital For Expansion, Capex, And Working-Capital Needs" },
    ],
  },
  {
    id: "npaLoan",
    label: "NPA (Non-Performing Assets)",
    heading: "NPA Resolution Loan",
    subtitle: "Restructure And Resolve NPAs With Specialized Financial Solutions",
    features: [
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "NPA Resolution", desc: "Structured Solutions To Resolve Non-Performing Assets" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Fast Restructuring", desc: "Quick Approval And Restructuring Of Existing NPAs" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Expert Handling", desc: "Experienced Team For Seamless NPA Restructuring" },
      { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: "Flexible Payment", desc: "Customized Repayment Schedules For NPA Borrowers" },
    ],
  },
];


export const VISIBLE_COUNT = 6;

export const PRODUCT_META: Record<string, { rate: string; tagColor: string }> = {
  "personal-loan":    { rate: "From 10.5% p.a.",  tagColor: "#a78bfa" },
  "business-loan":    { rate: "From 12% p.a.",  tagColor: "#34d399" },
  "home-loan":        { rate: "From 8.4% p.a.",tagColor: "#22d3ee" },
  "loanAP-loan":      { rate: "From 9.5% p.a.", tagColor: "#f472b6" },
  "balance-loan":     { rate: "Save Up To 40%",  tagColor: "#fb923c" },
  "vehicle-loan":    { rate: "From 7.5% p.a.",  tagColor: "#fbbf24" },
  "credit-card":      { rate: "0% Interest",   tagColor: "#f59e0b" },
  "education-loan":   { rate: "From 8.5% p.a.", tagColor: "#22d3ee" },
  "project-loan":     { rate: "From 13% p.a.",tagColor: "#ec4899" },
  "commercial-purchase": { rate: "From 11% p.a.",  tagColor: "#8b5cf6" },
  "lease-rental":     { rate: "From 10% p.a.",  tagColor: "#14b8a6" },
  "working-capital":  { rate: "From 9.5% p.a.", tagColor: "#06b6d4" },
  "film-funding":       { rate: "From 14% p.a.", tagColor: "#f97316" },
  "od-cc-limit":        { rate: "From 9% p.a.", tagColor: "#0ea5e9" },
  "loan-against-share": { rate: "From 10.5% p.a.", tagColor: "#a3e635" },
  "gold-loan":          { rate: "From 9.2% p.a.", tagColor: "#f59e0b" },
  "fdi":                { rate: "Case-By-Case", tagColor: "#eab308" },
  "npa":                { rate: "From 15% p.a.", tagColor: "#ef4444" },
};
