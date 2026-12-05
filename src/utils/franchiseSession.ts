import { AUTH_TOKEN_KEY } from "./authStorageKeys";
import { readStorage, removeStorage, writeStorage } from "./storage";

export interface FranchiseSession {
  franchiseId: string;
  name?: string;
  mobile?: string;
  email?: string;
  franchiseStatus?: string;
  isVerified?: boolean;
  continent?: string;
  country?: string;
}

const SESSION_KEY = "indexia_franchise_session";
const LEGACY_FRANCHISE_TOKEN_KEY = "indexia_franchise_token";

export const readFranchiseSession = (): FranchiseSession | null => {
  const raw = readStorage(SESSION_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as FranchiseSession;
    return parsed?.franchiseId ? parsed : null;
  } catch {
    return null;
  }
};

export const isFranchiseSignedIn = (): boolean =>
  Boolean(readFranchiseSession() && readStorage(AUTH_TOKEN_KEY));

export const saveFranchiseSession = (session: FranchiseSession): void => {
  writeStorage(SESSION_KEY, JSON.stringify(session));
};

export const mergeFranchiseProfile = (details: Partial<FranchiseSession>): FranchiseSession => {
  const merged = { ...readFranchiseSession(), ...details } as FranchiseSession;
  writeStorage(SESSION_KEY, JSON.stringify(merged));
  return merged;
};

export const clearStoredFranchiseSession = (): void => {
  removeStorage(SESSION_KEY);
  removeStorage(LEGACY_FRANCHISE_TOKEN_KEY);
};
