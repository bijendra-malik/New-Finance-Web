import { Link } from "react-router-dom";
import PageBanner from "../../components/common/PageBanner";
import FranchiseIcon from "../../components/ui/FranchiseIcon";

interface FranchiseSignedOutViewProps {
  profileError: string | null;
}

/** Shown when the visitor has no franchise session or is signed out. */
const FranchiseSignedOutView = ({ profileError }: FranchiseSignedOutViewProps) => (
  <>
    <PageBanner
      breadcrumb="Franchisee Dashboard"
      title="Franchisee"
      highlight="Dashboard"
      tagline="Partner Workspace for Indexia Finance Franchisees"
    />
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-14 md:px-8">
        <div
          className="rounded-2xl p-7 text-center"
          style={{ border: "1px solid rgba(6,106,156,0.12)", boxShadow: "0 2px 16px rgba(6,106,156,0.08)" }}
        >
          <span
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl text-white"
            style={{ background: "linear-gradient(135deg,var(--brand-navy),var(--brand-dark))" }}
          >
            <FranchiseIcon name="lock" filled className="h-6 w-6" />
          </span>
          <h1 className="mt-4 text-xl font-bold text-slate-800">Sign In to Open Your Dashboard</h1>
          <p className="mx-auto mt-2 text-[13px] leading-relaxed text-slate-600">
            Your dashboard holds your agreement status, registered customers and every loan filed under your
            franchise ID. Portal credentials are issued with your franchise agreement.
          </p>

          {profileError && (
            <p
              role="status"
              className="mx-auto mt-4 rounded-xl px-4 py-3 text-[12.5px] font-semibold"
              style={{ background: "var(--form-error-bg)", border: "1px solid var(--form-error-border)", color: "var(--form-error-text)" }}
            >
              {profileError}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/franchise-login"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-md active:translate-y-0 active:scale-[0.98] active:brightness-95 focus:outline-none focus:ring-2 focus:ring-(--brand-teal-33) focus:ring-offset-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
              style={{ background: "linear-gradient(135deg,var(--brand-navy) 0%,var(--brand-dark) 100%)" }}
            >
              Go to Franchisee Login
            </Link>
            <Link
              to="/franchise"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-base font-bold text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 active:translate-y-0 active:scale-[0.98] active:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-(--brand-teal-33) focus:ring-offset-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              Not a Franchisee yet? Apply
            </Link>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default FranchiseSignedOutView;
