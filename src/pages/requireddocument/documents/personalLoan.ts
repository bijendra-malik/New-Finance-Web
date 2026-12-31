import type { DocumentPageContent } from "./types";

import personalBanner from "../../../assets/product-pages/PersonalLoan.webp";

export const PERSONAL_LOAN_PAGE: DocumentPageContent = {
  loanName: "Personal Loan",
  bannerBg: personalBanner,
  sections: [
    {
      id: "identity",
      title: "Identity & KYC",
      docs: [
        { name: "Passport Size Photograph", note: "Recent, Plain White Background" },
        { name: "PAN Card", note: "Clear Scan or High-Quality Photo" },
        { name: "Aadhaar Card", note: "Front & Back Copy" },
      ],
    },
    {
      id: "address",
      title: "Address Proof",
      docs: [
        { name: "Current Residence Proof", note: "Utility Bill, Rent Agreement, or Bank Statement" },
        { name: "Permanent Address Proof", note: "Voter ID, Passport, or Aadhaar" },
      ],
    },
    {
      id: "income",
      title: "Income & Financial",
      docs: [
        { name: "Latest 3 Months Salary Slip", note: "For Salaried Applicants" },
        { name: "Bank Statement (3–6 Months)", note: "Salaried Account / Salary-Credited Account" },
      ],
    },
    {
      id: "selfemployed",
      title: "Self-Employed (Additional)",
      docs: [
        { name: "Balance Sheet & P&L Account", note: "Last 2 Financial Years" },
        { name: "Partnership Deed / MOA / AOA", note: "For Firms or Companies" },
        { name: "Other Mandatory Business Documents", note: "GST Returns, Trade Licence, Etc." },
      ],
    },
  ],
};
