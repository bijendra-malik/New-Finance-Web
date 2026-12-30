import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useSearchParams } from "react-router-dom";
import WebsiteLayout from "./components/layout/WebsiteLayout";
import ScrollToTop from "./components/common/ScrollToTop";
import AutoLogoutGuard from "./components/common/AutoLogoutGuard";
import KnowYourScorePaymentGuard from "./components/creditReport/KnowYourScorePaymentGuard";
import { AuthProvider } from "./context/AuthProvider";
import { useAuth } from "./context/authContext";
import ApplicantPrefillProvider from "./context/ApplicantPrefillProvider";
import Home from "./pages/Home";
import NotFoundPage from "./pages/NotFoundPage";
import { LOAN_MENU_ORDER, LOAN_ROUTES, ROUTES } from "./constants/routes";
import type { LoanKey } from "./constants/loanSlugs";

const ContactPage = lazy(() => import("./pages/contact/ContactPage"));
const AdvertiseWithUsPage = lazy(() => import("./pages/advertise-with-us/AdvertiseWithUsPage"));
const ProductsServicesPage = lazy(() => import("./pages/products-services/ProductsServicesPage"));
const TermsOfUsePage = lazy(() => import("./pages/TermsOfUsePage"));
const TermsConditionsPage = lazy(() => import("./pages/TermsConditionsPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const GlobalResearchPage = lazy(() => import("./pages/global-research/GlobalResearchPage"));
const FranchiseLoginPage = lazy(() => import("./pages/FranchiseLoginPage"));
const MyApplicationsPage = lazy(() => import("./pages/MyApplicationsPage"));
const ApplicationStatusPage = lazy(() => import("./pages/ApplicationStatusPage"));
const EligibilityCalculatorPage = lazy(() => import("./pages/eligibility/EligibilityCalculatorPage"));
const EMICalculatorPage = lazy(() => import("./pages/emi/EMICalculatorPage"));
const BeAFranchisorPage = lazy(() => import("./pages/BeAFranchisorPage"));
const CreditScorePage = lazy(() => import("./pages/CreditScorePage"));
const KnowYourScorePage = lazy(() => import("./pages/know-your-score/KnowYourScorePage"));
const PaymentVerificationPage = lazy(() => import("./pages/know-your-score/PaymentVerificationPage"));
const ImproveCreditScorePage = lazy(() => import("./pages/improve-credit-score/ImproveCreditScorePage"));
const FAQPage = lazy(() => import("./pages/faq/FAQPage"));
const CareersPage = lazy(() => import("./pages/CareersPage"));
const CareersApplyPage = lazy(() => import("./pages/CareersApplyPage"));

// ── Franchisor partner portal ────────────────────────────────────────────────
const FranchisorDashboardPage = lazy(() => import("./pages/FranchisorDashboardPage"));
const FranchiseFilingDashboard = lazy(() => import("./pages/franchise/loan-forms/FranchiseFilingDashboard"));

// ── Loan dashboards ──────────────────────────────────────────────────────────
const PersonalLoanDashboard = lazy(() => import("./pages/dashboard/loans/PersonalLoan/PersonalLoanDashboard"));
const BusinessLoanDashboard = lazy(() => import("./pages/dashboard/loans/BusinessLoan/BusinessLoanDashboard"));
const HomeLoanDashboard = lazy(() => import("./pages/dashboard/loans/HomeLoan/HomeLoanDashboard"));
const LoanAgainstPropertyDashboard = lazy(() => import("./pages/dashboard/loans/LoanAgainstProperty/LoanAgainstPropertyDashboard"));
const BalanceTransferDashboard = lazy(() => import("./pages/dashboard/loans/BalanceTransfer/BalanceTransferDashboard"));
const ProjectLoanDashboard = lazy(() => import("./pages/dashboard/loans/ProjectLoan/ProjectLoanDashboard"));
const VehicleLoanDashboard = lazy(() => import("./pages/dashboard/loans/VehicleLoan/VehicleLoanDashboard"));
const EducationLoanDashboard = lazy(() => import("./pages/dashboard/loans/EducationLoan/EducationLoanDashboard"));
const CreditCardDashboard = lazy(() => import("./pages/dashboard/loans/CreditCard/CreditCardDashboard"));
const WorkingCapitalDashboard = lazy(() => import("./pages/dashboard/loans/WorkingCapital/WorkingCapitalDashboard"));
const CommercialPurchaseDashboard = lazy(() => import("./pages/dashboard/loans/CommercialPurchase/CommercialPurchaseDashboard"));
const LeaseRentalDiscountingDashboard = lazy(() => import("./pages/dashboard/loans/LeaseRentalDiscounting/LeaseRentalDiscountingDashboard"));
const ODCCLimitDashboard = lazy(() => import("./pages/dashboard/loans/ODCCLimit/ODCCLimitDashboard"));
const LoanAgainstShareDashboard = lazy(() => import("./pages/dashboard/loans/LoanAgainstShare/LoanAgainstShareDashboard"));
const FilmLoanDashboard = lazy(() => import("./pages/dashboard/loans/FilmLoan/FilmLoanDashboard"));
const NPADashboard = lazy(() => import("./pages/dashboard/loans/NPA/NPADashboard"));
const GoldLoanDashboard = lazy(() => import("./pages/dashboard/loans/GoldLoan/GoldLoanDashboard"));
const FDIDashboard = lazy(() => import("./pages/dashboard/loans/FDI/FDIDashboard"));

// ── Required-documents pages ──────────────────────────────────────────────────
const RequiredDocumentDetailPage = lazy(() => import("./pages/requireddocument/RequiredDocumentDetailPage"));

// ── Loan detail pages ─────────────────────────────────────────────────────────
const PersonalLoanDetail = lazy(() => import("./pages/showdetails/pages/PersonalLoanDetail"));
const BusinessLoanDetail = lazy(() => import("./pages/showdetails/pages/BusinessLoanDetail"));
const HomeLoanDetail = lazy(() => import("./pages/showdetails/pages/HomeLoanDetail"));
const LoanAgainstPropertyDetail = lazy(() => import("./pages/showdetails/pages/LoanAgainstPropertyDetail"));
const BalanceTransferDetail = lazy(() => import("./pages/showdetails/pages/BalanceTransferDetail"));
const VehicleLoanDetail = lazy(() => import("./pages/showdetails/pages/VehicleLoanDetail"));
const CreditCardDetail = lazy(() => import("./pages/showdetails/pages/CreditCardDetail"));
const EducationLoanDetail = lazy(() => import("./pages/showdetails/pages/EducationLoanDetail"));
const ProjectLoanDetail = lazy(() => import("./pages/showdetails/pages/ProjectLoanDetail"));
const CommercialPurchaseDetail = lazy(() => import("./pages/showdetails/pages/CommercialPurchaseDetail"));
const LeaseRentalDetail = lazy(() => import("./pages/showdetails/pages/LeaseRentalDetail"));
const WorkingCapitalDetail = lazy(() => import("./pages/showdetails/pages/WorkingCapitalDetail"));
const FilmLoanDetail = lazy(() => import("./pages/showdetails/pages/FilmLoanDetail"));
const ODCCLimitDetail = lazy(() => import("./pages/showdetails/pages/ODCCLimitDetail"));
const LoanAgainstShareDetail = lazy(() => import("./pages/showdetails/pages/LoanAgainstShareDetail"));
const NpaLoanDetail = lazy(() => import("./pages/showdetails/pages/NpaLoanDetail"));
const GoldLoanDetail = lazy(() => import("./pages/showdetails/pages/GoldLoanDetail"));
const FDIDetail = lazy(() => import("./pages/showdetails/pages/FDIDetail"));

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to={ROUTES.home} replace />;
  }

  return <>{children}</>;
}

