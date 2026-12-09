import { useState } from "react";
import { getApiErrorMessage } from "../../utils/apiError";

export type StatusOtpStage = "details" | "otp" | "result";

export type StatusOtpErrors = Record<string, string | undefined>;

export interface StatusOtpSendResult {
  success: boolean;
  message?: string;
  mobileMasked?: string;
}

export interface StatusOtpVerifyResult<TResult> extends StatusOtpSendResult {
  data: TResult;
}

export const maskMobile = (mobile: string) =>
  mobile.length === 10 ? `${mobile.slice(0, 2)}******${mobile.slice(-2)}` : mobile;

interface StatusOtpFlowOptions<TResult> {
  send: (isResend: boolean) => Promise<StatusOtpSendResult>;
  verify: (otp: string) => Promise<StatusOtpVerifyResult<TResult>>;
  validate: () => StatusOtpErrors;
  maskSource: () => string;
  sendErrorMessage: string;
  verifyErrorMessage: string;
  onDetailsAccepted?: () => void;
  onSent?: () => void;
  onChangeDetails?: () => void;
  onStartOver?: () => void;
}

export const useStatusOtpFlow = <TResult,>({
  send,
  verify,
  validate,
  maskSource,
  sendErrorMessage,
  verifyErrorMessage,
  onDetailsAccepted,
  onSent,
  onChangeDetails,
  onStartOver,
}: StatusOtpFlowOptions<TResult>) => {
  const [stage, setStage] = useState<StatusOtpStage>("details");
  const [otp, setOtp] = useState("");
  const [maskedMobile, setMaskedMobile] = useState("");
  const [errors, setErrors] = useState<StatusOtpErrors>({});
  const [apiError, setApiError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [resending, setResending] = useState(false);
  const [result, setResult] = useState<TResult | null>(null);

  const clearError = (key: string) => setErrors((previous) => ({ ...previous, [key]: undefined }));

  const requestOtp = async (isResend = false) => {
    const setPending = isResend ? setResending : setBusy;
    setPending(true);
    setApiError("");
    setNotice("");
    try {
      const response = await send(isResend);
      if (!response.success) {
        setApiError(response.message || "We could not send the OTP for those details. Check them and try again.");
        return;
      }
      if (!isResend) onSent?.();
      setMaskedMobile(response.mobileMasked?.trim() || maskMobile(maskSource()));
      setOtp("");
      setStage("otp");
      if (isResend) setNotice(response.message || "A new OTP has been sent.");
    } catch (error) {
      setApiError(getApiErrorMessage(error, sendErrorMessage));
    } finally {
      setPending(false);
    }
  };

  const handleDetailsSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onDetailsAccepted?.();
    void requestOtp(false);
  };

  const handleVerify = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setErrors((previous) => ({ ...previous, otp: "Enter the 6-digit OTP sent to your mobile" }));
      return;
    }
    setBusy(true);
    setApiError("");
    setNotice("");
    try {
      const response = await verify(otp);
      if (!response.success) {
        setApiError(response.message || "The OTP was not accepted. Check it and try again.");
        return;
      }
      setResult(response.data);
      setStage("result");
    } catch (error) {
      setApiError(getApiErrorMessage(error, verifyErrorMessage));
    } finally {
      setBusy(false);
    }
  };

  const changeDetails = () => {
    setStage("details");
    setOtp("");
    setApiError("");
    setNotice("");
    setErrors({});
    onChangeDetails?.();
  };

  /** Clears every flow field. Callers reset their own form fields too. */
  const startOver = () => {
    setStage("details");
    setOtp("");
    setMaskedMobile("");
    setResult(null);
    setApiError("");
    setNotice("");
    setErrors({});
    onStartOver?.();
  };

  return {
    stage,
    setStage,
    otp,
    setOtp,
    maskedMobile,
    setMaskedMobile,
    errors,
    setErrors,
    clearError,
    apiError,
    setApiError,
    notice,
    setNotice,
    busy,
    resending,
    result,
    setResult,
    requestOtp,
    handleDetailsSubmit,
    handleVerify,
    changeDetails,
    startOver,
  };
};
