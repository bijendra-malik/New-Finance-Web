import type { EligibilityContact } from "../../api/eligibilityVerification";

const STORAGE_KEY = "indexia.eligibility.verification";

/** The contact a visitor verified in this browser session, if any. */
export const readEligibilityContact = (): EligibilityContact | null => {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      mobile?: unknown;
      email?: unknown;
      fullName?: unknown;
      dob?: unknown;
      token?: unknown;
    };
    if (typeof parsed.mobile !== "string" || typeof parsed.email !== "string") return null;
    if (!parsed.mobile || !parsed.email) return null;
    return {
      mobile: parsed.mobile,
      email: parsed.email,
      fullName: typeof parsed.fullName === "string" ? parsed.fullName : undefined,
      dob: typeof parsed.dob === "string" ? parsed.dob : undefined,
    };
  } catch {
    return null;
  }
};

export const saveEligibilityContact = (contact: EligibilityContact, token?: string): void => {
  try {
    const value: Record<string, unknown> = {
      mobile: contact.mobile,
      email: contact.email,
      fullName: contact.fullName ?? null,
      dob: contact.dob ?? null,
    };
    if (token) value.token = token;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Private browsing can block storage; the gate still holds the contact in memory.
  }
};

const TOKEN_STORAGE_KEY = "indexia.eligibility.verification-token";

export const readEligibilityToken = (): string | undefined => {
  try {
    const raw = window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
    if (!raw || typeof raw !== "string") return undefined;
    const parsed = JSON.parse(raw) as { token?: unknown };
    return typeof parsed.token === "string" ? parsed.token : undefined;
  } catch {
    return undefined;
  }
};

export const saveEligibilityToken = (token: string): void => {
  try {
    window.sessionStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify({ token }));
  } catch {
    /* no-op */
  }
};

export const clearEligibilityVerification = (): void => {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    /* no-op */
  }
};