function FranchisePortalRedirect() {
  const [searchParams] = useSearchParams();
  const section = searchParams.get("section");
  return (
    <Navigate
      to={section ? `${ROUTES.franchisorDashboard}?section=${encodeURIComponent(section)}` : ROUTES.franchisorDashboard}
      replace
    />
  );
}

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-(--brand-teal-40) border-t-(--brand-teal)"
        role="status"
        aria-label="Loading page"
      />
    </div>
  );
}

// ── Route table ───────────────────────────────────────────────────────────────
const dashboardPages: Record<LoanKey, React.ReactNode> = {
  personal: <PersonalLoanDashboard />,
  business: <BusinessLoanDashboard />,
  home: <HomeLoanDashboard />,
  lap: <LoanAgainstPropertyDashboard />,
  balanceTransfer: <BalanceTransferDashboard />,
  projectLoan: <ProjectLoanDashboard />,
  vehicleLoan: <VehicleLoanDashboard />,
  educationLoan: <EducationLoanDashboard />,
  creditCard: <CreditCardDashboard />,
  workingCapital: <WorkingCapitalDashboard />,
  commercialPurchase: <CommercialPurchaseDashboard />,
  leaseRentalDiscounting: <LeaseRentalDiscountingDashboard />,
  odCcLimit: <ODCCLimitDashboard />,
  loanAgainstShare: <LoanAgainstShareDashboard />,
  filmFunding: <FilmLoanDashboard />,
  npaLoan: <NPADashboard />,
  goldLoan: <GoldLoanDashboard />,
  fdiLoan: <FDIDashboard />,
};

