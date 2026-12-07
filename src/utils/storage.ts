export const AUTH_TOKEN_KEY = "token";
export const AUTH_USER_KEY = "user";

const readFrom = (storage: () => Storage, key: string): string | null => {
  try {
    return storage().getItem(key);
  } catch {
    return null;
  }
};

const writeTo = (storage: () => Storage, key: string, value: string): boolean => {
  try {
    storage().setItem(key, value);
    return true;
  } catch {
    // ignore storage errors so a full browser does not break the flow
    return false;
  }
};

const removeFrom = (storage: () => Storage, key: string): void => {
  try {
    storage().removeItem(key);
  } catch {
    // ignore storage errors so a full browser does not break the flow
  }
};

const local = (): Storage => localStorage;
const session = (): Storage => sessionStorage;

export const readStorage = (key: string): string | null => readFrom(local, key);
export const writeStorage = (key: string, value: string): boolean => writeTo(local, key, value);
export const removeStorage = (key: string): void => removeFrom(local, key);

export const readSession = (key: string): string | null => readFrom(session, key);
export const writeSession = (key: string, value: string): boolean => writeTo(session, key, value);
export const removeSession = (key: string): void => removeFrom(session, key);
