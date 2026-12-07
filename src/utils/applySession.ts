import { readSession, removeSession, writeSession } from "./storage";

const APPLY_SESSION_PENDING_KEY = "indexia_apply_session_pending";

export const markApplySessionPending = (): void => {
  writeSession(APPLY_SESSION_PENDING_KEY, "1");
};

export const isApplySessionPending = (): boolean =>
  readSession(APPLY_SESSION_PENDING_KEY) === "1";

export const clearApplySessionPending = (): void => {
  removeSession(APPLY_SESSION_PENDING_KEY);
};

export const dropApplySession = (): void => {
  clearApplySessionPending();
};
