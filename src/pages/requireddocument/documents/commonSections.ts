import type { DocSection } from "./types";

/** Shared KYC section used by Gold, Loan Against Share, NPA and FDI pages. */
export const IDENTITY_ADDRESS_SECTION: DocSection = {
  id: "kyc",
  title: "Identification & Address Proof",
  docs: [
    { name: "Identification Proof", note: "PAN Card, Aadhaar Card, Passport, or Other Valid Identity Documents" },
    { name: "Address Proof", note: "Utility Bills, Rental Agreement, or Other Valid Address Documents" },
  ],
};

/** Shared closing section used by Gold, Loan Against Share and NPA pages. */
export const OTHER_SUPPORTING_SECTION: DocSection = {
  id: "other",
  title: "Other Supporting Documents",
  docs: [
    { name: "Other Supporting Documents", note: "Any Additional Documents Required for Verification and Credit Assessment" },
  ],
};
