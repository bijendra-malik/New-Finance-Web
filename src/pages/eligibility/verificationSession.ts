import type { EligibilityContact } from "../../api/eligibilityVerification";

const STORAGE_KEY = "indexia.eligibility.verification";

/** The contact a visitor verified in this browser session, if any. */
export const readEligibilityContact = (): EligibilityContact | null => {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { mobile?: unknown; email?: unknown };
    if (typeof parsed.mobile !== "string" || typeof parsed.email !== "string") return null;
    if (!parsed.mobile || !parsed.email) return null;
    return { mobile: parsed.mobile, email: parsed.email };
  } catch {
    return null;
  }
};

export const saveEligibilityContact = (contact: EligibilityContact): void => {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(contact));
  } catch {
    // Private browsing can block storage; the gate still holds the contact in memory.
  }
};
