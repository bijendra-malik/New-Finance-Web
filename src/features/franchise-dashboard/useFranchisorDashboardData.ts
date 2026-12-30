import { useCallback, useEffect, useState } from "react";
import { fetchFranchiseProfile, type FranchiseProfileResponse } from "../../api/franchiseProfile";
import {
  fetchFranchiseCustomers,
  fetchFranchiseLoans,
  type FranchiseCustomer,
  type FranchiseCustomerLoan,
} from "../../api/franchiseCustomers";
import {
  isFranchiseSignedIn,
  mergeFranchiseProfile,
  readFranchiseSession,
  type FranchiseSession,
} from "../../utils/franchiseSession";
import { onAuthCleared } from "../../utils/sessionSignals";
import { useAuth } from "../../context/authContext";

const EXPIRED = "Your franchise session is no longer valid. Sign in again to refresh your details.";
const UNREACHABLE = "Could not reach the franchise service. Your saved details are shown below; live data could not be refreshed.";

/** Session, profile, customer and loan data for the franchisor dashboard. */
export const useFranchisorDashboardData = () => {
  const { isLoggedIn, logout } = useAuth();

  const [session, setSession] = useState<FranchiseSession | null>(() => readFranchiseSession());
  const [hasToken, setHasToken] = useState(isFranchiseSignedIn);
  const [profile, setProfile] = useState<FranchiseProfileResponse["franchise"] | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(() => Boolean(readFranchiseSession()));

  const [customers, setCustomers] = useState<FranchiseCustomer[]>([]);
  const [customersError, setCustomersError] = useState<string | null>(null);
  const [loadingCustomers, setLoadingCustomers] = useState(() => Boolean(readFranchiseSession()));

  const [loans, setLoans] = useState<FranchiseCustomerLoan[]>([]);
  const [loansError, setLoansError] = useState<string | null>(null);
  const [loadingLoans, setLoadingLoans] = useState(() => Boolean(readFranchiseSession()));

  const [notice, setNotice] = useState<string | null>(null);
  const [applyForCustomer, setApplyForCustomer] = useState<FranchiseCustomer | null>(null);

  const sessionId = session?.franchiseId;

  const loadProfile = useCallback(async () => {
    setLoadingProfile(true);
    try {
      const res = await fetchFranchiseProfile();
      if (res.success && res.franchise) {
        const account = res.franchise;
        setProfile(account);
        setProfileError(null);
        setSession(
          mergeFranchiseProfile({
            franchiseId: account.franchiseId,
            name: account.name,
            mobile: account.mobile,
            email: account.email,
            franchiseStatus: account.franchiseStatus,
            isVerified: account.isVerified,
            continent: account.continent,
            country: account.country,
          }),
        );
      } else {
        setProfileError(
          res.success
            ? "The franchise service returned an empty profile response."
            : "The franchise service reported no record for this session.",
        );
      }
    } catch (error) {
      const rejected = (error as { response?: unknown })?.response !== undefined;
      setProfileError(rejected ? EXPIRED : UNREACHABLE);
    } finally {
      setLoadingProfile(false);
    }
  }, []);

  const loadCustomers = useCallback(async () => {
    setLoadingCustomers(true);
    const res = await fetchFranchiseCustomers();
    if (res.ok) {
      setCustomers(res.customers);
      setCustomersError(null);
    } else {
      setCustomersError(res.message);
    }
    setLoadingCustomers(false);
  }, []);

  const loadLoans = useCallback(async () => {
    setLoadingLoans(true);
    const res = await fetchFranchiseLoans();
    if (res.ok) {
      setLoans(res.loans);
      setLoansError(null);
    } else {
      setLoansError(res.message);
    }
    setLoadingLoans(false);
  }, []);

  const refreshAll = useCallback(async () => {
    await Promise.all([loadProfile(), loadCustomers(), loadLoans()]);
  }, [loadProfile, loadCustomers, loadLoans]);

  useEffect(() => {
    if (!sessionId || !hasToken || !isLoggedIn) return;
    let active = true;
    void (async () => {
      await Promise.resolve();
      if (active) await refreshAll();
    })();
    return () => {
      active = false;
    };
  }, [sessionId, hasToken, isLoggedIn, refreshAll]);

  useEffect(
    () =>
      onAuthCleared(() => {
        setSession(null);
        setHasToken(false);
        setProfile(null);
        setCustomers([]);
        setLoans([]);
        setApplyForCustomer(null);
      }),
    [],
  );

  /** Clears local franchise state and signs out. The page handles navigation. */
  const signOut = () => {
    setSession(null);
    setHasToken(false);
    setProfile(null);
    logout();
  };

  return {
    isLoggedIn,
    session,
    hasToken,
    profile,
    profileError,
    loadingProfile,
    customers,
    customersError,
    loadingCustomers,
    loans,
    loansError,
    loadingLoans,
    notice,
    setNotice,
    applyForCustomer,
    setApplyForCustomer,
    loadCustomers,
    loadLoans,
    refreshAll,
    signOut,
  };
};
