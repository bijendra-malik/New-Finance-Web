import { onSessionReset } from "./sessionSignals";
import { readSession, removeSession, removeStorage, writeSession } from "./storage";

type CredentialFlow = "customer-status" | "franchise-status" | "franchisee-verification";

const FLOWS: CredentialFlow[] = ["customer-status", "franchise-status", "franchisee-verification"];

interface StoredCredentials {
  fullName?: string;
  email?: string;
  mobile?: string;
  pan?: string;
  customerId?: string;
}

const keyFor = (flow: CredentialFlow) => `indexia_credentials_${flow}`;

const purgeLegacyCopy = (flow: CredentialFlow): void => {
  removeStorage(keyFor(flow));
};

export const readCredentials = (flow: CredentialFlow): StoredCredentials | null => {
  purgeLegacyCopy(flow);
  const raw = readSession(keyFor(flow));
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredCredentials;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
};

/** Merge freshly typed details into the stored set and return the result. */
export const saveCredentials = (
  flow: CredentialFlow,
  patch: StoredCredentials,
): StoredCredentials => {
  const merged: StoredCredentials = { ...(readCredentials(flow) ?? {}), ...patch };
  writeSession(keyFor(flow), JSON.stringify(merged));
  return merged;
};

export const clearCredentials = (flow: CredentialFlow): void => {
  removeSession(keyFor(flow));
  purgeLegacyCopy(flow);
};

export const clearAllCredentials = (): void => {
  FLOWS.forEach(clearCredentials);
};

onSessionReset(clearAllCredentials);
