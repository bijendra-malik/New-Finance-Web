import type { DocSection } from "./types";

/** Shared KYC section used by Gold, Loan Against Share, NPA and FDI pages. */
export const IDENTITY_ADDRESS_SECTION: DocSection = {
  id: "kyc",
  title: "Identification & Address Proof",
  docs: [
    { name: "Identification Proof", note: "PAN Card, Aadhaar Card, passport, or other valid identity documents" },
    { name: "Address Proof", note: "Utility bills, rental agreement, or other valid address documents" },
  ],
};

/** Shared closing section used by Gold, Loan Against Share and NPA pages. */
export const OTHER_SUPPORTING_SECTION: DocSection = {
  id: "other",
  title: "Other Supporting Documents",
  docs: [
    { name: "Other Supporting Documents", note: "Any additional documents required for verification and credit assessment" },
  ],
};
