import type { DocumentPageContent } from "./types";
import vehicleBanner from "../../../assets/product-pages/VehicleLoan.webp";

export const VEHICLE_LOAN_PAGE: DocumentPageContent = {
  loanName: "Vehicle Loan",
  bannerBg: vehicleBanner,
  sections: [
    {
      id: "common",
      title: "Common Documents",
      docs: [
        { name: "2 Photographs", note: "Each Applicant & Co-Applicant" },
        { name: "Passport", note: "Each Applicant & Co-Applicant" },
        { name: "Utility Bill", note: "Office and Residence — Latest Month, Each Applicant & Co-Applicant" },
        { name: "PAN Card Copy", note: "Each Applicant & Co-Applicant" },
      ],
    },
    {
      id: "salaried",
      title: "Salaried Applicants",
      docs: [
        { name: "Employment Certificate", note: "From Employer" },
        { name: "Payslips", note: "Last 6 Months + TDS Certificate" },
        { name: "Form 16", note: "Last 2 Years, Issued by Employer" },
        { name: "Bank Statements", note: "Salary Account" },
      ],
    },
    {
      id: "income",
      title: "Income Documents (Self-Employed / Business)",
      docs: [
        { name: "3 Years ITR", note: "Computation of income, P&L, Balance Sheet, all annexures, Dr. & Cr. List — self & CA attested" },
        { name: "3 Years ITR (Individual)", note: "Computation of Income, P&L, Balance Sheet" },
        { name: "Last 12 Months Bank Statements (Individual)" },
        { name: "Last 12 Months Bank Statement (Company)", note: "All EMI Reflections If Any Loans Are Ongoing" },
        { name: "Sanction Letter of All Loans & OD/CC", note: "If Any" },
        { name: "Sales & Purchase Summary", note: "Last 3 Years Till Date" },
        { name: "Dr. & Cr. List", note: "Last 3 Years Till Date" },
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
};
