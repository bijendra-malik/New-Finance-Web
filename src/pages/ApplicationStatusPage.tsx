import { useEffect, useState } from "react";
import PageBanner from "../components/common/PageBanner";
import FranchiseStatusCheck from "../components/status/FranchiseStatusCheck";
import CustomerStatusLookup from "../components/status/CustomerStatusLookup";
import useSEO from "../hooks/useSEO";

type StatusPanel = "customer" | "franchise";

const panelFromHash = (): StatusPanel =>
  window.location.hash === "#franchise-application-status" ? "franchise" : "customer";

const ApplicationStatusPage = () => {
  const [activePanel, setActivePanel] = useState<StatusPanel>(panelFromHash);

  useEffect(() => {
    const syncPanelFromHash = () => setActivePanel(panelFromHash());
    window.addEventListener("hashchange", syncPanelFromHash);
    return () => window.removeEventListener("hashchange", syncPanelFromHash);
  }, []);

  const selectPanel = (panel: StatusPanel) => {
    setActivePanel(panel);
    window.history.replaceState(
      null,
      "",
      panel === "franchise" ? "#franchise-application-status" : window.location.pathname,
    );
  };

  const support = activePanel === "customer"
    ? {
        needs: ["Customer ID", "PAN number", "Registered mobile number"],
        note: "Your customer ID was issued with your application (for example IFCDN000001).",
        switchLead: "Applied to become a Franchisee instead?",
        switchAction: "Check your Franchisee application status",
        switchTo: "franchise" as const,
      }
    : {
        needs: ["Registered mobile number", "PAN number"],
        note: "Portal sign-in opens once your agreement is approved. You can check its status here at any time.",
        switchLead: "Checking a customer loan application instead?",
        switchAction: "Check your customer application status",
        switchTo: "customer" as const,
      };

  useSEO({
    title: "Check Application Status",
    description:
      "Check your Indexia Finance application status with your customer ID, PAN and registered mobile number, verified by OTP.",
    path: "/application-status",
  });

  const tabClass = (active: boolean) =>
    `inline-flex min-h-11 items-center justify-center rounded-xl px-2 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-33) sm:px-4 sm:text-[13px] ${active
      ? "bg-[linear-gradient(135deg,var(--brand-navy)_0%,var(--brand-dark)_100%)] text-white shadow-sm"
      : "text-slate-600 hover:bg-white hover:text-(--brand-navy) hover:shadow-xs"
    }`;

  return (
    <>
      <PageBanner
        breadcrumb="Check Application Status"
        title="Track your"
        highlight="Application"
        tagline="Verify your mobile number, then see the latest update on every application."
      />
      <section className="relative overflow-hidden bg-(--surface-muted)">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-96"
          style={{
            background:
              "radial-gradient(55% 100% at 50% 0%, rgba(38,174,144,0.12) 0%, transparent 72%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl px-5 py-10 sm:px-6 md:py-14 xl:max-w-7xl">
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,672px)_minmax(0,1fr)] xl:items-start xl:gap-8">
            <aside className="hidden xl:block xl:w-full xl:max-w-xs xl:justify-self-center">
              <div className="rounded-2xl border border-(--border-subtle) bg-white p-5 shadow-[0_2px_10px_rgba(6,106,156,0.06)]">
                <p className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-(--brand-teal-deep)">
                  <span aria-hidden="true" className="h-1 w-5 rounded-full bg-(--brand-teal)" />
                  Good to know
                </p>
                <h2 className="mt-2.5 text-base font-extrabold leading-snug tracking-tight text-slate-900">
                  Have these ready
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {support.needs.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ background: "linear-gradient(135deg,var(--brand-teal),var(--brand-navy))" }}
                      >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-2.5 w-2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-[13px] leading-6 text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-slate-500">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="mt-1 h-4 w-4 shrink-0 text-(--brand-teal)">
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" d="M12 11v5M12 8h.01" />
                  </svg>
                  <span>{support.note}</span>
                </p>
              </div>
            </aside>

            <div className="overflow-hidden rounded-2xl border border-(--border-subtle) bg-white shadow-[0_18px_44px_-26px_rgba(6,106,156,0.38)]">
            <div
              role="tablist"
              aria-label="Application type"
              className="grid grid-cols-2 gap-1 border-b border-slate-100 bg-slate-50/70 p-2"
            >
              <button
                id="customer-status-tab"
                role="tab"
                type="button"
                aria-selected={activePanel === "customer"}
                aria-controls="customer-status-panel"
                onClick={() => selectPanel("customer")}
                className={tabClass(activePanel === "customer")}
              >
                Customer application
              </button>
              <button
                id="franchise-status-tab"
                role="tab"
                type="button"
                aria-selected={activePanel === "franchise"}
                aria-controls="franchise-application-status"
                onClick={() => selectPanel("franchise")}
                className={tabClass(activePanel === "franchise")}
              >
                Franchisee application
              </button>
            </div>

            {activePanel === "customer" && (
              <div
                id="customer-status-panel"
                role="tabpanel"
                aria-labelledby="customer-status-tab"
                className="scroll-mt-28 p-5 sm:p-7 md:p-8"
              >
                <CustomerStatusLookup />
              </div>
            )}

            {activePanel === "franchise" && (
              <div
                id="franchise-application-status"
                role="tabpanel"
                aria-labelledby="franchise-status-tab"
                className="scroll-mt-28 p-5 sm:p-7 md:p-8"
              >
                <FranchiseStatusCheck />
              </div>
            )}
            </div>

            <aside className="hidden xl:block xl:w-full xl:max-w-xs xl:justify-self-center">
              <div className="rounded-2xl border border-(--border-subtle) bg-white p-5 shadow-[0_2px_10px_rgba(6,106,156,0.06)]">
                <p className="text-sm font-bold leading-6 text-slate-800">{support.switchLead}</p>
                <button
                  type="button"
                  onClick={() => selectPanel(support.switchTo)}
                  className="group mt-2 inline-flex items-start gap-1.5 rounded text-left text-[13px] font-bold text-(--brand-navy) underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/40"
                >
                  {support.switchAction}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="mt-0.75 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
                <p className="mt-4 border-t border-slate-100 pt-3.5 text-xs leading-6 text-slate-500">
                  Your application details are shown only after the one-time password is verified.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default ApplicationStatusPage;
