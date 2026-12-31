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
        { name: "Loan Account Details", note: "Details of the Existing Loan Account Classified as NPA" },
        { name: "Sanction Letter / Loan Agreement", note: "Original Sanction Letter and Loan Agreement Copies" },
        { name: "Loan Account Statement", note: "Statement Showing Outstanding Dues and Overdue Amount" },
      ],
    },
    {
      id: "financial",
      title: "Income & Financial Documents",
      docs: [
        { name: "Income Proof", note: "Salary slips, Income Tax Returns, bank statements, or other income-related documents, where applicable" },
        { name: "Bank Statements", note: "Recent Bank Statements to Assess Financial Standing and Repayment Capacity" },
      ],
    },
    OTHER_SUPPORTING_SECTION,
  ],
};
