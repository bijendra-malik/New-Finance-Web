import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AlertCircle, X } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";

type Props = {
  children: ReactNode;
};

interface PaymentErrorLocationState {
  paymentError?: unknown;
  paymentErrorTitle?: unknown;
}

const WebsiteLayout = ({ children }: Props) => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard/");
  const locationState = location.state as PaymentErrorLocationState | null;

  const incomingMessage =
    typeof locationState?.paymentError === "string" && locationState.paymentError.trim()
      ? locationState.paymentError.trim()
      : null;
  const incomingTitle =
    typeof locationState?.paymentErrorTitle === "string" && locationState.paymentErrorTitle.trim()
      ? locationState.paymentErrorTitle.trim()
      : "Payment not completed";

  const errorKey = incomingMessage ? `${location.key}:${incomingTitle}:${incomingMessage}` : null;
  const [dismissedForKey, setDismissedForKey] = useState<string | null>(null);
  const activeError = incomingMessage && dismissedForKey !== errorKey ? incomingMessage : null;

  useEffect(() => {
    if (!errorKey || dismissedForKey === errorKey) return;
    const timer = window.setTimeout(() => setDismissedForKey(errorKey), 8000);
    return () => window.clearTimeout(timer);
  }, [errorKey, dismissedForKey]);

  const handleDismiss = () => {
    if (errorKey) {
      setDismissedForKey(errorKey);
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      {activeError && (
        <div
          role="alert"
          aria-live="assertive"
          className="toast-pop-in fixed right-4 top-[calc(var(--header-h)+12px)] z-(--z-toast) w-[min(92vw,380px)] overflow-hidden rounded-2xl border border-red-200 border-l-4 border-l-red-500 bg-white p-4 shadow-[0_18px_42px_-16px_rgba(185,28,28,0.32)] sm:right-6"
        >
          <div className="flex items-start gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
              aria-hidden="true"
            >
              <AlertCircle className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <div className="min-w-0 flex-1 pr-1">
              <p className="text-[13px] font-extrabold leading-tight text-slate-900">
                {incomingTitle}
              </p>
              <p className="mt-1 text-[12.5px] leading-5 text-slate-600">{activeError}</p>
            </div>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close notification"
              className="shrink-0 cursor-pointer rounded-lg p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>

      {!isDashboard && <Footer />}
    </>
  );
};

export default WebsiteLayout;
