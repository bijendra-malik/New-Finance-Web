import type { DocumentPageContent } from "./types";
import educationBanner from "../../../assets/product-pages/EducationLoan.webp";

export const EDUCATION_LOAN_PAGE: DocumentPageContent = {
  loanName: "Education Loan",
  bannerBg: educationBanner,
  sections: [
    {
      id: "common",
      title: "Common Documents",
      docs: [
        { name: "Age Proof" },
        { name: "Address Proof" },
        { name: "Income Proof of Co-Applicant", note: "Father / Mother / Guardian" },
        { name: "Bank Statement of Co-Applicant", note: "Last 6 Months" },
        { name: "Passport-size Photograph", note: "Applicant & Co-Applicant" },
      ],
    },
    {
      id: "salaried-coapplicant",
      title: "Co-Applicant — Salaried",
      docs: [
        { name: "Employment Certificate", note: "From Current Employer" },
        { name: "Payslips & TDS Certificate" },
        { name: "Form 16", note: "Latest, Issued by Employer" },
        { name: "Bank Statements" },
      ],
    },
    {
      id: "selfemployed-coapplicant",
      title: "Co-Applicant — Self-Employed",
      docs: [
        { name: "Audited Financial Statements", note: "Last 3 Years" },
        { name: "Partnership Deed / MOA & AOA", note: "As Applicable" },
        { name: "Profit & Loss Account" },
        { name: "Income Tax Assessment Order" },
      ],
    },
    {
      id: "other",
      title: "Other Documents",
      docs: [
        { name: "Latest Electricity Bill", note: "Co-applicant's Owned House" },
      ],
    },
  ],
};
