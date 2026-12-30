import { useNavigate, useSearchParams } from "react-router-dom";
import FranchiseSignedOutView from "../features/franchise-dashboard/FranchiseSignedOutView";
import FranchiseSidebar from "../features/franchise-dashboard/FranchiseSidebar";
import { useFranchisorDashboardData } from "../features/franchise-dashboard/useFranchisorDashboardData";
import Button from "../components/ui/Button";
import FranchiseIcon from "../components/ui/FranchiseIcon";
import CustomerRegistry from "../features/franchise-dashboard/CustomerRegistry";
import AllLoansSection from "../features/franchise-dashboard/AllLoansSection";
import PlanPanel from "../features/franchise-dashboard/PlanPanel";
import NotificationBell from "../features/franchise-dashboard/NotificationBell";
import NotificationsPanel from "../features/franchise-dashboard/NotificationsPanel";
import { useNotificationReadState } from "../features/franchise-dashboard/notificationUi";
import ProfilePanel from "../features/franchise-dashboard/ProfilePanel";
import LoanFormsMenu from "./franchise/loan-forms/LoanFormsMenu";
import { FRANCHISE_EMAIL } from "../components/franchise/franchiseData";
import { formatDate, fullNameInitials } from "../features/franchise-dashboard/franchiseFormat";
import { SECTIONS, resolveSection, type Section } from "../features/franchise-dashboard/franchiseSections";
import { agreementTone } from "../features/franchise-dashboard/agreementTone";
import OverviewPanel from "../features/franchise-dashboard/OverviewPanel";
import useSEO from "../hooks/useSEO";
// ── Page ─────────────────────────────────────────────────────────────────────

