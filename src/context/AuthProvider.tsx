import { useCallback, useEffect, useState } from "react";
import type { ApiUser } from "../api/auth";
import { AuthContext } from "./authContext";
import { onAuthCleared } from "../utils/authEvents";
import { resetSessionCaches } from "../utils/sessionReset";
import { AUTH_TOKEN_KEY, AUTH_USER_KEY, purgeSessionCredentials } from "../utils/sessionCredentials";
import { readStorage, writeStorage } from "../utils/storage";

const readStoredToken = (): string | null => readStorage(AUTH_TOKEN_KEY);

const readStoredUser = (): ApiUser | null => {
  const raw = readStorage(AUTH_USER_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as ApiUser;
    return parsed?._id ? parsed : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<ApiUser | null>(readStoredUser);
  const [token, setToken] = useState<string | null>(readStoredToken);

  const login = useCallback((newToken: string, newUser: ApiUser) => {
    resetSessionCaches();
    setToken(newToken);
    setUser(newUser);
    writeStorage(AUTH_TOKEN_KEY, newToken);
    writeStorage(AUTH_USER_KEY, JSON.stringify(newUser));
  }, []);

  const setLoggedIn = useCallback((newUser: ApiUser) => {
    setUser(newUser);
    writeStorage(AUTH_USER_KEY, JSON.stringify(newUser));
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    purgeSessionCredentials();
  }, []);

  useEffect(() => onAuthCleared(logout), [logout]);

  return (
    <AuthContext.Provider
      value={{ user, token, isLoggedIn: !!token || !!user, login, logout, setLoggedIn }}
    >
      {children}
    </AuthContext.Provider>
  );
};
