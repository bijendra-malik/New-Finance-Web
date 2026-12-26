import { useCallback, useEffect, useMemo, useState } from "react";
import {
  requestCustomerStatusOtp,
  verifyCustomerStatusOtp,
  type CustomerStatusResponse,
} from "../api/statusTracking";
import { useStatusOtpFlow, type StatusOtpErrors } from "../components/status/useStatusOtpFlow";
import {
  CUSTOMER_STATUS_SEND_ERROR,
  CUSTOMER_STATUS_VERIFY_ERROR,
  validateCustomerStatusDetails,
} from "../components/status/customerStatusFlow";
import { useAuth } from "../context/authContext";
import { accountFieldDefaults } from "../utils/accountProfile";
import { maskMobile } from "../utils/formatters";
import { onAuthCleared } from "../utils/sessionSignals";

export const useCustomerStatusCheck = () => {
  const { user } = useAuth();
  const accountDefaults = useMemo(() => accountFieldDefaults(), []);
  const [customerId, setCustomerId] = useState(() => (user?.customerId ?? "").trim().toUpperCase());
  const [panNumber, setPanNumber] = useState(() =>
    (user?.panNumber ?? accountDefaults.panNumber ?? "").trim().toUpperCase(),
  );
  const [mobile, setMobile] = useState(() => (user?.mobile ?? "").replace(/\D/g, "").slice(0, 10));

  const validateDetails = useCallback(
    (): StatusOtpErrors => validateCustomerStatusDetails({ customerId, panNumber, mobile }),
    [customerId, panNumber, mobile],
  );

  const {
    stage: flowStage,
    otp,
    setOtp,
    maskedMobile: otpMaskedMobile,
    errors,
    clearError,
    apiError,
    notice,
    busy,
    resending,
    result,
    requestOtp: requestFlowOtp,
    handleVerify: verifyOtp,
    changeDetails: editDetails,
    startOver: checkAgain,
    setErrors,
  } = useStatusOtpFlow<CustomerStatusResponse>({
    send: () =>
      requestCustomerStatusOtp({
        customerId: customerId.trim().toUpperCase(),
        panNumber: panNumber.trim().toUpperCase(),
        mobile,
      }),
    verify: async (code) => {
      const response = await verifyCustomerStatusOtp({ mobile, otp: code });
      return { success: response.success, message: response.message, data: response };
    },
    validate: validateDetails,
    maskSource: () => mobile,
    sendErrorMessage: CUSTOMER_STATUS_SEND_ERROR,
    verifyErrorMessage: CUSTOMER_STATUS_VERIFY_ERROR,
  });

  /** The locked-field screen validates before it asks the flow to send. */
  const requestOtp = useCallback(
    async (isResend = false): Promise<boolean> => {
      const next = validateDetails();
      setErrors(next);
      if (Object.keys(next).length > 0) return false;
      return requestFlowOtp(isResend);
    },
    [validateDetails, requestFlowOtp, setErrors],
  );

  const maskedMobile = useMemo(() => maskMobile(mobile), [mobile]);
  /** Anything the account could not supply, so the customer has to type it. */
  const missing = useMemo(
    () => ({ customerId: !customerId, panNumber: !panNumber, mobile: !mobile }),
    [customerId, panNumber, mobile],
  );
  const needsManualEntry = missing.customerId || missing.panNumber || missing.mobile;
  const stage = flowStage === "details" ? "verify" : flowStage;

  useEffect(
    () =>
      onAuthCleared(() => {
        setCustomerId("");
        setPanNumber("");
        setMobile("");
        checkAgain();
      }),
    [checkAgain],
  );

  return {
    customerId, panNumber, mobile, setCustomerId, setPanNumber, setMobile, maskedMobile, missing, needsManualEntry, stage, otp, setOtp, otpMaskedMobile, errors, clearError, apiError, notice, busy, resending, result, requestOtp, verifyOtp, editDetails, checkAgain,
  };
};

export default useCustomerStatusCheck;
