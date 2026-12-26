import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageBanner from "../components/common/PageBanner";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import FranchiseIcon from "../components/ui/FranchiseIcon";
import {
  FranchiseHelpCard,
  FranchiseQuickLinks,
  PortalBenefitsCard,
} from "../components/franchise/FranchiseLoginCards";
import { FRANCHISE_EMAIL } from "../components/franchise/franchiseData";
import { loginFranchise } from "../api/franchiseLogin";
import {
  saveFranchiseSession,
} from "../utils/franchiseSession";
import { getApiErrorMessage } from "../utils/apiError";
import { advanceOnEnter } from "../utils/enterToNext";
import useSEO from "../hooks/useSEO";
import { useAuth } from "../context/authContext";

type Notice = { tone: "info" | "warn" | "error"; title: string; body: string } | null;

const INPUT_BASE =
  "w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-700 transition focus:outline-none focus:ring-2 focus:ring-(--brand-navy)";

const FranchiseLoginPage = () => {
  useSEO({
    title: "Franchisee Login",
    description:
      "Franchisee login for the Indexia Finance franchise partner portal. New here? Apply for a Franchisee or submit a franchise enquiry.",
    path: "/franchise-login",
  });

  const navigate = useNavigate();
  const { login } = useAuth();

  const [franchiseId, setFranchiseId] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [errors, setErrors] = useState<{ franchiseId?: string; panNumber?: string }>({});
  const [notice, setNotice] = useState<Notice>(DEFAULT_NOTICE);
  const [submitting, setSubmitting] = useState(false);
  const [welcome, setWelcome] = useState<{ name?: string } | null>(null);

  useEffect(() => {
    if (!welcome) return;
    const timer = setTimeout(() => navigate("/franchisor-dashboard"), 2000);
    return () => clearTimeout(timer);
  }, [welcome, navigate]);

  const handleSubmit = async (ev: React.SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    ev.preventDefault();
    const e: { franchiseId?: string; panNumber?: string } = {};
    const normalizedFranchiseId = franchiseId.trim().toUpperCase();
    const normalizedPan = panNumber.trim().toUpperCase();

    if (!normalizedFranchiseId) e.franchiseId = "Franchisee ID is required";
    if (!normalizedPan) e.panNumber = "PAN number is required";

    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setSubmitting(true);
    setNotice(null);
    try {
      const res = await loginFranchise({ franchiseId: normalizedFranchiseId, password: normalizedPan });
      if (!res.success || !res.token) {
        setNotice({
          tone: "warn",
          title: "Sign-in failed",
          body: res.message || `These credentials were not accepted. Write to ${FRANCHISE_EMAIL} if your credentials need to be re-issued.`,
        });
        return;
      }
      const status = (res.franchise?.franchiseStatus ?? "").trim().toLowerCase();
      if (status === "rejected") {
        setNotice({
          tone: "error",
          title: "Franchisee login is locked",
          body: `Your franchise application was not approved. Contact ${FRANCHISE_EMAIL} if you would like to discuss your application.`,
        });
        return;
      }
      const responseFranchiseId = res.franchise?.franchiseId;
      if (!responseFranchiseId) {
        setNotice({
          tone: "warn",
          title: "Verification incomplete",
          body: "Your account was verified but no Franchisee ID was returned. Please contact the franchise team.",
        });
        return;
      }
      if (responseFranchiseId.trim().toUpperCase() !== normalizedFranchiseId) {
        setNotice({
          tone: "warn",
          title: "Sign-in failed",
          body: "The Franchisee ID does not match the PAN on this account. Check both details and try again.",
        });
        return;
      }
      saveFranchiseSession({
        franchiseId: responseFranchiseId,
        franchiseStatus: res.franchise?.franchiseStatus,
        isVerified: res.franchise?.isVerified,
      });
      setWelcome({ name: res.franchise?.name?.trim() || undefined });
      login(res.token, {
        _id: res.franchise?._id ?? responseFranchiseId,
        name: res.franchise?.name ?? "",
        mobile: res.franchise?.mobile ?? "",
        email: res.franchise?.email ?? "",
        isVerified: res.franchise?.isVerified ?? true,
        isActive: res.franchise?.isActive ?? true,
        continent: res.franchise?.continent,
        country: res.franchise?.country,
        lastLogin: res.franchise?.lastLogin ?? "",
        createdAt: res.franchise?.createdAt ?? "",
        updatedAt: res.franchise?.updatedAt ?? "",
      });
    } catch (error) {
      const rejected = (error as { response?: unknown })?.response !== undefined;
      setNotice({
        tone: "warn",
        title: rejected ? "Sign-in failed" : "Could not reach the franchise service",
        body: rejected
          ? getApiErrorMessage(error, `These credentials were not accepted. Write to ${FRANCHISE_EMAIL} if they need to be re-issued.`)
          : `The sign-in request did not complete. Check your connection and try again, or write to ${FRANCHISE_EMAIL}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const noticeTone =
    notice?.tone === "error"
      ? { box: "border-red-200 bg-red-50", dot: "bg-red-500" }
      : notice?.tone === "warn"
        ? { box: "border-amber-200 bg-amber-50", dot: "bg-amber-500" }
        : { box: "border-(--brand-navy)/15 bg-(--brand-navy-14)", dot: "bg-(--brand-navy)" };

  const noticeBox = (extra: string) =>
    notice ? (
      <div
        role="status"
        className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 ${noticeTone.box} ${extra}`}
      >
        <span aria-hidden="true" className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${noticeTone.dot}`} />
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-slate-800">{notice.title}</p>
          <p className="mt-1 text-[13px] leading-6 text-slate-600">{notice.body}</p>
          {notice.tone !== "info" && (
            <a
              href={`mailto:${FRANCHISE_EMAIL}?subject=${encodeURIComponent("Franchisee portal access request")}`}
              className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-bold text-(--brand-navy) underline-offset-4 hover:underline"
            >
              <FranchiseIcon name="mail" className="h-3.5 w-3.5" />
              {FRANCHISE_EMAIL}
            </a>
          )}
        </div>
      </div>
    ) : null;

  return (
    <>
      <PageBanner
        breadcrumb="Franchisee Login"
        title="Franchisee"
        highlight="Login"
        tagline="Partner portal access for Registered Franchisees"
      />

      <div className="relative overflow-hidden bg-(--surface-muted)">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-96"
          style={{
            background:
              "radial-gradient(55% 100% at 50% 0%, rgba(38,174,144,0.12) 0%, transparent 72%)",
          }}
        />
        <div className="relative mx-auto max-w-lg px-5 py-10 sm:px-6 md:py-14 xl:max-w-7xl">
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,464px)_minmax(0,1fr)] xl:items-start xl:gap-8">
            <aside className="hidden xl:block xl:w-full xl:max-w-xs xl:justify-self-center xl:space-y-4">
              <PortalBenefitsCard />
              {notice?.tone === "info" && noticeBox("")}
            </aside>

            <div>
              <div className="rounded-2xl border border-(--border-subtle) bg-white p-6 shadow-[0_18px_44px_-26px_rgba(6,106,156,0.38)] sm:p-8 md:p-9">
                <div className="flex flex-col items-center text-center">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                    style={{ background: "linear-gradient(135deg,var(--brand-navy),var(--brand-dark))" }}
                  >
                    <FranchiseIcon name="lock" filled className="h-5 w-5" />
                  </span>
                  <p className="mt-4 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-(--brand-teal-deep)">
                    <span aria-hidden="true" className="h-1 w-5 rounded-full bg-(--brand-teal)" />
                    Franchisee Portal
                  </p>
                  <h2 className="mt-2 text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl">
                    For Registered Franchisee Partners Only
                  </h2>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    Access your Franchisee dashboard with your registered details.
                  </p>
                </div>

                <form onSubmit={handleSubmit} onKeyDown={advanceOnEnter} noValidate className="mt-7 space-y-5">
                  <div>
                    <label htmlFor="franchise-id" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                      Franchisee ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="franchise-id"
                      value={franchiseId}
                      onChange={(e) => {
                        setFranchiseId(e.target.value.toUpperCase());
                        setErrors((p) => ({ ...p, franchiseId: undefined }));
                      }}
                      placeholder="IFFDN0001"
                      autoComplete="username"
                      aria-invalid={errors.franchiseId ? true : undefined}
                      aria-describedby={errors.franchiseId ? "franchise-id-error" : undefined}
                      className={`${INPUT_BASE} ${errors.franchiseId ? "border-red-400 bg-red-50/40" : "border-slate-300"
                        }`}
                    />
                    {errors.franchiseId && (
                      <p id="franchise-id-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.franchiseId}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="franchise-pan" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                      Your Password <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="franchise-pan"
                      value={panNumber}
                      onChange={(e) => {
                        setPanNumber(e.target.value.toUpperCase());
                        setErrors((p) => ({ ...p, panNumber: undefined }));
                      }}
                      placeholder="ABCDE1234F"
                      autoComplete="off"
                      aria-invalid={errors.panNumber ? true : undefined}
                      aria-describedby={
                        errors.panNumber ? "franchise-pan-error franchise-pan-hint" : "franchise-pan-hint"
                      }
                      className={`${INPUT_BASE} uppercase tracking-wider ${errors.panNumber ? "border-red-400 bg-red-50/40" : "border-slate-300"
                        }`}
                    />
                    {errors.panNumber && (
                      <p id="franchise-pan-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.panNumber}
                      </p>
                    )}
                    <p id="franchise-pan-hint" className="mt-1.5 text-xs leading-5 text-slate-500">
                      Your password is the PAN number used in your Franchisee application.
                    </p>
                  </div>

                  <Button type="submit" variant="gradient" size="lg" fullWidth loading={submitting}>
                    {submitting ? "Verifying…" : "Log in →"}
                  </Button>
                </form>

                {notice && (notice.tone === "info" ? noticeBox("mt-5 xl:hidden") : noticeBox("mt-5"))}
              </div>

              <div className="mt-4 space-y-2.5 xl:hidden">
                <FranchiseQuickLinks />
              </div>
            </div>

            <aside className="hidden xl:block xl:w-full xl:max-w-xs xl:justify-self-center xl:space-y-4">
              <div className="space-y-2.5">
                <FranchiseQuickLinks />
              </div>
              <FranchiseHelpCard />
            </aside>
          </div>
        </div>
      </div>

      {/* Success confirmation — shown right after sign-in, before the dashboard opens. */}
      <Modal
        open={!!welcome}
        onClose={() => navigate("/franchisor-dashboard")}
        labelledBy="franchise-login-success"
        maxWidth="max-w-md"
      >
        <div className="flex items-start gap-3.5 px-6 pt-6">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <div className="min-w-0">
            <h2 id="franchise-login-success" className="text-base font-extrabold text-slate-900">
              Signed in successfully
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              {welcome?.name ? `Welcome back, ${welcome.name}. ` : "Welcome back. "}
              Your Franchisee dashboard is opening now — you can also continue to it right away.
            </p>
          </div>
        </div>
        <div className="mt-5 flex justify-end border-t border-slate-100 px-6 py-4">
          <Button
            variant="gradient"
            size="md"
            onClick={() => navigate("/franchisor-dashboard")}
          >
            Go to dashboard →
          </Button>
        </div>
      </Modal>
    </>
  );
};

const DEFAULT_NOTICE: Notice = {
  tone: "info",
  title: "Portal access is invitation-based",
  body:
    "Sign in with your Franchisee ID and the PAN number from your Franchisee application. " +
    "Write to the franchise team if you need support.",
};

export default FranchiseLoginPage;
