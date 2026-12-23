import type { DocumentPageContent } from "./types";

import businessBanner from "../../../assets/product-pages/BusinessLoan.webp";
import filmBanner from "../../../assets/product-pages/FilmFunding.webp";
import odccBanner from "../../../assets/product-pages/ODCCLimit.webp";
import projectBanner from "../../../assets/product-pages/ProjectLoan.webp";
import workingBanner from "../../../assets/product-pages/WorkingCapital.webp";

export const BUSINESS_AND_PROJECT_PAGES: Record<string, DocumentPageContent> = {
  "business-loan": {
    loanName: "Business Loan",
    breadcrumb: "Business Loan · Required Documents",
    bannerBg: businessBanner,
    sections: [
      {
        id: "common",
        title: "Common Documents",
        docs: [
          { name: "2 Photographs", note: "Of each applicant & co-applicant" },
          { name: "PAN Card Copy", note: "Each applicant & co-applicant" },
          { name: "Aadhaar Card", note: "Each applicant & co-applicant" },
          { name: "Utility Bill", note: "Of office and current residence — latest month, each applicant & co-applicant" },
        ],
      },
      {
        id: "income",
        title: "Income Documents",
        docs: [
          { name: "3 Years ITR & Computation of Income", note: "P&L, Balance Sheet, all annexures & schedules, Dr. & Cr. List — self & CA attested" },
          { name: "Sales & Purchase Summary", note: "Last 3 years (till date)" },
          { name: "Dr. & Cr. List", note: "Last 3 years (till date)" },
          { name: "Last 12 Months Bank Statement", note: "Company account — all EMI reflections if any loans are ongoing" },
          { name: "Sanction Letter of All Loans & OD/CC", note: "If applicable" },
        ],
      },
      {
        id: "additional",
        title: "Additional Documents",
        docs: [
          { name: "PAN Card Copy of Company" },
          { name: "MOA & AOA / Partnership Deed" },
          { name: "List of Directors / Partners & Shareholders" },
          { name: "Business Proof", note: "Shop & Establishment Certificate, VAT, Sales Tax, GST, Service Tax, IEC" },
          { name: "GST Certificate of the Company" },
        ],
      },
    ],
  },

  "working-capital": {
    loanName: "Working Capital",
    breadcrumb: "Working Capital · Required Documents",
    bannerBg: workingBanner,
    sections: [
      {
        id: "kyc",
        title: "KYC & Identity Documents",
        docs: [
          { name: "Self-attested copy of KYC Documents" },
          { name: "Entity Proof", note: "Partnership deed / Certificate of Incorporation / Shops & Establishment Certificate" },
          { name: "PAN Card Copy", note: "Entity, proprietors / partners / directors, security providers, and guarantors" },
          { name: "Address Proof", note: "Entity, proprietors / partners / directors, security providers, and guarantors" },
        ],
      },
      {
        id: "financial",
        title: "Financial Documents",
        docs: [
          { name: "Last 3 Years Audited / Provisional Financials", note: "Balance Sheet, P&L, schedules, Notes to Accounts, tax audit & statutory audit reports; VAT returns also required for provisional financials" },
          { name: "Current Year Performance & Projected Turnover", note: "On entity letterhead" },
          { name: "Last 1 Year Income Tax Returns", note: "With computation of income; if filed online, acknowledgment number required" },
          { name: "Latest Bank Statements", note: "Last 6 months (First Time Borrower) or 12 months (Takeover proposals); in case of multiple banking, statements covering min. 75% of banking turnover" },
        ],
      },
      {
        id: "business",
        title: "Business & Project Documents",
        docs: [
          { name: "Orders in Hand & Status", note: "Along with order copies / Letters of Intent / Contract Agreements" },
          { name: "Previous 3 Inland LC Transaction Details", note: "For ascertaining track record" },
          { name: "Project Report", note: "Cost of project, means of finance, expenditure incurred, and projections with justifiable details" },
          { name: "Government Approvals", note: "Power, pollution, and building plans with documentary proofs" },
          { name: "Pro Forma Invoices of Assets to be Purchased", note: "Copy of allotment letter / conveyance deed for land; architect certificate for building cost validation" },
        ],
      },
    ],
  },

  "od-cc-limit": {
    loanName: "OD/CC Limit",
    breadcrumb: "OD/CC Limit · Required Documents",
    bannerBg: odccBanner,
    sections: [
      {
        id: "kyc",
        title: "KYC & Identity Documents",
        docs: [
          { name: "Self-attested copy of KYC Documents" },
          { name: "Entity Proof", note: "Partnership deed / Certificate of Incorporation / Shops & Establishment Certificate" },
          { name: "PAN Card Copy", note: "Entity, proprietors / partners / directors, and guarantors" },
          { name: "Address Proof", note: "Entity, proprietors / partners / directors, and guarantors" },
        ],
      },
      {
        id: "financial",
        title: "Financial Documents",
        docs: [
          { name: "Last 3 Years Audited / Provisional Financials", note: "Balance Sheet, P&L, schedules, Notes to Accounts" },
          { name: "Last 1 Year Income Tax Returns", note: "With computation of income; if filed online, acknowledgment number required" },
          { name: "Latest Bank Statements", note: "Last 6 months (First Time Borrower) or 12 months (Takeover proposals)" },
          { name: "GST Returns", note: "Last 12 months, if registered" },
        ],
      },
      {
        id: "collateral",
        title: "Collateral Documents",
        docs: [
          { name: "Title Deed / Ownership Proof", note: "For the property offered as collateral" },
          { name: "Valuation Report", note: "From an approved valuer" },
          { name: "Encumbrance Certificate", note: "Covering the last 13 years" },
        ],
      },
    ],
  },

  "project-loan": {
    loanName: "Project Loan",
    breadcrumb: "Project Loan · Required Documents",
    bannerBg: projectBanner,
    sections: [
      {
        id: "company",
        title: "Company Documents (Pvt. Ltd. / Partnership Firm)",
        docs: [
          { name: "PAN Card of Company" },
          { name: "Current Address Proof" },
          { name: "MOA & AOA or Certified Copy of Partnership Deed" },
          { name: "GST Certificate of the Company" },
          { name: "Other Registration Certificates", note: "If any" },
          { name: "All Current Account Bank Statements", note: "Last 6 months" },
          { name: "Last 2 Years ITR", note: "Computation of income, Balance Sheet & P&L — Audited or CA certified" },
        ],
      },
      {
        id: "director",
        title: "Director / Partner / Sole Proprietor",
        docs: [
          { name: "2 Passport-size Photographs", note: "Each director / partner / proprietor" },
          { name: "PAN Card" },
          { name: "Address Proof", note: "Aadhaar Card / Telephone bill / Electricity bill / Lease agreement / Passport" },
          { name: "Bank Statement", note: "Last 6 months" },
          { name: "Last 2 Years ITR", note: "Computation of income, Balance Sheet & P&L — Audited or CA certified" },
        ],
      },
      {
        id: "mandatory",
        title: "Other Mandatory Documents",
        docs: [
          { name: "Title Documents of Property & Approved Plan" },
          { name: "Property Registry Documents", note: "Last 12 years property chain" },
          { name: "Certificate & Proof of Business Existence along with Business Profile" },
          { name: "PPT Presentation of the Project" },
          { name: "Soft Excel Presentation of the Project" },
          { name: "All Existing Loan Exposure in Excel Format", note: "If any" },
          { name: "All Sanction Letters of Existing Loans", note: "If any" },
          { name: "Latest Valuation Report of the Company" },
          { name: "Current Rating of the Company" },
        ],
      },
    ],
  },

  "film-funding": {
    loanName: "Film Funding",
    breadcrumb: "Film Funding · Required Documents",
    bannerBg: filmBanner,
    sections: [
      {
        id: "film",
        title: "Film-Related Documents",
        docs: [
          { name: "Soft Excel Presentation of the Upcoming Film" },
          { name: "PPT Presentation of the Upcoming Film" },
          { name: "Agreement Copies with Artists", note: "Actor / Actress — if available" },
          { name: "Agreement Copies for Music Release / Film Release / Rights", note: "If available" },
        ],
      },
      {
        id: "common",
        title: "Common Documents",
        docs: [
          { name: "2 Photographs", note: "Each applicant (director / partner / proprietor)" },
          { name: "PAN Card Copy", note: "Each applicant (director / partner / proprietor)" },
          { name: "Aadhaar Card", note: "Each applicant (director / partner / proprietor)" },
          { name: "Utility Bill", note: "Office and current residence — latest month, each applicant" },
        ],
      },
      {
        id: "income",
        title: "Income Documents",
        docs: [
          { name: "2 Years ITR & Computation of Income", note: "P&L, Balance Sheet, all annexures — self & CA attested" },
          { name: "Last 12 Months Bank Statement (Company)", note: "All EMI reflections if any loans are ongoing" },
          { name: "Sanction Letter of All Loans & OD/CC", note: "If any" },
        ],
      },
      {
        id: "additional",
        title: "Additional Documents",
        docs: [
          { name: "PAN Card Copy of Company" },
          { name: "MOA & AOA / Partnership Deed / Company Registration Certificate" },
          { name: "List of Directors / Partners & Shareholders" },
          { name: "Business Proof", note: "Shop & Establishment Certificate, VAT, Sales Tax, GST, Service Tax, IEC" },
          { name: "GST Certificate of the Company", note: "If available" },
        ],
      },
    ],
  },

};