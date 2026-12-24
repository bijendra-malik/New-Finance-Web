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
        { name: "Gold Ornaments Details", note: "Details of the gold ornaments/jewellery proposed to be pledged" },
        { name: "Gold Purchase Invoice / Valuation", note: "Purchase invoices or valuation report, where available" },
        { name: "Pledge Declaration", note: "Declaration for pledging the gold as security for the loan" },
      ],
    },
    {
      id: "financial",
      title: "Income & Financial Documents",
      docs: [
        { name: "Income Proof", note: "Salary slips, Income Tax Returns, bank statements, or other income-related documents, where applicable" },
        { name: "Bank Statements", note: "Recent bank statements to assess financial transactions and repayment capacity" },
      ],
    },
    OTHER_SUPPORTING_SECTION,
  ],
};
