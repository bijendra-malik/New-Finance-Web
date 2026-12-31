import type { DocumentPageContent } from "./types";
import balanceTransferBanner from "../../../assets/product-pages/BalanceTransfer.webp";

export const BALANCE_TRANSFER_PAGE: DocumentPageContent = {
  loanName: "Balance Transfer",
  bannerBg: balanceTransferBanner,
  sections: [
    {
      id: "homeloan-bt",
      title: "Home Loan Balance Transfer Documents",
      docs: [
        { name: "PAN Card" },
        { name: "Company ID Card" },
        { name: "Residence Proof" },
        { name: "Self-Owned Residence", note: "Latest Electricity Bill / Landline Bill / Credit Card Bill" },
        { name: "Rented Residence", note: "Current rent agreement + latest electricity bill of the flat + permanent residence proof" },
        { name: "Latest CTC" },
        { name: "Salary Slips", note: "Last 3 Months" },
        { name: "Salary Account & Bank Statement", note: "Up to Date — Last 6 Months" },
        { name: "Form 16", note: "Latest" },
        { name: "Loan Repayment Track Records", note: "If Any" },
        { name: "Foreclosure Letter & List of Original Documents", note: "Obtained from Existing Bank Where Loan Is Active — Originals to Be Submitted" },
        { name: "Property Documents", note: "Residential / Commercial Premises" },
        { name: "Photocopies of Property Documents", note: "Originals Collected at Time of Disbursement" },
      ],
    },
    {
      id: "common",
      title: "Common Documents (Secured & Unsecured BT)",
      docs: [
        { name: "2 Photographs", note: "Each Applicant & Co-Applicant" },
        { name: "PAN Card Copy", note: "Each Applicant & Co-Applicant" },
        { name: "Aadhaar Card Copy", note: "Applicant & Co-Applicant" },
        { name: "Passport Copy", note: "Each Applicant & Co-Applicant" },
        { name: "Self-Owned Residence Proof", note: "Latest Month — Each Applicant & Co-Applicant" },
        { name: "Utility Bill (Address Proof)", note: "Of Office, If Business Profile" },
      ],
    },
    {
      id: "income-salaried",
      title: "Income Documents — Salaried",
      docs: [
        { name: "Payslips", note: "Last 6 Months + TDS Certificate" },
        { name: "Employment Certificate", note: "From Employer" },
        { name: "Form 16", note: "Latest 2 Years, Issued by Employer" },
        { name: "Bank Statement", note: "Last 12 Months — Salary Account" },
      ],
    },
    {
      id: "income-selfemployed",
      title: "Income Documents — Self-Employed",
      docs: [
        { name: "PAN Card Copy of Company" },
        { name: "MOA & AOA / Partnership Deed", note: "Proprietorship — Registration Certificate or Business Proof" },
        { name: "3 Years ITR", note: "Computation of Income, P&L, Balance Sheet, All Annexures — Self & CA Attested" },
        { name: "Last 12 Months Bank Statement (Company)", note: "All EMI Reflections as per Balance Sheet" },
        { name: "GST Certificate Copy" },
        { name: "Sanction Letter of All Loans & OD/CC" },
        { name: "Sales & Purchase Summary", note: "Last 3 Years Till Date" },
        { name: "Dr. & Cr. List", note: "Last 3 Years Till Date" },
      ],
    },
    {
      id: "unsecured",
      title: "Additional — Unsecured Loan Transfer",
      docs: [
        { name: "Loan Repayment Track Records" },
        { name: "Foreclosure Letter of Existing Loan" },
      ],
    },
    {
      id: "secured",
      title: "Additional — Secured Loan Transfer",
      docs: [
        { name: "Property Documents", note: "Registered Deed, OC & Share Certificate" },
        { name: "Loan Repayment Track Records" },
        { name: "Foreclosure Letter & List of Original Documents", note: "From Existing Bank Where Loan Is Active — Originals to Be Submitted" },
        { name: "Photocopies of All Property Documents", note: "Originals Collected at Time of Disbursement" },
      ],
    },
  ],
};
