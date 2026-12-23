import type { DocumentPageContent } from "./types";

import balanceTransferBanner from "../../../assets/product-pages/BalanceTransfer.webp";
import commercialBanner from "../../../assets/product-pages/CommercialPurchase.webp";
import homeBanner from "../../../assets/product-pages/HomeLoan.webp";
import leaseRentalBanner from "../../../assets/product-pages/LeaseRentalDiscounting.webp";
import loanAgainstPropertyBanner from "../../../assets/product-pages/LoanAgainstProperty.webp";

export const HOME_AND_PROPERTY_PAGES: Record<string, DocumentPageContent> = {
  "home-loan": {
    loanName: "Home Loan",
    breadcrumb: "Home Loan · Required Documents",
    bannerBg: homeBanner,
    sections: [
      {
        id: "common",
        title: "Common Documents",
        docs: [
          { name: "Passport-size Photograph", note: "Applicant & co-applicant" },
          { name: "PAN Card Copy", note: "Applicant & co-applicant" },
          { name: "Aadhaar Card Copy", note: "Applicant & co-applicant" },
          { name: "Current Address Proof", note: "Applicant & co-applicant" },
          { name: "Income Proof", note: "Applicant & co-applicant" },
          { name: "Bank Statement", note: "Last 12 months — applicant; last 6 months — co-applicant" },
        ],
      },
      {
        id: "salaried",
        title: "Salaried Applicants",
        docs: [
          { name: "Payslips", note: "Last 6 months + TDS certificate" },
          { name: "Employment Certificate", note: "From current employer" },
          { name: "Form 16", note: "Latest 2 years, issued by employer" },
        ],
      },
      {
        id: "selfemployed",
        title: "Self-Employed Applicants",
        docs: [
          { name: "Business Proof", note: "Partnership deed / MOA & AOA / Shop & Establishment / GST / VAT / IEC" },
          { name: "Audited Financial Statements", note: "Last 3 years" },
          { name: "Profit & Loss Account", note: "Last 3 years" },
          { name: "Income Tax Assessment Order" },
          { name: "Company Current Address Proof" },
          { name: "GST Certificate of the Company" },
        ],
      },
      {
        id: "other",
        title: "Other Documents",
        docs: [
          { name: "Existing Loan Sanction Letters", note: "If any" },
          { name: "Repayment Schedule of Existing EMIs", note: "If any" },
          { name: "Property Documents", note: "Agreement copy / booking slip / E-bill, OC & share certificate of the property to be purchased" },
        ],
      },
    ],
  },

  "loan-against-property": {
    loanName: "Loan Against Property",
    breadcrumb: "Loan Against Property · Required Documents",
    bannerBg: loanAgainstPropertyBanner,
    sections: [
      {
        id: "common",
        title: "Common Documents",
        docs: [
          { name: "2 Photographs", note: "Each applicant & co-applicant" },
          { name: "PAN Card Copy", note: "Each applicant & co-applicant" },
          { name: "Aadhaar Card Copy", note: "Each applicant & co-applicant" },
          { name: "Passport Copy", note: "Each applicant & co-applicant" },
          { name: "Utility Bill (Address Proof)", note: "Office and residence — latest month, each applicant & co-applicant" },
        ],
      },
      {
        id: "income",
        title: "Income Documents",
        docs: [
          { name: "Last 3 Years ITR (Company)", note: "Computation of income, P&L, Balance Sheet, all annexures & schedules, Dr. & Cr. List — self & CA attested" },
          { name: "Last 3 Years ITR (Individual)", note: "Computation of income, P&L, Balance Sheet" },
          { name: "Last 12 Months Bank Statements (Individual)" },
          { name: "Last 12 Months Bank Statement (Company)", note: "Including all EMI reflections as per Balance Sheet" },
          { name: "Sanction Letter of All Loans & OD/CC", note: "If any" },
          { name: "Sales & Purchase Summary", note: "Last 3 years till date" },
          { name: "Dr. & Cr. List", note: "Last 3 years till date" },
        ],
      },
      {
        id: "additional",
        title: "Additional Documents",
        docs: [
          { name: "MOA & AOA / Partnership Deed", note: "For proprietorship — registration certificate or business proof" },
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
          { name: "Agreement Copy with Builder", note: "For new property" },
        ],
      },
      {
        id: "bt",
        title: "For Balance Transfer & Top-Up",
        docs: [
          { name: "LOD (List of Documents)", note: "From the bank where property is currently mortgaged" },
          { name: "Repayment Schedule", note: "Of all existing running loans" },
        ],
      },
    ],
  },

  "balance-transfer": {
    loanName: "Balance Transfer",
    breadcrumb: "Balance Transfer · Required Documents",
    bannerBg: balanceTransferBanner,
    sections: [
      {
        id: "homeloan-bt",
        title: "Home Loan Balance Transfer Documents",
        docs: [
          { name: "PAN Card" },
          { name: "Company ID Card" },
          { name: "Residence Proof" },
          { name: "Self-Owned Residence", note: "Latest electricity bill / landline bill / credit card bill" },
          { name: "Rented Residence", note: "Current rent agreement + latest electricity bill of the flat + permanent residence proof" },
          { name: "Latest CTC" },
          { name: "Salary Slips", note: "Last 3 months" },
          { name: "Salary Account & Bank Statement", note: "Up to date — last 6 months" },
          { name: "Form 16", note: "Latest" },
          { name: "Loan Repayment Track Records", note: "If any" },
          { name: "Foreclosure Letter & List of Original Documents", note: "Obtained from existing bank where loan is active — originals to be submitted" },
          { name: "Property Documents", note: "Residential / commercial premises" },
          { name: "Photocopies of Property Documents", note: "Originals collected at time of disbursement" },
        ],
      },
      {
        id: "common",
        title: "Common Documents (Secured & Unsecured BT)",
        docs: [
          { name: "2 Photographs", note: "Each applicant & co-applicant" },
          { name: "PAN Card Copy", note: "Each applicant & co-applicant" },
          { name: "Aadhaar Card Copy", note: "Applicant & co-applicant" },
          { name: "Passport Copy", note: "Each applicant & co-applicant" },
          { name: "Self-Owned Residence Proof", note: "Latest month — each applicant & co-applicant" },
          { name: "Utility Bill (Address Proof)", note: "Of office, if business profile" },
        ],
      },
      {
        id: "income-salaried",
        title: "Income Documents — Salaried",
        docs: [
          { name: "Payslips", note: "Last 6 months + TDS certificate" },
          { name: "Employment Certificate", note: "From employer" },
          { name: "Form 16", note: "Latest 2 years, issued by employer" },
          { name: "Bank Statement", note: "Last 12 months — salary account" },
        ],
      },
      {
        id: "income-selfemployed",
        title: "Income Documents — Self-Employed",
        docs: [
          { name: "PAN Card Copy of Company" },
          { name: "MOA & AOA / Partnership Deed", note: "Proprietorship — registration certificate or business proof" },
          { name: "3 Years ITR", note: "Computation of income, P&L, Balance Sheet, all annexures — self & CA attested" },
          { name: "Last 12 Months Bank Statement (Company)", note: "All EMI reflections as per Balance Sheet" },
          { name: "GST Certificate Copy" },
          { name: "Sanction Letter of All Loans & OD/CC" },
          { name: "Sales & Purchase Summary", note: "Last 3 years till date" },
          { name: "Dr. & Cr. List", note: "Last 3 years till date" },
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
          { name: "Property Documents", note: "Registered deed, OC & share certificate" },
          { name: "Loan Repayment Track Records" },
          { name: "Foreclosure Letter & List of Original Documents", note: "From existing bank where loan is active — originals to be submitted" },
          { name: "Photocopies of All Property Documents", note: "Originals collected at time of disbursement" },
        ],
      },
    ],
  },

  "lease-rental": {
    loanName: "Lease Rental Discounting",
    breadcrumb: "Lease Rental Discounting · Required Documents",
    bannerBg: leaseRentalBanner,
    sections: [
      {
        id: "address",
        title: "Address Proof",
        docs: [
          { name: "Latest Electricity / Telephone Bill" },
          { name: "Receipt of Maintenance Charges" },
          { name: "Valid Passport" },
          { name: "Voter's Identity Card" },
          { name: "Purchase / Lease Deed / Leave & Licence Agreement", note: "Residence or office premises" },
        ],
      },
      {
        id: "identity",
        title: "Identity Proof",
        docs: [
          { name: "Valid Passport" },
          { name: "PAN Card" },
          { name: "Aadhaar Card" },
          { name: "Voter's Card" },
          { name: "Any Government-issued Photo ID" },
        ],
      },
      {
        id: "business",
        title: "Business Proof",
        docs: [
          { name: "VAT / CST Registration No." },
          { name: "MIDC Agreement" },
          { name: "SSI Permanent Registration Certificate" },
          { name: "Warehouse Receipts" },
          { name: "Shop & Establishment Act Certificate" },
          { name: "Copy of Lease Agreement", note: "Along with latest rent paid receipt" },
          { name: "Business Profile on Company Letterhead" },
          { name: "Partnership Deed", note: "For partnership firms" },
          { name: "Certificate of Incorporation" },
          { name: "Date of Commencement of Business & Memorandum of Title Deeds" },
          { name: "Form 32", note: "For addition or deletion of directors in companies" },
          { name: "Last 3 Years Trading, P&L A/c & Balance Sheets", note: "Duly signed by CA, wherever applicable" },
          { name: "Last 1 Year Bank Statement of the Firm" },
          { name: "Existing Loan Sanction Letter & Repayment Schedule", note: "If applicable" },
          { name: "Firm / Company PAN Card" },
          { name: "Individual ITR of Partners / Directors", note: "Last 3 years" },
          { name: "Last 1 Year Bank Statement", note: "Of individuals, partners, directors" },
          { name: "SEBI Formalities", note: "For listed companies" },
          { name: "Shareholding Pattern of Directors", note: "Certified by a Chartered Accountant" },
          { name: "List of Existing Directors", note: "From Registrar of Companies" },
          { name: "Written Confirmation of No Legal Suit Against Directors", note: "If any proceedings pending, full details to be provided" },
        ],
      },
    ],
  },

  "commercial-purchase": {
    loanName: "Commercial Purchase",
    breadcrumb: "Commercial Purchase · Required Documents",
    bannerBg: commercialBanner,
    sections: [
      {
        id: "individual",
        title: "Individual Applicant",
        docs: [
          { name: "Application Form" },
          { name: "Passport Copy / PAN Card / Ration Card" },
          { name: "Passport-sized Photographs", note: "All applicants & co-applicants" },
          { name: "Latest Form 16 & 3 Months Salary Statement" },
          { name: "Latest 6 Months Bank Statement" },
          { name: "Repayment Track Record", note: "If any" },
        ],
      },
      {
        id: "business",
        title: "Sole Proprietor / Partnership / Pvt. Ltd. Company",
        docs: [
          { name: "Application Form" },
          { name: "Passport Copy / PAN Card / Ration Card" },
          { name: "Office Address Proof" },
          { name: "Passport-sized Photographs", note: "All applicants & co-applicants" },
          { name: "Certified Copies of MOA / AOA / Partnership Deed" },
          { name: "Repayment Track Record" },
          { name: "2 Years Audited Financials" },
          { name: "2 Years ITR of Directors / Partners" },
          { name: "6 Months Bank Statement", note: "Main operating account" },
          { name: "Professional Qualification Certificate", note: "For Doctors / CA / Lawyers / Architects" },
        ],
      },
    ],
  },

};