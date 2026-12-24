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
        { name: "Demat Account Details", note: "Demat account statement and details of the securities proposed to be pledged" },
        { name: "Shareholding / Investment Details", note: "Details of eligible shares and securities held by the applicant" },
        { name: "Security / Pledge Documents", note: "Documents and declarations required for pledging the eligible shares" },
      ],
    },
    {
      id: "financial",
      title: "Income & Financial Documents",
      docs: [
        { name: "Income Proof", note: "Salary slips, Income Tax Returns, bank statements, or other income-related documents, where applicable" },
        { name: "Bank Statements", note: "Recent bank statements to assess financial transactions and repayment capacity" },
        { name: "Financial Documents", note: "Relevant financial statements or other documents where required" },
        { name: "Existing Loan Details", note: "Details of existing loans or financial obligations, where applicable" },
      ],
    },
    OTHER_SUPPORTING_SECTION,
  ],
};
