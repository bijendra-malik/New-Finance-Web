import { clearSubmittedApplications, clearPendingCreditScoreDraft } from "./applicationFlowState";
import { clearAllCredentials } from "./credentialStorage";
import { clearStoredFranchiseSession } from "./franchiseSession";
import { resetSessionCaches } from "./sessionSignals";
import { removeStorage, AUTH_TOKEN_KEY, AUTH_USER_KEY } from "./storage";

export { AUTH_TOKEN_KEY, AUTH_USER_KEY } from "./storage";

export const purgeSessionCredentials = (): void => {
  removeStorage(AUTH_TOKEN_KEY);
  removeStorage(AUTH_USER_KEY);
  clearStoredFranchiseSession();
  clearPendingCreditScoreDraft();
  clearSubmittedApplications();
  clearAllCredentials();
  resetSessionCaches();
};
