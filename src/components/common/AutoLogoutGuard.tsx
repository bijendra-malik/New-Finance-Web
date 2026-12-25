import { useCallback, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useSetApplicantPrefill } from "../../context/applicantPrefillContext";
import { ROUTES } from "../../constants/routes";
import { isApplySessionPending } from "../../utils/applySession";
import { purgeSessionCredentials } from "../../utils/sessionCredentials";
import { emitAuthCleared } from "../../utils/sessionSignals";

const isDashboardPath = (path: string): boolean => path.startsWith("/dashboard/");
const isFranchisePortalPath = (path: string): boolean =>
  path === ROUTES.franchisorDashboard || path.startsWith(`${ROUTES.franchisorDashboard}/`);

const isSameFlowTransition = (from: string, to: string): boolean => {
  if (isDashboardPath(to) && (isDashboardPath(from) || isApplySessionPending())) {
    return true;
  }
  if (isFranchisePortalPath(to) && (isFranchisePortalPath(from) || from === ROUTES.franchiseLogin)) {
    return true;
  }
  return false;
};

const AutoLogoutGuard = () => {
  const { pathname } = useLocation();
  const setApplicantPrefill = useSetApplicantPrefill();
  const prevPathRef = useRef(pathname);

  const performAutoLogout = useCallback(() => {
    purgeSessionCredentials();
    setApplicantPrefill?.(null);
    emitAuthCleared();
  }, [setApplicantPrefill]);

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    const from = prevPathRef.current;
    prevPathRef.current = pathname;

    if (!isSameFlowTransition(from, pathname)) {
      performAutoLogout();
    }
  }, [pathname, performAutoLogout]);

  useEffect(() => {
    const handlePopState = () => {
      performAutoLogout();
    };
    const handlePageHide = () => {
      purgeSessionCredentials();
    };
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        performAutoLogout();
      }
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("pagehide", handlePageHide);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("pagehide", handlePageHide);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [performAutoLogout]);

  return null;
};

export default AutoLogoutGuard;
