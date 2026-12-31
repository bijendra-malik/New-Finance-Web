import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { ExternalLink, Loader2, RefreshCw } from "lucide-react";
import PageBanner from "../../components/common/PageBanner";
import CreditReportModal from "../../components/creditReport/CreditReportModal";
import CreditReportResult from "../../components/creditReport/CreditReportResult";
import {
  formatOrderStatus,
  mergeCreditScoreProducts,
  mergeOrderStatus,
  submitPayuCheckout,
  toCreditReportResult,
  type CreditReportOrder,
  type CreditReportResult as CreditReportResultData,
} from "../../components/creditReport/creditReportStore";
import {
  getCreditScoreOrderStatus,
  getCreditScoreProducts,
  readCreditScoreError,
} from "../../api/creditScore";
import {
  CREDIT_BUREAUS,
  creditBureauById,
  type CreditBureauId,
  type CreditBureauOption,
} from "../../constants/creditBureaus";
import useSEO from "../../hooks/useSEO";
import BureauOptionsSection from "./BureauOptionsSection";
import ScoreCtaSection from "./ScoreCtaSection";
import ScoreFactorsSection from "./ScoreFactorsSection";
import ScoreFaqSection from "./ScoreFaqSection";

interface VerifiedScoreLocationState {
  verifiedOrder?: CreditReportOrder;
  verifiedResult?: CreditReportResultData | null;
}

