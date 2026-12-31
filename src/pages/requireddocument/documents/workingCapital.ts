import type { DocumentPageContent } from "./types";

import workingBanner from "../../../assets/product-pages/WorkingCapital.webp";

export const WORKING_CAPITAL_PAGE: DocumentPageContent = {
  loanName: "Working Capital",
  bannerBg: workingBanner,
  sections: [
    {
      id: "kyc",
      title: "KYC & Identity Documents",
      docs: [
        { name: "Self-attested copy of KYC Documents" },
        { name: "Entity Proof", note: "Partnership deed / Certificate of Incorporation / Shops & Establishment Certificate" },
        { name: "PAN Card Copy", note: "Entity, Proprietors / Partners / Directors, Security Providers, and Guarantors" },
        { name: "Address Proof", note: "Entity, Proprietors / Partners / Directors, Security Providers, and Guarantors" },
      ],
    },
    {
      id: "financial",
      title: "Financial Documents",
      docs: [
        { name: "Last 3 Years Audited / Provisional Financials", note: "Balance Sheet, P&L, schedules, Notes to Accounts, tax audit & statutory audit reports; VAT returns also required for provisional financials" },
        { name: "Current Year Performance & Projected Turnover", note: "On Entity Letterhead" },
        { name: "Last 1 Year Income Tax Returns", note: "With Computation of Income; If Filed Online, Acknowledgment Number Required" },
        { name: "Latest Bank Statements", note: "Last 6 months (First Time Borrower) or 12 months (Takeover proposals); in case of multiple banking, statements covering min. 75% of banking turnover" },
      ],
    },
    {
      id: "business",
      title: "Business & Project Documents",
      docs: [
        { name: "Orders in Hand & Status", note: "Along with Order Copies / Letters of Intent / Contract Agreements" },
        { name: "Previous 3 Inland LC Transaction Details", note: "For Ascertaining Track Record" },
        { name: "Project Report", note: "Cost of project, means of finance, expenditure incurred, and projections with justifiable details" },
        { name: "Government Approvals", note: "Power, Pollution, and Building Plans with Documentary Proofs" },
        { name: "Pro Forma Invoices of Assets to be Purchased", note: "Copy of allotment letter / conveyance deed for land; architect certificate for building cost validation" },
      ],
    },
  ],
};
