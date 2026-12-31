import type { DocumentPageContent } from "./types";

import projectBanner from "../../../assets/product-pages/ProjectLoan.webp";

export const PROJECT_LOAN_PAGE: DocumentPageContent = {
  loanName: "Project Loan",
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
        { name: "Other Registration Certificates", note: "If Any" },
        { name: "All Current Account Bank Statements", note: "Last 6 Months" },
        { name: "Last 2 Years ITR", note: "Computation of Income, Balance Sheet & P&L — Audited or CA Certified" },
      ],
    },
    {
      id: "director",
      title: "Director / Partner / Sole Proprietor",
      docs: [
        { name: "2 Passport-size Photographs", note: "Each Director / Partner / Proprietor" },
        { name: "PAN Card" },
        { name: "Address Proof", note: "Aadhaar Card / Telephone Bill / Electricity Bill / Lease Agreement / Passport" },
        { name: "Bank Statement", note: "Last 6 Months" },
        { name: "Last 2 Years ITR", note: "Computation of Income, Balance Sheet & P&L — Audited or CA Certified" },
      ],
    },
    {
      id: "mandatory",
      title: "Other Mandatory Documents",
      docs: [
        { name: "Title Documents of Property & Approved Plan" },
        { name: "Property Registry Documents", note: "Last 12 Years Property Chain" },
        { name: "Certificate & Proof of Business Existence along with Business Profile" },
        { name: "PPT Presentation of the Project" },
        { name: "Soft Excel Presentation of the Project" },
        { name: "All Existing Loan Exposure in Excel Format", note: "If Any" },
        { name: "All Sanction Letters of Existing Loans", note: "If Any" },
        { name: "Latest Valuation Report of the Company" },
        { name: "Current Rating of the Company" },
      ],
    },
  ],
};
