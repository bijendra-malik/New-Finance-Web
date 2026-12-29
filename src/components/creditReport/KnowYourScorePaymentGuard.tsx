import type { ReactNode } from "react";
import { Navigate, useLocation, useSearchParams } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import {
  hasCreditDataFetched,
  isPaymentSuccessful,
  readCreditOrderReturnPath,
  type CreditReportOrder,
} from "./creditReportStore";

interface KnowYourScorePaymentGuardProps {
  children: ReactNode;
}

interface VerifiedLocationState {
  verifiedOrder?: CreditReportOrder;
}

const KnowYourScorePaymentGuard = ({ children }: KnowYourScorePaymentGuardProps) => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const queryOrderId = searchParams.get("orderId")?.trim() || "";
  const verifiedOrder = (location.state as VerifiedLocationState | null)?.verifiedOrder;

  const isVerifiedForRoute =
    Boolean(verifiedOrder?.orderId) &&
    (!queryOrderId || verifiedOrder?.orderId === queryOrderId) &&
    isPaymentSuccessful(verifiedOrder?.status) &&
    hasCreditDataFetched(verifiedOrder ?? {});

  if (isVerifiedForRoute) {
    return <>{children}</>;
  }

  if (queryOrderId) {
    return (
      <Navigate
        to={`${ROUTES.knowYourScoreVerify}?orderId=${encodeURIComponent(queryOrderId)}`}
        replace
      />
    );
  }

  return (
    <Navigate
      to={readCreditOrderReturnPath()}
      replace
      state={{
        paymentErrorTitle: "Payment required",
        paymentError:
          "Payment is required to access your credit score result. Please complete payment first.",
      }}
    />
  );
};

export default KnowYourScorePaymentGuard;