const KnowYourScorePage = () => {
  useSEO({
    title: "Know Your Credit Score — TransUnion CIBIL & CRIF Report",
    description:
      "Compare RBI-licensed credit bureaus and choose TransUnion CIBIL (₹99) or CRIF High Mark (₹49) to view your credit score and report via a soft enquiry.",
    path: "/know-your-score",
  });

  const location = useLocation();
  const locationState = location.state as VerifiedScoreLocationState | null;
  const [searchParams] = useSearchParams();
  const orderIdParam = searchParams.get("orderId")?.trim() || "";

  const [bureaus, setBureaus] = useState<readonly CreditBureauOption[]>(CREDIT_BUREAUS);
  const [order, setOrder] = useState<CreditReportOrder | null>(
    () => locationState?.verifiedOrder ?? null,
  );
  const [report, setReport] = useState<CreditReportResultData | null>(() => {
    if (locationState?.verifiedResult) return locationState.verifiedResult;
    return locationState?.verifiedOrder ? toCreditReportResult(locationState.verifiedOrder) : null;
  });
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const [reportOpen, setReportOpen] = useState(false);
  const [initialBureauId, setInitialBureauId] = useState<CreditBureauId | null>(null);

  useEffect(() => {
    let active = true;
    getCreditScoreProducts()
      .then((response) => {
        if (!active) return;
        setBureaus(mergeCreditScoreProducts(response));
      })
      .catch(() => {
        // Keep default CREDIT_BUREAUS if products API is unavailable.
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (order || !orderIdParam) return;
    let active = true;
    getCreditScoreOrderStatus(orderIdParam)
      .then((response) => {
        if (!active) return;
        const bureauId: CreditBureauId =
          (response.bureau ?? "").toLowerCase() === "crif" ? "crif" : "cibil";
        const bureau = creditBureauById(bureauId);
        const base: CreditReportOrder = {
          orderId: orderIdParam,
          bureauId,
          bureauName: bureau?.name ?? "TransUnion CIBIL",
          shortName: bureau?.shortName ?? "TransUnion",
          amount: typeof response.amount === "number" ? response.amount : 0,
          priceLabel: typeof response.amount === "number" ? `₹${response.amount}` : "",
          status: response.status,
          updatedAt: new Date().toISOString(),
        };
        const updated = mergeOrderStatus(base, response);
        setOrder(updated);
        const liveResult = toCreditReportResult(updated);
        if (liveResult) setReport(liveResult);
      })
      .catch((error) => {
        if (active) setStatusError(readCreditScoreError(error).message);
      })
      .finally(() => {
        if (active) setStatusLoading(false);
      });
    return () => {
      active = false;
    };
  }, [order, orderIdParam]);

  const openReport = () => {
    setInitialBureauId(null);
    setReportOpen(true);
  };

  const openBureauOrder = (bureauId: CreditBureauId) => {
    setInitialBureauId(bureauId);
    setReportOpen(true);
  };

  const closeReport = () => {
    setReportOpen(false);
    setInitialBureauId(null);
  };

  const scrollToResult = (elementId: string) => {
    requestAnimationFrame(() => {
      const target = document.getElementById(elementId);
      if (!target) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  };

  const handleOrderCreated = (created: CreditReportOrder) => {
    setOrder(created);
    setStatusError(null);
    const liveResult = toCreditReportResult(created);
    if (liveResult) {
      setReport(liveResult);
      scrollToResult("credit-report-result");
    } else {
      scrollToResult("credit-report-order-status");
    }
  };

  const handleRefreshStatus = async () => {
    if (!order?.orderId || statusLoading) return;
    setStatusLoading(true);
    setStatusError(null);
    try {
      const response = await getCreditScoreOrderStatus(order.orderId);
      const updated = mergeOrderStatus(order, response);
      setOrder(updated);
      const liveResult = toCreditReportResult(updated);
      if (liveResult) {
        setReport(liveResult);
      }
    } catch (error) {
      setStatusError(readCreditScoreError(error).message);
    } finally {
      setStatusLoading(false);
    }
  };

  return (
    <>
      <PageBanner
        breadcrumb="Know Your Score"
        title="Know Your"
        highlight="Credit Score"
        tagline="A Clear Check. A Clear Next Step."
      />

      {order && (
        <section
          id="credit-report-order-status"
          aria-labelledby="credit-report-order-status-title"
          className="scroll-mt-28 bg-(--surface-muted) px-6 pt-8 md:px-8"
        >
          <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-(--brand-navy)">
                  Order Status
                </p>
                <h2
                  id="credit-report-order-status-title"
                  className="mt-1 text-lg font-extrabold text-slate-900"
                >
                  {order.bureauName} · Order{" "}
                  <span className="font-mono text-(--brand-navy)">{order.orderId}</span>
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Status:{" "}
                  <span className="inline-flex rounded-full bg-(--brand-teal-14) px-2.5 py-0.5 font-bold text-(--brand-navy)">
                    {formatOrderStatus(order.status)}
                  </span>
                  <span className="ml-2 font-semibold text-slate-600">
                    Amount: {order.priceLabel}
                  </span>
                  {typeof order.score === "number" && (
                    <span className="ml-2 font-bold text-slate-800">Score: {order.score}</span>
                  )}
                </p>
                {order.message && (
                  <p className="mt-1.5 text-xs text-slate-500">{order.message}</p>
                )}
                {statusError && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-red-600">
                    {statusError}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {order.status === "pending_payment" && order.payuAction && order.payuParams && (
                  <button
                    type="button"
                    onClick={() => submitPayuCheckout(order.payuAction!, order.payuParams!)}
                    className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-(--brand-navy) px-4 py-2 text-xs font-bold text-white transition-all hover:bg-(--brand-navy-deep)"
                  >
                    Complete Payment · {order.priceLabel}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                {order.reportUrl && (
                  <a
                    href={order.reportUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-(--brand-teal) bg-white px-4 py-2 text-xs font-bold text-(--brand-navy) transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--brand-teal-14) active:translate-y-0 active:scale-[0.98] active:bg-(--brand-teal-20) motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                  >
                    View Report
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleRefreshStatus}
                  disabled={statusLoading}
                  className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-(--brand-teal) hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {statusLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  Refresh Status
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {report && (
        <CreditReportResult result={report} onChooseAnother={openReport} />
      )}

      <main>
        <BureauOptionsSection
          bureaus={bureaus}
          selectedBureauId={order?.bureauId ?? report?.bureauId}
          onCompare={openReport}
          onChoose={openBureauOrder}
        />
        <ScoreFactorsSection />
        <ScoreFaqSection onChooseBureau={openReport} />
        <ScoreCtaSection onCheckReport={openReport} />
      </main>

      <CreditReportModal
        open={reportOpen}
        onClose={closeReport}
        onOrderCreated={handleOrderCreated}
        initialBureauId={initialBureauId}
        bureaus={bureaus}
      />
    </>
  );
};

export default KnowYourScorePage;
