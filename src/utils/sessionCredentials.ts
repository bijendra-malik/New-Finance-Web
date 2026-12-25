import { clearSubmittedApplications, clearPendingCreditScoreDraft } from "./applicationFlowState";
import { dropApplySession } from "./applySession";
import { clearAllCredentials } from "./credentialStorage";
import { clearStoredFranchiseSession } from "./franchiseSession";
import { clearEligibilityVerification } from "../pages/eligibility/verificationSession";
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
  clearEligibilityVerification();
  dropApplySession();
  resetSessionCaches();
};
