import type { DocumentPageContent } from "./types";
import homeBanner from "../../../assets/product-pages/HomeLoan.webp";

export const HOME_LOAN_PAGE: DocumentPageContent = {
  loanName: "Home Loan",
  bannerBg: homeBanner,
  sections: [
    {
      id: "common",
      title: "Common Documents",
      docs: [
        { name: "Passport-size Photograph", note: "Applicant & Co-Applicant" },
        { name: "PAN Card Copy", note: "Applicant & Co-Applicant" },
        { name: "Aadhaar Card Copy", note: "Applicant & Co-Applicant" },
        { name: "Current Address Proof", note: "Applicant & Co-Applicant" },
        { name: "Income Proof", note: "Applicant & Co-Applicant" },
        { name: "Bank Statement", note: "Last 12 Months — Applicant; Last 6 Months — Co-Applicant" },
      ],
    },
    {
      id: "salaried",
      title: "Salaried Applicants",
      docs: [
        { name: "Payslips", note: "Last 6 Months + TDS Certificate" },
        { name: "Employment Certificate", note: "From Current Employer" },
        { name: "Form 16", note: "Latest 2 Years, Issued by Employer" },
      ],
    },
    {
      id: "selfemployed",
      title: "Self-Employed Applicants",
      docs: [
        { name: "Business Proof", note: "Partnership Deed / MOA & AOA / Shop & Establishment / GST / VAT / IEC" },
        { name: "Audited Financial Statements", note: "Last 3 Years" },
        { name: "Profit & Loss Account", note: "Last 3 Years" },
        { name: "Income Tax Assessment Order" },
        { name: "Company Current Address Proof" },
        { name: "GST Certificate of the Company" },
      ],
    },
    {
      id: "other",
      title: "Other Documents",
      docs: [
        { name: "Existing Loan Sanction Letters", note: "If Any" },
        { name: "Repayment Schedule of Existing EMIs", note: "If Any" },
        { name: "Property Documents", note: "Agreement copy / booking slip / E-bill, OC & share certificate of the property to be purchased" },
      ],
    },
  ],
};
