import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, ShieldCheck } from "lucide-react";
import { getCreditScoreOrderStatus, readCreditScoreError } from "../../api/creditScore";
import {
  clearPendingPayment,
  getPaymentErrorInfo,
  isPaymentSuccessful,
  mergeOrderStatus,
  readCreditOrderReturnPath,
  readPendingPayment,
  submitPayuCheckout,
  toCreditReportResult,
  type CreditReportOrder,
  type CreditReportResult,
  type PendingPaymentCheckout,
} from "../../components/creditReport/creditReportStore";
import { creditBureauById } from "../../constants/creditBureaus";
import { ROUTES } from "../../constants/routes";

type StepStatus = "pending" | "loading" | "done" | "error";

const MIN_LOADER_MS = 2000;
const CREDIT_UI_STEP_MS = 900;
const REDIRECT_DELAY_MS = 600;
const MAX_PROCESSING_RETRIES = 4;
const PROCESSING_POLL_MS = 2000;

const readResponseErrorMessage = (response: { message?: unknown; error?: unknown }): string => {
  if (typeof response.message === "string" && response.message.trim()) {
    return response.message.trim();
  }
  if (typeof response.error === "string" && response.error.trim()) {
    return response.error.trim();
  }
  return "";
};

const PaymentVerificationPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [paymentStep, setPaymentStep] = useState<StepStatus>("loading");
  const [creditStep, setCreditStep] = useState<StepStatus>("pending");
  const [headline, setHeadline] = useState("Verifying your payment…");
  const [message, setMessage] = useState("Please wait while we confirm your payment status.");
  const [retryPayment, setRetryPayment] = useState<PendingPaymentCheckout | null>(null);

  useEffect(() => {
    let active = true;
    const timers: number[] = [];
    const startedAt = Date.now();

    const returnPath = readCreditOrderReturnPath();
    const orderId = searchParams.get("orderId")?.trim() || "";
    const savedPayment = readPendingPayment(orderId);

    const schedule = (callback: () => void, delayMs: number) => {
      const id = window.setTimeout(() => {
        if (active) callback();
      }, delayMs);
      timers.push(id);
    };

    const runAfterMinLoader = (callback: () => void) => {
      const remaining = Math.max(0, MIN_LOADER_MS - (Date.now() - startedAt));
      if (remaining === 0) {
        if (active) callback();
        return;
      }
      schedule(callback, remaining);
    };

    const scheduleRedirect = (
      to: string,
      state?: {
        paymentError?: string;
        paymentErrorTitle?: string;
        verifiedOrder?: CreditReportOrder;
        verifiedResult?: CreditReportResult | null;
      },
    ) => {
      schedule(() => navigate(to, { replace: true, state }), REDIRECT_DELAY_MS);
    };

    const failAndReturn = (
      title: string,
      errorMessage: string,
      payment: PendingPaymentCheckout | null = null,
    ) => {
      runAfterMinLoader(() => {
        setPaymentStep("error");
        setHeadline(title);
        if (payment) {
          setMessage(errorMessage);
          setRetryPayment(payment);
          return;
        }
        setMessage(`${errorMessage} Redirecting you back…`);
        scheduleRedirect(returnPath, {
          paymentErrorTitle: title,
          paymentError: errorMessage,
        });
      });
    };

    const succeedAndOpen = (updated: CreditReportOrder) => {
      runAfterMinLoader(() => {
        setPaymentStep("done");
        setCreditStep("loading");
        setHeadline("Payment confirmed");
        setMessage("Preparing your credit report…");

        schedule(() => {
          setCreditStep("done");
          setMessage("Redirecting you to your result…");
          scheduleRedirect(`${ROUTES.knowYourScore}?orderId=${encodeURIComponent(orderId)}`, {
            verifiedOrder: updated,
            verifiedResult: toCreditReportResult(updated),
          });
        }, CREDIT_UI_STEP_MS);
      });
    };

    if (!orderId) {
      failAndReturn(
        "Payment required",
        "No payment order was found. Please complete payment to check your credit score.",
      );
      return () => {
        active = false;
        timers.forEach((id) => window.clearTimeout(id));
      };
    }

    const verify = async (attempt: number) => {
      try {
        const response = await getCreditScoreOrderStatus(orderId);
        if (!active) return;

        const bureauId = (response.bureau ?? "").toLowerCase() === "crif" ? "crif" : "cibil";
        const bureau = creditBureauById(bureauId);
        const baseOrder: CreditReportOrder = {
          orderId,
          bureauId,
          bureauName: bureau?.name ?? "TransUnion CIBIL",
          shortName: bureau?.shortName ?? "TransUnion",
          amount: typeof response.amount === "number" ? response.amount : 0,
          priceLabel: typeof response.amount === "number" ? `₹${response.amount}` : "",
          status: response.status,
          updatedAt: new Date().toISOString(),
        };

        const updated = mergeOrderStatus(baseOrder, response);

        if (!isPaymentSuccessful(updated.status)) {
          const info = getPaymentErrorInfo(updated.status);
          const apiMessage = readResponseErrorMessage(response);
          const retry =
            updated.payuAction && updated.payuParams
              ? { orderId, payuAction: updated.payuAction, payuParams: updated.payuParams }
              : savedPayment;
          failAndReturn(info.title, apiMessage || info.message, retry);
          return;
        }

        clearPendingPayment(orderId);

        if (updated.status.trim().toLowerCase() === "processing" && attempt < MAX_PROCESSING_RETRIES) {
          setPaymentStep("done");
          setCreditStep("loading");
          setHeadline("Payment confirmed");
          setMessage("Preparing your credit report…");
          schedule(() => {
            void verify(attempt + 1);
          }, PROCESSING_POLL_MS);
          return;
        }

        succeedAndOpen(updated);
      } catch (error: unknown) {
        if (!active) return;
        const apiMessage = readCreditScoreError(error).message;
        failAndReturn("Verification failed", apiMessage);
      }
    };

    void verify(0);

    return () => {
      active = false;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [navigate, searchParams]);

  const renderStepIcon = (status: StepStatus) => {
    if (status === "done") {
      return <CheckCircle2 className="h-5 w-5 shrink-0 text-(--brand-teal-deep)" aria-hidden="true" />;
    }
    if (status === "error") {
      return <AlertCircle className="h-5 w-5 shrink-0 text-red-500" aria-hidden="true" />;
    }
    if (status === "loading") {
      return <Loader2 className="h-5 w-5 shrink-0 animate-spin text-(--brand-navy)" aria-hidden="true" />;
    }
    return <span className="h-5 w-5 shrink-0 rounded-full border-2 border-slate-200" aria-hidden="true" />;
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-(--surface-muted) px-4 pb-16 pt-28 sm:px-6">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-[0_24px_60px_-30px_rgba(6,106,156,0.35)] sm:p-8">
        <span
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-(--brand-teal)/15 to-(--brand-navy)/15 text-(--brand-navy)"
          aria-hidden="true"
        >
          <ShieldCheck className="h-7 w-7" strokeWidth={2} />
        </span>

        <h1 className="mt-4 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          {headline}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600" role="status" aria-live="polite">
          {message}
        </p>

        <ol className="mt-6 space-y-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 text-left">
          <li className="flex items-center gap-3 text-sm font-semibold text-slate-800">
            {renderStepIcon(paymentStep)}
            <span>Confirming payment status</span>
          </li>
          <li className="flex items-center gap-3 text-sm font-semibold text-slate-800">
            {renderStepIcon(creditStep)}
            <span>Fetching credit report from bureau</span>
          </li>
        </ol>

        {retryPayment && (
          <button
            type="button"
            onClick={() => submitPayuCheckout(retryPayment.payuAction, retryPayment.payuParams)}
            className="mt-5 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--brand-navy) px-5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--brand-navy-deep) active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/45 focus-visible:ring-offset-2"
          >
            Complete Payment
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
};

export default PaymentVerificationPage;
