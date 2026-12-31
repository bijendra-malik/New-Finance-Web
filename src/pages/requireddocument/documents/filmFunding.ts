import type { DocumentPageContent } from "./types";

import filmBanner from "../../../assets/product-pages/FilmFunding.webp";

export const FILM_FUNDING_PAGE: DocumentPageContent = {
  loanName: "Film Funding",
  bannerBg: filmBanner,
  sections: [
    {
      id: "film",
      title: "Film-Related Documents",
      docs: [
        { name: "Soft Excel Presentation of the Upcoming Film" },
        { name: "PPT Presentation of the Upcoming Film" },
        { name: "Agreement Copies with Artists", note: "Actor / Actress — If Available" },
        { name: "Agreement Copies for Music Release / Film Release / Rights", note: "If Available" },
      ],
    },
    {
      id: "common",
      title: "Common Documents",
      docs: [
        { name: "2 Photographs", note: "Each Applicant (Director / Partner / Proprietor)" },
        { name: "PAN Card Copy", note: "Each Applicant (Director / Partner / Proprietor)" },
        { name: "Aadhaar Card", note: "Each Applicant (Director / Partner / Proprietor)" },
        { name: "Utility Bill", note: "Office and Current Residence — Latest Month, Each Applicant" },
      ],
    },
    {
      id: "income",
      title: "Income Documents",
      docs: [
        { name: "2 Years ITR & Computation of Income", note: "P&L, Balance Sheet, All Annexures — Self & CA Attested" },
        { name: "Last 12 Months Bank Statement (Company)", note: "All EMI Reflections If Any Loans Are Ongoing" },
        { name: "Sanction Letter of All Loans & OD/CC", note: "If Any" },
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
        { name: "GST Certificate of the Company", note: "If Available" },
      ],
    },
  ],
};
