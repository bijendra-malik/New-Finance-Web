import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import ApplicantPrefillProvider from "../../../context/ApplicantPrefillProvider";
import type { ApplicantPrefill } from "../../../context/applicantPrefillContext";
import { useAuth } from "../../../context/authContext";
import FranchiseIcon from "../../../components/franchise/FranchiseIcon";
import CreditScoreGate from "../../../components/loan-eligibility/CreditScoreGate";
import { agreementTone } from "../../../features/franchise-dashboard/agreementTone";
import { beginFranchiseFiling, endFranchiseFiling } from "../../../api/franchiseFiling";
import { fetchFranchiseProfile } from "../../../api/franchiseProfile";
import {
  deleteFranchiseCustomerDraft,
  fetchFranchiseCustomerDraft,
  fetchFranchiseCustomers,
  type FranchiseCustomer,
  type FranchiseCustomerDraft,
} from "../../../api/franchiseCustomers";
import { isFranchiseSignedIn, readFranchiseSession } from "../../../utils/franchiseSession";
import {
  clearPendingCreditScoreDraft,
  franchiseDraftOwner,
  onPendingCreditScoreDraftChange,
  readPendingCreditScoreDraft,
  remainingCreditScoreWindow,
} from "../../../utils/applicationFlowState";
import { onAuthCleared } from "../../../utils/sessionSignals";
import useSEO from "../../../hooks/useSEO";
import { asText } from "../../../utils/objects";
import ClientPickerPanel from "./ClientPickerPanel";
import { PRODUCT_FORMS } from "./productForms";
import { productFor } from "./loanCatalogue";
import {
  customerIdentity,
  pendingDraftFor,
  type StepKey,
  type StepMeta,
} from "./filingDashboardParts";
import { FilingStepsAside, FilingStepsBar } from "./FilingStepsAside";
import { FilingRightPanel } from "./FilingRightPanel";
import { DiscardDraftModal } from "./DiscardDraftModal";

