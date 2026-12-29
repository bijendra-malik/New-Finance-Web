import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AlertCircle, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { getCreditScoreOrderStatus, readCreditScoreError } from "../../api/creditScore";
import {
  getPaymentErrorInfo,
  hasCreditDataFetched,
  isPaymentSuccessful,
  mergeOrderStatus,
  readCreditOrderReturnPath,
  toCreditReportResult,
  type CreditReportOrder,
  type CreditReportResult,
} from "../../components/creditReport/creditReportStore";
import { creditBureauById } from "../../constants/creditBureaus";
import { ROUTES } from "../../constants/routes";

type StepStatus = "pending" | "loading" | "done" | "error";

const MAX_CREDIT_RETRIES = 3;
const RETRY_DELAY_MS = 2500;
const REDIRECT_DELAY_MS = 900;

const PaymentVerificationPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [paymentStep, setPaymentStep] = useState<StepStatus>("loading");
  const [creditStep, setCreditStep] = useState<StepStatus>("pending");
  const [headline, setHeadline] = useState("Verifying your payment…");
  const [message, setMessage] = useState(
    "Please wait while we confirm your payment and check your credit report status.",
  );

  useEffect(() => {
    let active = true;
    const timers: number[] = [];

    const returnPath = readCreditOrderReturnPath();
    const orderId = searchParams.get("orderId")?.trim() || "";

    const scheduleRedirect = (
      to: string,
      state?: {
        paymentError?: string;
        paymentErrorTitle?: string;
        verifiedOrder?: CreditReportOrder;
        verifiedResult?: CreditReportResult | null;
      },
    ) => {
      const id = window.setTimeout(() => {
        if (!active) return;
        navigate(to, { replace: true, state });
      }, REDIRECT_DELAY_MS);
      timers.push(id);
    };

    const failAndReturn = (title: string, errorMessage: string, failCredit = false) => {
      if (!active) return;
      if (failCredit) {
        setCreditStep("error");
      } else {
        setPaymentStep("error");
      }
      setHeadline(title);
      setMessage(`${errorMessage} Redirecting you back…`);
      scheduleRedirect(returnPath, {
        paymentErrorTitle: title,
        paymentError: errorMessage,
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
          failAndReturn(info.title, info.message);
          return;
        }

        setPaymentStep("done");
        setCreditStep("loading");
        setHeadline("Payment confirmed");

        if (hasCreditDataFetched(updated)) {
          setCreditStep("done");
          setMessage("Your credit report is ready! Opening Know Your Score…");
          scheduleRedirect(`${ROUTES.knowYourScore}?orderId=${encodeURIComponent(orderId)}`, {
            verifiedOrder: updated,
            verifiedResult: toCreditReportResult(updated),
          });
          return;
        }

        if (attempt < MAX_CREDIT_RETRIES) {
          setMessage(
            `Fetching your credit report from the bureau (attempt ${attempt + 1} of ${MAX_CREDIT_RETRIES + 1})…`,
          );
          const id = window.setTimeout(() => {
            if (active) void verify(attempt + 1);
          }, RETRY_DELAY_MS);
          timers.push(id);
          return;
        }

        failAndReturn(
          "Report not ready yet",
          "Payment succeeded, but your credit report could not be fetched yet. Please try again in a moment.",
          true,
        );
      } catch (error: unknown) {
        if (!active) return;
        const apiMessage = readCreditScoreError(error).message;
        failAndReturn(
          "Verification failed",
          `Could not verify your payment status: ${apiMessage}`,
          paymentStep === "done",
        );
      }
    };

    void verify(0);

    return () => {
      active = false;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [navigate, searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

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
      </div>
    </section>
  );
};

export default PaymentVerificationPage;
