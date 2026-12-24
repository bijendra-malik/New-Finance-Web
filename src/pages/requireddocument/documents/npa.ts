import type { DocumentPageContent } from "./types";
import { IDENTITY_ADDRESS_SECTION, OTHER_SUPPORTING_SECTION } from "./commonSections";
import npaBanner from "../../../assets/product-pages/NPA.webp";

export const NPA_PAGE: DocumentPageContent = {
  loanName: "NPA (Non-Performing Assets)",
  breadcrumb: "NPA · Required Documents",
  bannerBg: npaBanner,
  sections: [
    IDENTITY_ADDRESS_SECTION,
    {
      id: "account",
      title: "Loan Account Documents",
      docs: [
        { name: "Loan Account Details", note: "Details of the existing loan account classified as NPA" },
        { name: "Sanction Letter / Loan Agreement", note: "Original sanction letter and loan agreement copies" },
        { name: "Loan Account Statement", note: "Statement showing outstanding dues and overdue amount" },
      ],
    },
    {
      id: "financial",
      title: "Income & Financial Documents",
      docs: [
        { name: "Income Proof", note: "Salary slips, Income Tax Returns, bank statements, or other income-related documents, where applicable" },
        { name: "Bank Statements", note: "Recent bank statements to assess financial standing and repayment capacity" },
      ],
    },
    OTHER_SUPPORTING_SECTION,
  ],
};
