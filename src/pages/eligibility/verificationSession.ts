import type { EligibilityContact } from "../../api/eligibilityVerification";

const STORAGE_KEY = "indexia.eligibility.verification";
const TOKEN_STORAGE_KEY = "indexia.eligibility.verification-token";

function scopedKey(base: string, suffix: string): string {
  return `${base}-${suffix}`;
}

/** The contact a visitor verified in this browser session, if any. */
export const readEligibilityContact = (sessionKey?: string): EligibilityContact | null => {
  try {
    const raw = window.sessionStorage.getItem(
      sessionKey ? scopedKey(STORAGE_KEY, sessionKey) : STORAGE_KEY,
    );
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

export const saveEligibilityContact = (
  contact: EligibilityContact,
  token?: string,
  sessionKey?: string,
): void => {
  try {
    const value: Record<string, unknown> = {
      mobile: contact.mobile,
      email: contact.email,
      fullName: contact.fullName ?? null,
      dob: contact.dob ?? null,
    };
    if (token) value.token = token;
    window.sessionStorage.setItem(
      sessionKey ? scopedKey(STORAGE_KEY, sessionKey) : STORAGE_KEY,
      JSON.stringify(value),
    );
    if (token) {
      window.sessionStorage.setItem(
        sessionKey ? scopedKey(TOKEN_STORAGE_KEY, sessionKey) : TOKEN_STORAGE_KEY,
        JSON.stringify({ token }),
      );
    }
  } catch {
    // Private browsing can block storage; the gate still holds the contact in memory.
  }
};

export const readEligibilityToken = (
  sessionKey?: string,
): string | undefined => {
  try {
    const raw = window.sessionStorage.getItem(
      sessionKey ? scopedKey(TOKEN_STORAGE_KEY, sessionKey) : TOKEN_STORAGE_KEY,
    );
    if (!raw || typeof raw !== "string") return undefined;
    const parsed = JSON.parse(raw) as { token?: unknown };
    return typeof parsed.token === "string" ? parsed.token : undefined;
  } catch {
    return undefined;
  }
};

export const clearEligibilityVerification = (): void => {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.sessionStorage.length; i += 1) {
      const key = window.sessionStorage.key(i);
      if (key && (key.startsWith(STORAGE_KEY) || key.startsWith(TOKEN_STORAGE_KEY))) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => window.sessionStorage.removeItem(key));
  } catch {
    // ignore storage errors in restricted browsing contexts
  }
};