const detailPages: Record<LoanKey, React.ReactNode> = {
  personal: <PersonalLoanDetail />,
  business: <BusinessLoanDetail />,
  home: <HomeLoanDetail />,
  lap: <LoanAgainstPropertyDetail />,
  balanceTransfer: <BalanceTransferDetail />,
  projectLoan: <ProjectLoanDetail />,
  vehicleLoan: <VehicleLoanDetail />,
  educationLoan: <EducationLoanDetail />,
  creditCard: <CreditCardDetail />,
  commercialPurchase: <CommercialPurchaseDetail />,
  workingCapital: <WorkingCapitalDetail />,
  leaseRentalDiscounting: <LeaseRentalDetail />,
  odCcLimit: <ODCCLimitDetail />,
  loanAgainstShare: <LoanAgainstShareDetail />,
  filmFunding: <FilmLoanDetail />,
  npaLoan: <NpaLoanDetail />,
  goldLoan: <GoldLoanDetail />,
  fdiLoan: <FDIDetail />,
};

const dashboardRoutes: [string, React.ReactNode][] = LOAN_MENU_ORDER.map((key) => [
  LOAN_ROUTES[key].dashboard,
  dashboardPages[key],
]);

const detailRoutes: [string, React.ReactNode][] = LOAN_MENU_ORDER.map((key) => [
  LOAN_ROUTES[key].detail,
  detailPages[key],
]);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AuthProvider>
        <ApplicantPrefillProvider>
        <AutoLogoutGuard />
        <WebsiteLayout>
          <Suspense fallback={<RouteFallback />}>
              <Routes>
              <Route path={ROUTES.home} element={<Home />} />

              <Route path={ROUTES.login} element={<Navigate to={ROUTES.home} replace />} />

              <Route path={`${ROUTES.requiredDocuments}/:slug`} element={<RequiredDocumentDetailPage />} />

              {detailRoutes.map(([path, element]) => (
                <Route key={path} path={path} element={element} />
              ))}

              <Route path={ROUTES.franchise} element={<BeAFranchisorPage />} />
              <Route path={ROUTES.beAFranchisor} element={<Navigate to={ROUTES.franchise} replace />} />
              <Route path={ROUTES.franchiseLogin} element={<FranchiseLoginPage />} />
              <Route path={ROUTES.franchisorDashboard} element={<FranchisorDashboardPage />} />
              <Route path={ROUTES.franchiseFiling} element={<FranchiseFilingDashboard />} />
              <Route path={ROUTES.franchiseLoanForms} element={<FranchisePortalRedirect />} />
              <Route path={ROUTES.applications} element={<ProtectedRoute><MyApplicationsPage /></ProtectedRoute>} />
              <Route path={ROUTES.applicationStatus} element={<ApplicationStatusPage />} />
              <Route path={ROUTES.franchiseApplicationStatus} element={<Navigate to={`${ROUTES.applicationStatus}#franchise-application-status`} replace />} />
              <Route path={ROUTES.contact} element={<ContactPage />} />
              <Route path={ROUTES.advertiseWithUs} element={<AdvertiseWithUsPage />} />
              <Route path={ROUTES.productsServices} element={<ProductsServicesPage />} />
              <Route path={ROUTES.termsOfUse} element={<TermsOfUsePage />} />
              <Route path={ROUTES.termsConditions} element={<TermsConditionsPage />} />
              <Route path={ROUTES.privacyPolicy} element={<PrivacyPolicyPage />} />
              <Route path={ROUTES.globalResearch} element={<GlobalResearchPage />} />
              <Route path={ROUTES.emiCalculator} element={<EMICalculatorPage />} />
              <Route path={ROUTES.eligibilityCalculator} element={<Navigate to={`${ROUTES.eligibilityCalculator}/personal-loan`} replace />} />
              <Route path={`${ROUTES.eligibilityCalculator}/:productSlug`} element={<EligibilityCalculatorPage />} />
              <Route path={ROUTES.eligibilityCalculatorLegacy} element={<Navigate to={`${ROUTES.eligibilityCalculatorLegacy}/personal-loan`} replace />} />
              <Route path={`${ROUTES.eligibilityCalculatorLegacy}/:productSlug`} element={<EligibilityCalculatorPage />} />
              <Route path={ROUTES.creditScore} element={<CreditScorePage />} />
              <Route path={ROUTES.knowYourScoreVerify} element={<PaymentVerificationPage />} />
              <Route
                path={ROUTES.knowYourScore}
                element={
                  <KnowYourScorePaymentGuard>
                    <KnowYourScorePage />
                  </KnowYourScorePaymentGuard>
                }
              />
              <Route
                path={ROUTES.knowYourScoreResult}
                element={
                  <KnowYourScorePaymentGuard>
                    <KnowYourScorePage />
                  </KnowYourScorePaymentGuard>
                }
              />
              <Route path={ROUTES.improveCreditScore} element={<ImproveCreditScorePage />} />
              <Route path={ROUTES.faqs} element={<FAQPage />} />
              <Route path={ROUTES.careers} element={<CareersPage />} />
              <Route path={ROUTES.careersApply} element={<CareersApplyPage />} />

              {dashboardRoutes.map(([path, element]) => (
                <Route
                  key={path}
                  path={path}
                  element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
              ))}

                <Route path={ROUTES.notFound} element={<NotFoundPage />} />
              </Routes>
          </Suspense>
        </WebsiteLayout>
        </ApplicantPrefillProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
