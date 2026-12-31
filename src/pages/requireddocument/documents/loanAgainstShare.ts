import type { DocumentPageContent } from "./types";
import { IDENTITY_ADDRESS_SECTION, OTHER_SUPPORTING_SECTION } from "./commonSections";
import loanAgainstShareBanner from "../../../assets/product-pages/LoanAgainstShare.webp";

export const LOAN_AGAINST_SHARE_PAGE: DocumentPageContent = {
  loanName: "Loan Against Share",
  bannerBg: loanAgainstShareBanner,
  sections: [
    IDENTITY_ADDRESS_SECTION,
    {
      id: "securities",
      title: "Securities & DEMAT Documents",
      docs: [
        { name: "Demat Account Details", note: "Demat Account Statement and Details of the Securities Proposed to Be Pledged" },
        { name: "Shareholding / Investment Details", note: "Details of Eligible Shares and Securities Held by the Applicant" },
        { name: "Security / Pledge Documents", note: "Documents and Declarations Required for Pledging the Eligible Shares" },
      ],
    },
    {
      id: "financial",
      title: "Income & Financial Documents",
      docs: [
        { name: "Income Proof", note: "Salary slips, Income Tax Returns, bank statements, or other income-related documents, where applicable" },
        { name: "Bank Statements", note: "Recent Bank Statements to Assess Financial Transactions and Repayment Capacity" },
        { name: "Financial Documents", note: "Relevant Financial Statements or Other Documents Where Required" },
        { name: "Existing Loan Details", note: "Details of Existing Loans or Financial Obligations, Where Applicable" },
      ],
    },
    OTHER_SUPPORTING_SECTION,
  ],
};
