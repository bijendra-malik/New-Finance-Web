import type { DocumentPageContent } from "./types";

import creditCardBanner from "../../../assets/loan-images/CreditCards-banner.webp";
import personalBanner from "../../../assets/loan-images/personal-banner.webp";

export const PERSONAL_AND_CARD_PAGES: Record<string, DocumentPageContent> = {
  "personal-loan": {
    loanName: "Personal Loan",
    breadcrumb: "Personal Loan · Required Documents",
    bannerBg: personalBanner,
    sections: [
      {
        id: "identity",
        title: "Identity & KYC",
        docs: [
          { name: "Passport Size Photograph", note: "Recent, plain white background" },
          { name: "PAN Card", note: "Clear scan or high-quality photo" },
          { name: "Aadhaar Card", note: "Front & back copy" },
        ],
      },
      {
        id: "address",
        title: "Address Proof",
        docs: [
          { name: "Current Residence Proof", note: "Utility bill, rent agreement, or bank statement" },
          { name: "Permanent Address Proof", note: "Voter ID, passport, or Aadhaar" },
        ],
      },
      {
        id: "income",
        title: "Income & Financial",
        docs: [
          { name: "Latest 3 Months Salary Slip", note: "For salaried applicants" },
          { name: "Bank Statement (3–6 Months)", note: "Salaried account / salary-credited account" },
        ],
      },
      {
        id: "selfemployed",
        title: "Self-Employed (Additional)",
        docs: [
          { name: "Balance Sheet & P&L Account", note: "Last 2 financial years" },
          { name: "Partnership Deed / MOA / AOA", note: "For firms or companies" },
          { name: "Other Mandatory Business Documents", note: "GST returns, trade licence, etc." },
        ],
      },
    ],
  },

  "credit-card": {
    loanName: "Credit Card",
    breadcrumb: "Credit Card · Required Documents",
    bannerBg: creditCardBanner,
    sections: [
      {
        id: "identity",
        title: "Identity & Signature Proof",
        docs: [
          { name: "PAN Card" },
          { name: "Driving Licence" },
          { name: "Voter ID Card" },
          { name: "Aadhaar Card" },
          { name: "Employee Identity Card", note: "For government employees" },
        ],
      },
      {
        id: "address",
        title: "Address Proof",
        docs: [
          { name: "Bank Statement" },
          { name: "Rent Agreement" },
          { name: "Voter ID Card" },
          { name: "Ration Card" },
          { name: "Passport" },
          { name: "Driving Licence" },
          { name: "Utility Bill", note: "Telephone / electricity / water / credit card bill" },
          { name: "Property Tax Receipt" },
        ],
      },
      {
        id: "age",
        title: "Age Proof",
        docs: [
          { name: "Voter ID Card" },
          { name: "Secondary School Certificate (Class 10)" },
          { name: "Birth Certificate" },
          { name: "Passport" },
          { name: "Aadhaar Card" },
          { name: "Pension Payment Order" },
          { name: "LIC Policy Receipt" },
        ],
      },
      {
        id: "income-salaried",
        title: "Income Proof — Salaried",
        docs: [
          { name: "Latest 3 Months Salary Slips" },
          { name: "Salary Account Bank Statement", note: "Last 6 months" },
        ],
      },
      {
        id: "income-selfemployed",
        title: "Income Proof — Self-Employed",
        docs: [
          { name: "Latest IT Returns with Computation of Income" },
          { name: "Certified Financial Documents" },
          { name: "Business Continuity Proof" },
        ],
      },
    ],
  },

};