import type { DocumentPageContent } from "./types";

import commercialBanner from "../../../assets/loan-images/commercial-banner.webp";
import constructionBanner from "../../../assets/loan-images/construction-banner.webp";
import educationBanner from "../../../assets/loan-images/Education-banner.webp";
import loanAgainstPropertyBanner from "../../../assets/loan-images/AgainstProperty-banner.webp";
import personalBanner from "../../../assets/loan-images/personal-banner.webp";
import vehicleBanner from "../../../assets/loan-images/vehicle-banner.webp";

export const ASSET_AND_SPECIAL_PAGES: Record<string, DocumentPageContent> = {
  "vehicle-loan": {
    loanName: "Vehicle Loan",
    breadcrumb: "Vehicle Loan · Required Documents",
    bannerBg: vehicleBanner,
    sections: [
      {
        id: "common",
        title: "Common Documents",
        docs: [
          { name: "2 Photographs", note: "Each applicant & co-applicant" },
          { name: "Passport", note: "Each applicant & co-applicant" },
          { name: "Utility Bill", note: "Office and residence — latest month, each applicant & co-applicant" },
          { name: "PAN Card Copy", note: "Each applicant & co-applicant" },
        ],
      },
      {
        id: "salaried",
        title: "Salaried Applicants",
        docs: [
          { name: "Employment Certificate", note: "From employer" },
          { name: "Payslips", note: "Last 6 months + TDS certificate" },
          { name: "Form 16", note: "Last 2 years, issued by employer" },
          { name: "Bank Statements", note: "Salary account" },
        ],
      },
      {
        id: "income",
        title: "Income Documents (Self-Employed / Business)",
        docs: [
          { name: "3 Years ITR", note: "Computation of income, P&L, Balance Sheet, all annexures, Dr. & Cr. List — self & CA attested" },
          { name: "3 Years ITR (Individual)", note: "Computation of income, P&L, Balance Sheet" },
          { name: "Last 12 Months Bank Statements (Individual)" },
          { name: "Last 12 Months Bank Statement (Company)", note: "All EMI reflections if any loans are ongoing" },
          { name: "Sanction Letter of All Loans & OD/CC", note: "If any" },
          { name: "Sales & Purchase Summary", note: "Last 3 years till date" },
          { name: "Dr. & Cr. List", note: "Last 3 years till date" },
        ],
      },
      {
        id: "additional",
        title: "Additional Documents",
        docs: [
          { name: "MOA & AOA / Partnership Deed" },
          { name: "List of Directors / Partners & Shareholders" },
          { name: "PAN Card Copy of Company" },
          { name: "Business Proof", note: "Shop & Establishment Certificate, VAT, Sales Tax, Service Tax, IEC" },
        ],
      },
    ],
  },

  "gold-loan": {
    loanName: "Gold Loan",
    breadcrumb: "Gold Loan · Required Documents",
    bannerBg: personalBanner,
    sections: [
      {
        id: "kyc",
        title: "Identification & Address Proof",
        docs: [
          { name: "Identification Proof", note: "PAN Card, Aadhaar Card, passport, or other valid identity documents" },
          { name: "Address Proof", note: "Utility bills, rental agreement, or other valid address documents" },
        ],
      },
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
      {
        id: "other",
        title: "Other Supporting Documents",
        docs: [
          { name: "Other Supporting Documents", note: "Any additional documents required for verification and credit assessment" },
        ],
      },
    ],
  },

  "loan-against-shares": {
    loanName: "Loan Against Share",
    breadcrumb: "Loan Against Share · Required Documents",
    bannerBg: loanAgainstPropertyBanner,
    sections: [
      {
        id: "kyc",
        title: "Identification & Address Proof",
        docs: [
          { name: "Identification Proof", note: "PAN Card, Aadhaar Card, passport, or other valid identity documents" },
          { name: "Address Proof", note: "Utility bills, rental agreement, or other valid address documents" },
        ],
      },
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
      {
        id: "other",
        title: "Other Supporting Documents",
        docs: [
          { name: "Other Supporting Documents", note: "Any additional documents required for verification and credit assessment" },
        ],
      },
    ],
  },

  "npa": {
    loanName: "NPA (Non-Performing Assets)",
    breadcrumb: "NPA · Required Documents",
    bannerBg: commercialBanner,
    sections: [
      {
        id: "kyc",
        title: "Identification & Address Proof",
        docs: [
          { name: "Identification Proof", note: "PAN Card, Aadhaar Card, passport, or other valid identity documents" },
          { name: "Address Proof", note: "Utility bills, rental agreement, or other valid address documents" },
        ],
      },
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
      {
        id: "other",
        title: "Other Supporting Documents",
        docs: [
          { name: "Other Supporting Documents", note: "Any additional documents required for verification and credit assessment" },
        ],
      },
    ],
  },

  "fdi": {
    loanName: "Foreign Direct Investment (FDI)",
    breadcrumb: "FDI · Required Documents",
    bannerBg: constructionBanner,
    sections: [
      {
        id: "kyc",
        title: "Identification & Address Proof",
        docs: [
          { name: "Identification Proof", note: "PAN Card, Aadhaar Card, passport, or other valid identity documents" },
          { name: "Address Proof", note: "Utility bills, rental agreement, or other valid address documents" },
        ],
      },
      {
        id: "entity",
        title: "Entity & Investment Documents",
        docs: [
          { name: "Company / Entity Documents", note: "Certificate of incorporation, MOA/AOA, and other statutory registrations, where applicable" },
          { name: "FDI Investment Details", note: "Details of the proposed foreign direct investment, sector, and structure" },
          { name: "Shareholding Pattern", note: "Existing and proposed shareholding pattern of the Indian entity" },
        ],
      },
      {
        id: "financial",
        title: "Financial & Compliance Documents",
        docs: [
          { name: "Financial Statements", note: "Audited financial statements of the Indian entity, where applicable" },
          { name: "Bank Statements / KYC of Investees", note: "Bank details and KYC documents of the parties involved" },
          { name: "Regulatory Approvals / Declarations", note: "FEMA/RBI-related declarations, approvals, or compliance documents, where required" },
        ],
      },
      {
        id: "other",
        title: "Other Supporting Documents",
        docs: [
          { name: "Other Supporting Documents", note: "Any additional documents required for verification and assessment" },
        ],
      },
    ],
  },

  "education-loan": {
    loanName: "Education Loan",
    breadcrumb: "Education Loan · Required Documents",
    bannerBg: educationBanner,
    sections: [
      {
        id: "common",
        title: "Common Documents",
        docs: [
          { name: "Age Proof" },
          { name: "Address Proof" },
          { name: "Income Proof of Co-Applicant", note: "Father / mother / guardian" },
          { name: "Bank Statement of Co-Applicant", note: "Last 6 months" },
          { name: "Passport-size Photograph", note: "Applicant & co-applicant" },
        ],
      },
      {
        id: "salaried-coapplicant",
        title: "Co-Applicant — Salaried",
        docs: [
          { name: "Employment Certificate", note: "From current employer" },
          { name: "Payslips & TDS Certificate" },
          { name: "Form 16", note: "Latest, issued by employer" },
          { name: "Bank Statements" },
        ],
      },
      {
        id: "selfemployed-coapplicant",
        title: "Co-Applicant — Self-Employed",
        docs: [
          { name: "Audited Financial Statements", note: "Last 3 years" },
          { name: "Partnership Deed / MOA & AOA", note: "As applicable" },
          { name: "Profit & Loss Account" },
          { name: "Income Tax Assessment Order" },
        ],
      },
      {
        id: "other",
        title: "Other Documents",
        docs: [
          { name: "Latest Electricity Bill", note: "Co-applicant's owned house" },
        ],
      },
    ],
  },

};