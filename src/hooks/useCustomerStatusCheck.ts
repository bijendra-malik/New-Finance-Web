import { useCallback, useEffect, useMemo, useState } from "react";
import {
  requestCustomerStatusOtp,
  verifyCustomerStatusOtp,
  type CustomerStatusResponse,
} from "../api/statusTracking";
import { useStatusOtpFlow, type StatusOtpErrors } from "../components/status/useStatusOtpFlow";
import { useAuth } from "../context/authContext";
import { accountFieldDefaults } from "../utils/accountProfile";
import { maskMobile } from "../utils/formatters";
import { onAuthCleared } from "../utils/sessionSignals";
import { MOBILE_REGEX, PAN_REGEX } from "../utils/validation";

export const useCustomerStatusCheck = () => {
  const { user } = useAuth();
  const accountDefaults = useMemo(() => accountFieldDefaults(), []);
  const [customerId, setCustomerId] = useState(() => (user?.customerId ?? "").trim().toUpperCase());
  const [panNumber, setPanNumber] = useState(() =>
    (user?.panNumber ?? accountDefaults.panNumber ?? "").trim().toUpperCase(),
  );
  const [mobile, setMobile] = useState(() => (user?.mobile ?? "").replace(/\D/g, "").slice(0, 10));

  const validateDetails = useCallback((): StatusOtpErrors => {
    const next: StatusOtpErrors = {};
    const id = customerId.trim().toUpperCase();
    const pan = panNumber.trim().toUpperCase();
    // No format check on the customer ID: the ID scheme is not final yet.
    if (!id) next.customerId = "Enter your customer ID";
    if (!PAN_REGEX.test(pan)) next.panNumber = "Enter a valid PAN number";
    if (!MOBILE_REGEX.test(mobile)) next.mobile = "Enter your registered 10-digit mobile number";
    return next;
  }, [customerId, panNumber, mobile]);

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
    sendErrorMessage:
      "We could not send the OTP. Check the customer ID, PAN and mobile number, then try again.",
    verifyErrorMessage: "We could not verify that OTP. Request a new one and try again.",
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
