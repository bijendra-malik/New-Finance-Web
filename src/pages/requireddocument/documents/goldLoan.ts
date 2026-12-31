import type { DocumentPageContent } from "./types";
import { IDENTITY_ADDRESS_SECTION, OTHER_SUPPORTING_SECTION } from "./commonSections";
import goldBanner from "../../../assets/product-pages/GoldLoan.webp";

export const GOLD_LOAN_PAGE: DocumentPageContent = {
  loanName: "Gold Loan",
  bannerBg: goldBanner,
  sections: [
    IDENTITY_ADDRESS_SECTION,
    {
      id: "gold",
      title: "Gold & Pledge Documents",
      docs: [
        { name: "Gold Ornaments Details", note: "Details of the Gold ornaments/jewellery Proposed to Be Pledged" },
        { name: "Gold Purchase Invoice / Valuation", note: "Purchase Invoices or Valuation Report, Where Available" },
        { name: "Pledge Declaration", note: "Declaration for Pledging the Gold as Security for the Loan" },
      ],
    },
    {
      id: "financial",
      title: "Income & Financial Documents",
      docs: [
        { name: "Income Proof", note: "Salary slips, Income Tax Returns, bank statements, or other income-related documents, where applicable" },
        { name: "Bank Statements", note: "Recent Bank Statements to Assess Financial Transactions and Repayment Capacity" },
      ],
    },
    OTHER_SUPPORTING_SECTION,
  ],
};