const FranchisorDashboardPage = () => {
  useSEO({
    title: "Franchisee Dashboard — Customers, Loans & Applications",
    description:
      "The Indexia Finance Franchisee dashboard: agreement status, registered customers, every loan application filed under your franchise, and filing for a client — all in one workspace.",
    path: "/franchisor-dashboard",
  });

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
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
  } = useFranchisorDashboardData();

  const { readState, markRead, markAllRead } = useNotificationReadState(session?.franchiseId ?? "");

  const section = resolveSection(searchParams.get("section"));

  const goToSection = (next: Section) => {
    setApplyForCustomer(null);
    setNotice(null);
    setSearchParams(next === "overview" ? {} : { section: next }, { replace: true });
  };

  const openFilingDashboard = (productKey: string) => {
    const query = applyForCustomer ? `?customer=${encodeURIComponent(applyForCustomer._id)}` : "";
    navigate(`/franchisor-dashboard/apply/${productKey}${query}`);
  };

  const handleSignOut = () => {
    signOut();
    navigate("/franchise-login");
  };

  const agreementStatus = profile?.franchiseStatus ?? session?.franchiseStatus;
  const status = agreementTone(agreementStatus);
  const name = profile?.name ?? session?.name ?? "Franchise partner";
  const initials = fullNameInitials(name);
  const canSubmit = Boolean(session) && (agreementStatus ?? "").trim().toLowerCase() !== "suspended";


  const refreshing = loadingProfile || loadingCustomers || loadingLoans;

  const activeSection = SECTIONS.find((item) => item.id === section) ?? SECTIONS[0];
  const partnerMeta = [profile?.plan?.name, profile?.createdAt ? `Partner since ${formatDate(profile.createdAt)}` : null]
    .filter(Boolean)
    .join(" · ");

  // ── Signed-out guard ───────────────────────────────────────────────────────
  if (!session || !hasToken || !isLoggedIn) {
    return <FranchiseSignedOutView profileError={profileError} />;
  }

  // ── Dashboard ──────────────────────────────────────────────────────────────

  return (
    <div style={{ background: "var(--form-page-bg)", marginTop: "var(--header-h)", minHeight: "calc(100vh - var(--header-h))" }}>
      <div className="lg:flex lg:items-stretch">
        {/* Left panel — identity and section navigation */}
        <FranchiseSidebar
          session={session}
          profile={profile}
          name={name}
          initials={initials}
          partnerMeta={partnerMeta}
          status={status}
          section={section}
          customersCount={customers.length}
          loansCount={loans.length}
          refreshing={refreshing}
          onGoToSection={goToSection}
          onRefresh={() => void refreshAll()}
          onSignOut={handleSignOut}
        />

        {/* Right panel — section content (the layout already owns the page's main landmark) */}
        <div className="mt-5 min-w-0 px-4 py-6 md:px-6 md:py-7 lg:mt-0 lg:flex-1">
          <header className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4">
            <div className="min-w-0 flex-1">
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
                Franchisee dashboard
              </p>
              <h1 id="franchise-panel-heading" className="mt-1 text-xl font-extrabold text-slate-800 md:text-[22px]">
                {activeSection.label}
              </h1>
              <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-slate-500">
                {activeSection.description}
              </p>
            </div>

            <NotificationBell
              readState={readState}
              onMarkRead={markRead}
              onMarkAllRead={markAllRead}
              onOpenSection={goToSection}
              onViewAll={() => goToSection("notifications")}
            />
          </header>

          {/* Feedback */}
          <div aria-live="polite" className="mt-3 space-y-2">
            {notice && (
              <p
                role="status"
                className="rounded-xl px-4 py-2.5 text-[12.5px] font-semibold"
                style={{ background: "#ecfdf5", border: "1px solid #b6e4c9", color: "#0f7a5f" }}
              >
                {notice}
              </p>
            )}
            {profileError && (
              <div className="rounded-xl px-4 py-3" style={{ background: "var(--form-error-bg)", border: "1px solid var(--form-error-border)" }}>
                <p className="text-[12.5px] font-bold" style={{ color: "var(--form-error-text)" }}>Live Profile Unavailable</p>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-600">{profileError}</p>
                <a
                  href={`mailto:${FRANCHISE_EMAIL}?subject=${encodeURIComponent(`Franchisee portal — account ${session.franchiseId}`)}`}
                  className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-bold text-(--brand-navy) hover:underline"
                >
                  <FranchiseIcon name="mail" className="h-3.5 w-3.5" />
                  {FRANCHISE_EMAIL}
                </a>
              </div>
            )}
          </div>

          {/* Panels */}
          <section
            id={`franchise-panel-${section}`}
            aria-labelledby="franchise-panel-heading"
            className="mt-5 focus:outline-none"
          >
            {section === "overview" && (
              <OverviewPanel
                customers={customers}
                customersError={customersError}
                loadingCustomers={loadingCustomers}
                loans={loans}
                loansError={loansError}
                loadingLoans={loadingLoans}
                goToSection={goToSection}
                onReloadCustomers={() => void loadCustomers()}
                onReloadLoans={() => void loadLoans()}
              />
            )}

            {section === "customers" && (
              <CustomerRegistry
                customers={customers}
                loading={loadingCustomers}
                error={customersError}
                onReload={() => void loadCustomers()}
                onNotice={setNotice}
                onApplyLoan={(customer) => {
                  setNotice(null);
                  setSearchParams({ section: "apply" }, { replace: true });
                  setApplyForCustomer(customer);
                }}
              />
            )}

            {section === "loans" && (
              <AllLoansSection
                loans={loans}
                loading={loadingLoans}
                error={loansError}
                onReload={() => void loadLoans()}
              />
            )}

            {section === "notifications" && (
              <NotificationsPanel
                readState={readState}
                onMarkRead={markRead}
                onMarkAllRead={markAllRead}
                onOpenSection={goToSection}
              />
            )}

            {section === "profile" && <ProfilePanel profile={profile} session={session} />}

            {section === "plan" && <PlanPanel profile={profile} />}

            {section === "apply" && (
              <div className="space-y-4">
                {!canSubmit && (
                  <p className="rounded-xl px-4 py-3 text-[12.5px] font-semibold" style={{ background: "#fff8e6", border: "1px solid rgba(224,168,0,0.45)", color: "#8a5a00" }}>
                    Filing unlocks once your franchise agreement is active. You can still review customers and loans.
                  </p>
                )}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="max-w-xl text-[12.5px] leading-relaxed text-slate-500">
                      Pick a product below. Its filing dashboard opens with the customer, the form
                      and the credit-score step in one workspace — identity fields are filled and
                      locked from the customer record.
                    </p>
                    <Button variant="outline" size="sm" onClick={() => goToSection("customers")}>
                      Manage customers
                    </Button>
                  </div>
                  <LoanFormsMenu
                    session={session}
                    canSubmit={canSubmit}
                    onOpenProduct={openFilingDashboard}
                    filingFor={applyForCustomer}
                    onClearClient={() => setApplyForCustomer(null)}
                  />
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default FranchisorDashboardPage;