const FranchiseFilingDashboard = () => {
  const { productKey = "" } = useParams<{ productKey: string }>();
  const [searchParams] = useSearchParams();
  const requestedCustomerId = searchParams.get("customer");
  const { isLoggedIn } = useAuth();

  const session = readFranchiseSession();
  const product = productFor(productKey);

  useSEO({
    title: product ? `File a ${product.name} — Franchisee Dashboard` : "Filing a loan — Franchisee Dashboard",
    description:
      "File a loan application for a registered client from the Indexia Finance Franchisee workspace: pick the client, fill the product form, then enter the credit score to submit.",
    path: `/franchisor-dashboard/apply/${productKey}`,
  });

  const [profile, setProfile] = useState<{ franchiseStatus?: string; name?: string } | null>(null);
  const [customers, setCustomers] = useState<FranchiseCustomer[]>([]);
  const [customersLoading, setCustomersLoading] = useState(false);
  const [customersError, setCustomersError] = useState<string | null>(null);
  const [pickedCustomer, setPickedCustomer] = useState<FranchiseCustomer | null>(null);
  /** A step the Franchisee navigated to themselves; null means "follow the flow". */
  const [view, setView] = useState<StepKey | null>(null);
  const [proceededHere, setProceededHere] = useState(false);
  const [finalized, setFinalized] = useState(false);
  const [draftView, setDraftView] = useState<{
    customerId: string;
    draft: FranchiseCustomerDraft | null;
    error: string;
  } | null>(null);
  const [discarding, setDiscarding] = useState(false);
  const [confirmDiscardOpen, setConfirmDiscardOpen] = useState(false);
  const [draftTick, setDraftTick] = useState(0);

  const loadCustomers = useCallback(async () => {
    setCustomersLoading(true);
    const res = await fetchFranchiseCustomers();
    if (res.ok) {
      setCustomers(res.customers);
      setCustomersError(null);
    } else {
      setCustomersError(res.message);
    }
    setCustomersLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      await Promise.resolve();
      if (active) await loadCustomers();
    })();
    return () => {
      active = false;
    };
  }, [loadCustomers]);

  useEffect(() => {
    let alive = true;
    void (async () => {
      try {
        const res = await fetchFranchiseProfile();
        if (alive && res.success && res.franchise) setProfile(res.franchise);
      } catch {
        // The session already carries the agreement status; live details are a bonus.
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => onPendingCreditScoreDraftChange(() => setDraftTick((tick) => tick + 1)), []);

  useEffect(
    () =>
      onAuthCleared(() => {
        setProfile(null);
        setCustomers([]);
        setPickedCustomer(null);
        setView(null);
        setProceededHere(false);
        setFinalized(false);
        setDraftView(null);
      }),
    [],
  );

  const customer = useMemo(() => {
    if (pickedCustomer) return pickedCustomer;
    if (!requestedCustomerId) return null;
    return customers.find((row) => row._id === requestedCustomerId) ?? null;
  }, [pickedCustomer, requestedCustomerId, customers]);

  const pendingDraft = useMemo(
    () => pendingDraftFor(customer ? franchiseDraftOwner(customer._id) : null, draftTick),
    [customer, draftTick],
  );
  const pendingDraftId = pendingDraft?.draftId ?? "";
  const draftIsPending = Boolean(
    pendingDraft && !remainingCreditScoreWindow(pendingDraft.createdAt).expired,
  );

  const customerId = customer?._id ?? "";
  const draft = draftView && draftView.customerId === customerId ? draftView.draft : null;
  const draftError = draftView && draftView.customerId === customerId ? draftView.error : "";
  const proceeded = proceededHere || draftIsPending;
  const step: StepKey = view ?? (!customer ? "client" : proceeded ? "credit-score" : "form");

  useEffect(() => {
    if (!customerId) return;
    let alive = true;
    void (async () => {
      const res = await fetchFranchiseCustomerDraft(customerId);
      if (alive && res.ok) setDraftView({ customerId, draft: res.draft, error: "" });
    })();
    return () => {
      alive = false;
    };
  }, [customerId, pendingDraftId]);

  const filing = useMemo(() => {
    if (!customer || !product) return null;
    const next = {
      customerId: customer._id,
      productKey: product.key,
      slug: product.key,
      identity: {
        fullName: asText(customer.fullName),
        mobile: asText(customer.mobile).replace(/\D/g, "").slice(-10),
        email: asText(customer.email),
      },
    };
    beginFranchiseFiling(next);
    return next;
  }, [customer, product]);

  useEffect(() => {
    if (!filing) return;
    beginFranchiseFiling(filing);
    return () => endFranchiseFiling();
  }, [filing]);

  const identity = useMemo(() => (customer ? customerIdentity(customer) : {}), [customer]);
  const prefill = useMemo<ApplicantPrefill>(
    () => ({
      identity,
      lockIdentity: false,
      note: customer
        ? `Name, mobile, email, date of birth, PAN and address are prefilled from the registered customer record for ${customer.fullName}. Check them before you proceed — any correction is saved with this application.`
        : "",
    }),
    [identity, customer],
  );

  const agreementStatus = profile?.franchiseStatus ?? session?.franchiseStatus;
  const status = agreementTone(agreementStatus);
  const canSubmit = (agreementStatus ?? "").trim().toLowerCase() !== "suspended";
  const franchiseName = profile?.name ?? session?.name ?? "Franchise partner";

  const handleDiscardDraft = async () => {
    if (!customer || discarding) return;
    setConfirmDiscardOpen(false);
    setDiscarding(true);
    setDraftView({ customerId: customer._id, draft, error: "" });
    const result = await deleteFranchiseCustomerDraft(customer._id);
    setDiscarding(false);
    if (!result.ok) {
      setDraftView({ customerId: customer._id, draft, error: result.message });
      return;
    }
    if (readPendingCreditScoreDraft(franchiseDraftOwner(customer._id))) {
      clearPendingCreditScoreDraft();
      setProceededHere(false);
      setFinalized(false);
      setView(null);
    }
    setDraftView({ customerId: customer._id, draft: null, error: "" });
  };

  const handleProceed = () => {
    setProceededHere(true);
    setView(null);
  };

  // ── Signed-out guard ───────────────────────────────────────────────────────
  if (!session || !isFranchiseSignedIn() || !isLoggedIn) {
    return <Navigate to="/franchisor-dashboard" replace />;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 md:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h1 className="text-lg font-extrabold text-slate-800">That product is not available</h1>
          <p className="mt-1 text-[12.5px] leading-6 text-slate-500">
            “{productKey}” is not one of the products filed through the franchise portal. Pick a
            product from the Apply Loan section to start filing.
          </p>
          <Link
            to="/franchisor-dashboard?section=apply"
            className="mt-4 inline-flex rounded-xl px-4 py-2.5 text-[12.5px] font-bold text-white"
            style={{ background: "linear-gradient(135deg,var(--brand-teal),var(--brand-navy))" }}
          >
            Back to Apply Loan
          </Link>
        </div>
      </div>
    );
  }

  const steps: StepMeta[] = [
    {
      key: "client",
      label: "Customer",
      short: "Customer",
      icon: <FranchiseIcon name="user" className="h-4 w-4" />,
      desc: "Who This Application Is Filed For",
    },
    {
      key: "form",
      label: "Application Form",
      short: "Application",
      icon: <FranchiseIcon name="pen-line" className="h-4 w-4" />,
      desc: `${product.name} Details — The Customer Portal's Own Form`,
    },
    {
      key: "credit-score",
      label: "Credit Score",
      short: "Credit Score",
      icon: <FranchiseIcon name="scale" className="h-4 w-4" />,
      desc: "Check Eligibility And Submit",
    },
  ];

  const locked = (key: StepKey): string => {
    if (key === "client") return proceeded ? "Locked — Filed For This Customer" : "";
    if (key === "form") {
      if (proceeded) return "Locked — Details Are Final";
      return customer ? "" : "Choose The Customer First";
    }
    return proceeded ? "" : "Available After You Proceed From The Form";
  };

  const ProductForm = PRODUCT_FORMS[product.key] ?? null;

  return (
    <div
      className="flex overflow-hidden"
      style={{ background: "var(--form-page-bg)", marginTop: "var(--header-h)", height: "calc(100vh - var(--header-h))" }}
    >
      <FilingStepsAside
        steps={steps}
        step={step}
        locked={locked}
        onSelect={setView}
        franchiseName={franchiseName}
        franchiseId={session.franchiseId}
        status={status}
      />

      {/* CENTER — the active step */}
      <main id="filing-dashboard-main" className="h-full flex-1 overflow-y-auto">
        <FilingStepsBar steps={steps} step={step} locked={locked} onSelect={setView} />

        <div className="px-4 py-6 md:px-8 md:py-9">
          <div className="mb-6">
            <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
              Franchisee filing · {product.name}
            </p>
            <h1 className="mt-1 text-xl font-extrabold text-slate-800 md:text-[22px]">
              {steps.find((meta) => meta.key === step)?.label}
            </h1>
            <p className="mt-1 text-sm text-slate-500">{steps.find((meta) => meta.key === step)?.desc}</p>
            <div className="mt-2 h-0.5 w-12 rounded-full" style={{ background: "linear-gradient(90deg,var(--brand-teal),var(--brand-navy))" }} />
          </div>

          {!canSubmit && (
            <p
              role="status"
              className="mb-5 rounded-xl px-4 py-3 text-[12.5px] font-semibold"
              style={{ background: "#fff8e6", border: "1px solid rgba(224,168,0,0.45)", color: "#8a5a00" }}
            >
              Filing unlocks once your franchise agreement is active. You can still review customers
              and loans from the dashboard.
            </p>
          )}

          {step === "client" && (
            <ClientPickerPanel
              customers={customers}
              loading={customersLoading}
              error={customersError}
              onReload={() => void loadCustomers()}
              productName={product.name}
              selectedId={customerId}
              onPick={(picked) => {
                setPickedCustomer(picked);
                setView(null);
              }}
            />
          )}

          {step === "form" && customer && (
            <div className="space-y-4">
              {draft && (
                <div
                  className="flex flex-wrap items-start justify-between gap-3 rounded-xl px-4 py-3"
                  style={{ background: "#fff8e6", border: "1px solid rgba(224,168,0,0.45)" }}
                >
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-bold" style={{ color: "#92620a" }}>
                      An unfinished draft application is already saved for this client.
                    </p>
                    <p className="mt-0.5 text-[12px]" style={{ color: "#92620a" }}>
                      Discard it to drop the draft and start this application over — nothing has been
                      sent to the lenders yet.
                    </p>
                    {draftError && (
                      <p role="alert" className="mt-1 text-[12px] font-semibold text-red-600">{draftError}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setConfirmDiscardOpen(true)}
                    disabled={discarding}
                    className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-[12px] font-bold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {discarding ? "Discarding…" : "Discard draft"}
                  </button>
                </div>
              )}

              {!canSubmit ? (
                <p className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-[12.5px] font-semibold text-slate-500">
                  The form opens once your franchise agreement is active and verified.
                </p>
              ) : ProductForm ? (
                <ApplicantPrefillProvider value={prefill}>
                  <Suspense
                    fallback={
                      <p className="flex items-center gap-2 py-6 text-[12.5px] font-semibold text-slate-500">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-(--brand-teal-40) border-t-(--brand-teal)" aria-hidden="true" />
                        Loading the {product.name} form…
                      </p>
                    }
                  >
                    <ProductForm userName={customer.fullName} userEmail={customer.email} onSubmit={handleProceed} />
                  </Suspense>
                </ApplicantPrefillProvider>
              ) : (
                <p
                  role="alert"
                  className="rounded-xl px-4 py-3 text-[12.5px] font-semibold"
                  style={{ background: "var(--form-error-bg, #fef2f2)", border: "1px solid var(--form-error-border, #fecaca)", color: "var(--form-error-text, #b91c1c)" }}
                >
                  The application form for this product is not available yet. Please contact the
                  franchise desk.
                </p>
              )}
            </div>
          )}

          {step === "credit-score" && customer && (
            <div className="space-y-5">
              <div
                className="rounded-2xl px-5 py-4"
                style={{ background: "var(--brand-teal-14)", border: "1px solid var(--brand-teal-33)" }}
                role="status"
              >
                <p className="text-sm font-bold text-(--brand-dark)">✓ Application details have been saved</p>
                <p className="mt-0.5 text-xs text-(--brand-gray)">
                  Filed for {customer.fullName}. The details have been saved and can no longer be
                  edited — the credit score can be entered only once.
                </p>
              </div>

              <CreditScoreGate product={product.name} dashboardPath="/franchisor-dashboard?section=apply" onFinalized={() => setFinalized(true)} />

              {finalized && (
                <div className="flex flex-wrap gap-2">
                  <Link
                    to="/franchisor-dashboard?section=loans"
                    className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[12.5px] font-bold text-slate-700 transition hover:bg-slate-50"
                  >
                    See it in All Loans
                  </Link>
                  <Link
                    to="/franchisor-dashboard?section=apply"
                    className="rounded-xl px-4 py-2.5 text-[12.5px] font-bold text-white"
                    style={{ background: "linear-gradient(135deg,var(--brand-teal),var(--brand-navy))" }}
                  >
                    File another application
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <DiscardDraftModal
        open={confirmDiscardOpen}
        customerName={customer?.fullName}
        productName={product.name}
        discarding={discarding}
        onClose={() => setConfirmDiscardOpen(false)}
        onConfirm={() => void handleDiscardDraft()}
      />

      <FilingRightPanel
        customer={customer}
        product={product}
        franchiseId={session.franchiseId}
        draft={draft}
        draftIsPending={draftIsPending}
        proceeded={proceeded}
        finalized={finalized}
        onChangeCustomer={() => setView("client")}
      />
    </div>
  );
};

export default FranchiseFilingDashboard;
