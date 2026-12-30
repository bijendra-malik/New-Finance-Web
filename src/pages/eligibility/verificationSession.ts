import type { EligibilityContact } from "../../api/eligibilityTypes";
import { readSession, removeSession, writeSession } from "../../utils/storage";

const STORAGE_KEY = "indexia.eligibility.verification";
const TOKEN_STORAGE_KEY = "indexia.eligibility.verification-token";

function scopedKey(base: string, suffix: string): string {
  return `${base}-${suffix}`;
}

/** The contact a visitor verified in this browser session, if any. */
export const readEligibilityContact = (sessionKey?: string): EligibilityContact | null => {
  try {
    const raw = readSession(sessionKey ? scopedKey(STORAGE_KEY, sessionKey) : STORAGE_KEY);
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
  const value: Record<string, unknown> = {
    mobile: contact.mobile,
    email: contact.email,
    fullName: contact.fullName ?? null,
    dob: contact.dob ?? null,
  };
  if (token) value.token = token;
  writeSession(
    sessionKey ? scopedKey(STORAGE_KEY, sessionKey) : STORAGE_KEY,
    JSON.stringify(value),
  );
  if (token) {
    writeSession(
      sessionKey ? scopedKey(TOKEN_STORAGE_KEY, sessionKey) : TOKEN_STORAGE_KEY,
      JSON.stringify({ token }),
    );
  }
};

export const readEligibilityToken = (
  sessionKey?: string,
): string | undefined => {
  const raw = readSession(sessionKey ? scopedKey(TOKEN_STORAGE_KEY, sessionKey) : TOKEN_STORAGE_KEY);
  if (!raw) return undefined;
  try {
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
    keysToRemove.forEach(removeSession);
  } catch {
    // ignore storage errors in restricted browsing contexts
  }
};
