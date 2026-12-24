import type { DocumentPageContent } from "./types";
import { IDENTITY_ADDRESS_SECTION } from "./commonSections";
import fdiBanner from "../../../assets/product-pages/FDI.webp";

export const FDI_PAGE: DocumentPageContent = {
  loanName: "Foreign Direct Investment (FDI)",
  breadcrumb: "FDI · Required Documents",
  bannerBg: fdiBanner,
  sections: [
    IDENTITY_ADDRESS_SECTION,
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
};
