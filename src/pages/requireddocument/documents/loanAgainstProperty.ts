import type { DocumentPageContent } from "./types";
import loanAgainstPropertyBanner from "../../../assets/product-pages/LoanAgainstProperty.webp";

export const LOAN_AGAINST_PROPERTY_PAGE: DocumentPageContent = {
  loanName: "Loan Against Property",
  bannerBg: loanAgainstPropertyBanner,
  sections: [
    {
      id: "common",
      title: "Common Documents",
      docs: [
        { name: "2 Photographs", note: "Each Applicant & Co-Applicant" },
        { name: "PAN Card Copy", note: "Each Applicant & Co-Applicant" },
        { name: "Aadhaar Card Copy", note: "Each Applicant & Co-Applicant" },
        { name: "Passport Copy", note: "Each Applicant & Co-Applicant" },
        { name: "Utility Bill (Address Proof)", note: "Office and Residence — Latest Month, Each Applicant & Co-Applicant" },
      ],
    },
    {
      id: "income",
      title: "Income Documents",
      docs: [
        { name: "Last 3 Years ITR (Company)", note: "Computation of income, P&L, Balance Sheet, all annexures & schedules, Dr. & Cr. List — self & CA attested" },
        { name: "Last 3 Years ITR (Individual)", note: "Computation of Income, P&L, Balance Sheet" },
        { name: "Last 12 Months Bank Statements (Individual)" },
        { name: "Last 12 Months Bank Statement (Company)", note: "Including All EMI Reflections as per Balance Sheet" },
        { name: "Sanction Letter of All Loans & OD/CC", note: "If Any" },
        { name: "Sales & Purchase Summary", note: "Last 3 Years Till Date" },
        { name: "Dr. & Cr. List", note: "Last 3 Years Till Date" },
      ],
    },
    {
      id: "additional",
      title: "Additional Documents",
      docs: [
        { name: "MOA & AOA / Partnership Deed", note: "For Proprietorship — Registration Certificate or Business Proof" },
        { name: "PAN Card Copy of Company" },
        { name: "Business Proof", note: "Shop & Establishment Certificate, VAT, Sales Tax, GST, Service Tax, IEC" },
        { name: "GST Certificate of the Company" },
        { name: "List of Directors / Partners & Shareholders" },
      ],
    },
    {
      id: "property",
      title: "Property Documents",
      docs: [
        { name: "Sales Deed" },
        { name: "OC & CC (Occupancy & Completion Certificate)" },
        { name: "Share Certificate" },
        { name: "Approved Building Plan" },
        { name: "Agreement Copy with Builder", note: "For New Property" },
      ],
    },
    {
      id: "bt",
      title: "For Balance Transfer & Top-Up",
      docs: [
        { name: "LOD (List of Documents)", note: "From the Bank Where Property Is Currently Mortgaged" },
        { name: "Repayment Schedule", note: "Of All Existing Running Loans" },
      ],
    },
  ],
};
