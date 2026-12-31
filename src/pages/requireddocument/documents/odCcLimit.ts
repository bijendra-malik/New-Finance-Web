import type { DocumentPageContent } from "./types";

import odccBanner from "../../../assets/product-pages/ODCCLimit.webp";

export const OD_CC_LIMIT_PAGE: DocumentPageContent = {
  loanName: "OD/CC Limit",
  bannerBg: odccBanner,
  sections: [
    {
      id: "kyc",
      title: "KYC & Identity Documents",
      docs: [
        { name: "Self-attested copy of KYC Documents" },
        { name: "Entity Proof", note: "Partnership deed / Certificate of Incorporation / Shops & Establishment Certificate" },
        { name: "PAN Card Copy", note: "Entity, Proprietors / Partners / Directors, and Guarantors" },
        { name: "Address Proof", note: "Entity, Proprietors / Partners / Directors, and Guarantors" },
      ],
    },
    {
      id: "financial",
      title: "Financial Documents",
      docs: [
        { name: "Last 3 Years Audited / Provisional Financials", note: "Balance Sheet, P&L, Schedules, Notes to Accounts" },
        { name: "Last 1 Year Income Tax Returns", note: "With Computation of Income; If Filed Online, Acknowledgment Number Required" },
        { name: "Latest Bank Statements", note: "Last 6 Months (First Time Borrower) or 12 Months (Takeover Proposals)" },
        { name: "GST Returns", note: "Last 12 Months, If Registered" },
      ],
    },
    {
      id: "collateral",
      title: "Collateral Documents",
      docs: [
        { name: "Title Deed / Ownership Proof", note: "For the Property Offered as Collateral" },
        { name: "Valuation Report", note: "From an Approved Valuer" },
        { name: "Encumbrance Certificate", note: "Covering the Last 13 Years" },
      ],
    },
  ],
};
