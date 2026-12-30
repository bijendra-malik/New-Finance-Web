import { useEffect, useState } from "react";
import type { SyntheticEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  AADHAAR_REGEX,
  MOBILE_REGEX,
  NAME_REGEX,
  PAN_REGEX,
  isAtLeastAge,
  isAtMostAge,
} from "../../utils/validation";
import { useSetApplicantPrefill } from "../../context/applicantPrefillContext";
import { useAuth } from "../../context/authContext";
import {
  requestLoanApplyOTP,
  requestLoginOTP,
  verifyLoginOTP,
  verifyOTP,
  type AuthActionResponse,
} from "../../api/auth";
import { verifyPan } from "../../api/kyc";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useCaptcha } from "../../hooks/useCaptcha";
import { useEmailOtp } from "../../hooks/useEmailOtp";
import { useLocationMasters } from "../../hooks/useLocationMasters";
import { getApiErrorMessage } from "../../utils/apiError";
import { loanKeyFor } from "../../constants/loanSlugs";
import { loanLabelFor, loanRouteFor } from "../../constants/routes";
import { markApplySessionPending } from "../../utils/applySession";
import {
  clearPendingCreditScoreDraft,
  readPendingCreditScoreDraft,
  readSubmittedApplication,
  remainingCreditScoreWindow,
} from "../../utils/applicationFlowState";
import {
  alreadyAppliedError,
  isAlreadyRegisteredResponse,
  isValidOtpCode,
  noticeForBlockedApplication,
  structurePan,
  validateDetailsForm,
  type ApplicationModalProps,
  type BlockedNotice,
} from "./applicationModalHelpers";

export const useApplicationModalForm = ({
  isOpen,
  onClose,
  productName = "",
  activeProduct,
}: ApplicationModalProps) => {
  const navigate = useNavigate();
  const setApplicantPrefill = useSetApplicantPrefill();
  const { login, isLoggedIn, user } = useAuth();
  const captcha = useCaptcha();

  const openedAsLogin = productName.trim().toLowerCase() === "log In";
  const [mode, setMode] = useState<"signup" | "signin">(openedAsLogin ? "signin" : "signup");

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [pan, __setPan] = useState("");
  const [continent, setContinent] = useState("");
  const [country, setCountry] = useState("");
  const [stateName, setStateName] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [panVerification, setPanVerification] = useState<{
    token: string;
    name: string;
    pan: string;
    dob: string;
  } | null>(null);
  const [panVerifyBusy, setPanVerifyBusy] = useState(false);
  const [verifiedAadhaar, setVerifiedAadhaar] = useState("");
  const panVerified =
    panVerification !== null &&
    panVerification.pan === pan &&
    panVerification.name === fullName.trim().toUpperCase() &&
    panVerification.dob === dob;
  const aadhaarVerified = verifiedAadhaar !== "" && verifiedAadhaar === aadhaar;
  const {
    continents: continentOptions,
    countries: countryOptions,
    states: stateOptions,
    continentsLoading,
    countriesLoading,
    statesLoading,
  } = useLocationMasters(continent, country);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const {
    cleanEmail,
    verified: emailVerified,
    sent: emailOtpSent,
    unavailable: emailOtpUnavailable,
    code: emailOtp,
    setCode: setEmailOtp,
    busy: emailOtpBusy,
    error: emailOtpError,
    setError: setEmailOtpError,
    notice: emailOtpNotice,
    send: handleSendEmailOtp,
    verify: verifyEmailCode,
    reset: resetEmailOtp,
  } = useEmailOtp({ email, fullName });
  const [sentMobile, setSentMobile] = useState("");
  const [verifiedMobile, setVerifiedMobile] = useState("");
  const [mobileOtp, setMobileOtp] = useState("");
  const [mobileOtpBusy, setMobileOtpBusy] = useState<"" | "send" | "verify">("");
  const [mobileOtpError, setMobileOtpError] = useState("");
  const [mobileOtpNotice, setMobileOtpNotice] = useState("");
  const mobileVerified = verifiedMobile !== "" && verifiedMobile === mobile;
  const mobileOtpSent = !mobileVerified && sentMobile !== "" && sentMobile === mobile;

  const setPan = function (v: string) {
    __setPan(structurePan(v));
    setFieldErrors((p) => ({ ...p, pan: "" }));
  };

  // ── Step 1 — Save eligibility details → eligibility test ────────────────────
  const [apiError, setApiError] = useState("");

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setFieldErrors((p) => ({ ...p, email: "" }));
    resetEmailOtp();
  };

  const handleMobileChange = (value: string) => {
    setMobile(value.replace(/\D/g, "").slice(0, 10));
    setFieldErrors((p) => ({ ...p, mobile: "" }));
    setMobileOtp("");
    setMobileOtpError("");
    setMobileOtpNotice("");
  };

  const selectContinent = (name: string) => {
    setContinent(name);
    setCountry("");
    setStateName("");
    setFieldErrors((p) => ({ ...p, continent: "", country: "", state: "" }));
  };

  const selectCountry = (name: string) => {
    setCountry(name);
    setStateName("");
    setFieldErrors((p) => ({ ...p, country: "", state: "" }));
  };

  const selectState = (name: string) => {
    setStateName(name);
    setFieldErrors((p) => ({ ...p, state: "" }));
  };

  const handleAadhaarChange = (value: string) => {
    setAadhaar(value.replace(/\D/g, "").slice(0, 12));
    setFieldErrors((p) => ({ ...p, aadhaar: "" }));
  };

  const handleVerifyPan = async () => {
    if (panVerifyBusy) return;
    const name = fullName.trim().toUpperCase();
    const problems: Record<string, string> = {};
    if (!name) problems.fullName = "Full name is required";
    else if (!NAME_REGEX.test(fullName.trim())) problems.fullName = "Enter a valid full name";
    if (!dob) problems.dob = "Date of birth is required";
    else if (!isAtLeastAge(dob, 18)) problems.dob = "You must be at least 18 years old to apply for a loan";
    else if (!isAtMostAge(dob, 65)) problems.dob = "Applicants must be 65 years old or younger";
    if (!pan.trim()) problems.pan = "PAN is required";
    else if (!PAN_REGEX.test(pan)) problems.pan = "Enter a valid PAN, e.g. ABCDE1234F";
    if (Object.keys(problems).length > 0) {
      setFieldErrors((p) => ({ ...p, ...problems }));
      return;
    }

    setPanVerifyBusy(true);
    setFieldErrors((p) => ({ ...p, pan: "" }));
    try {
      const response = await verifyPan({ name, panNumber: pan, dob, consent: true });
      if (!response.success || !response.verificationToken) {
        const message = response.message || "PAN verification failed. Check your name, PAN and date of birth.";
        setFieldErrors((p) => ({
          ...p,
          pan: /provider request failed/i.test(message)
            ? "We could not verify this PAN. Check your name, PAN and date of birth."
            : message,
        }));
        return;
      }
      setPanVerification({ token: response.verificationToken, name, pan, dob });
      setFieldErrors((p) => ({ ...p, pan: "" }));
    } catch (err) {
      const message = getApiErrorMessage(err, "We could not verify PAN just now. Please try again.");
      setFieldErrors((p) => ({
        ...p,
        pan: /provider request failed/i.test(message)
          ? "We could not verify this PAN. Check your name, PAN and date of birth."
          : message,
      }));
    } finally {
      setPanVerifyBusy(false);
    }
  };

  const handleVerifyAadhaar = () => {
    if (!aadhaar) {
      setFieldErrors((p) => ({ ...p, aadhaar: "Aadhaar number is required" }));
      return;
    }
    if (!AADHAAR_REGEX.test(aadhaar)) {
      setFieldErrors((p) => ({ ...p, aadhaar: "Enter a valid 12-digit Aadhaar number" }));
      return;
    }
    setVerifiedAadhaar(aadhaar);
    setFieldErrors((p) => ({ ...p, aadhaar: "" }));
  };

  const handleVerifyEmailOtp = () =>
    verifyEmailCode(() => setFieldErrors((p) => ({ ...p, email: "" })));

  const [detailsBusy, setDetailsBusy] = useState(false);

  // ── Step 2 — the OTP gate (POST /auth/personal-loan → POST /auth/verify-otp) ──
  const [step, setStep] = useState<"details" | "otp">("details");
  const [signupStep, setSignupStep] = useState<1 | 2 | 3>(1);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpBusy, setOtpBusy] = useState(false);
  const [resendNotice, setResendNotice] = useState("");
  const [resending, setResending] = useState(false);
  const [pendingDashboard, setPendingDashboard] = useState("");
  const [sessionWasSignedIn, setSessionWasSignedIn] = useState(true);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [blockedNotice, setBlockedNotice] = useState<BlockedNotice | null>(null);

  const resetAll = () => {
    setFullName("");
    setMobile("");
    setEmail("");
    setDob("");
    __setPan("");
    setContinent("");
    setCountry("");
    setStateName("");
    setAadhaar("");
    setPanVerification(null);
    setPanVerifyBusy(false);
    setVerifiedAadhaar("");
    setSignupStep(1);
    setFieldErrors({});
    setApiError("");
    setDetailsBusy(false);
    setStep("details");
    setOtp("");
    setOtpError("");
    setOtpBusy(false);
    setResendNotice("");
    setResending(false);
    setAlreadyRegistered(false);
    setBlockedNotice(null);
    setPendingDashboard("");
    setSessionWasSignedIn(true);
    setMode(openedAsLogin ? "signin" : "signup");
    setSentMobile("");
    setVerifiedMobile("");
    setMobileOtp("");
    setMobileOtpError("");
    setMobileOtpNotice("");
    captcha.reset();
  };

  const handleClose = () => {
    resetAll();
    onClose();
  };

  const switchMode = (next: "signup" | "signin") => {
    if (next === mode) return;
    setMode(next);
    setStep("details");
    setSignupStep(1);
    setOtp("");
    setOtpError("");
    setResendNotice("");
    setApiError("");
    setFieldErrors({});
    setAlreadyRegistered(false);
    setBlockedNotice(null);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      handleClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  });

  useBodyScrollLock(isOpen);

  const productKey = activeProduct?.id ?? productName;
  const loanKey = loanKeyFor(productKey);
  const isLoginMode = mode === "signin";

  // ── Validate eligibility fields ───────────────────────────────────────────

  const validateDetails = () => {
    const e = validateDetailsForm({
      mobile,
      isLoginMode,
      fullName,
      email,
      emailVerified,
      emailOtpUnavailable,
      dob,
      pan,
      panVerified,
      continent,
      country,
      state: stateName,
      aadhaar,
      aadhaarVerified,
    });
    setFieldErrors(e);
    return Object.keys(e).length === 0;
  };

  const openApplicationForm = (dashboardPath: string) => {
    setApplicantPrefill?.({
      identity: {
        fullName: fullName.trim(),
        mobile,
        email: email.trim(),
        dob,
        panNumber: pan,
      },
      note: "Your details are carried into the application form. You can review them there.",
      authoritative: false,
    });
    resetAll();
    onClose();
    navigate(dashboardPath);
  };

  const applyIdentity = () => ({
    name: fullName.trim(),
    mobile,
    email: email.trim(),
    dob,
    panNumber: pan,
    continent,
    country,
    ...(panVerified && panVerification ? { panVerificationToken: panVerification.token } : {}),
  });

  /** Asks for the OTP: apply registers the product (POST /auth/{loanKey}),
     * sign-in hits POST /auth/login/request-otp. A resend uses the same call. */
  const requestOtp = (): Promise<AuthActionResponse> => {
    if (!loanKey) {
      return Promise.reject(new Error("This product cannot be applied for yet."));
    }
    if (isLoginMode) return requestLoginOTP({ mobile });
    return requestLoanApplyOTP(loanKey, applyIdentity());
  };

  const markOtpSent = (dashboardPath: string, inline: boolean) => {
    setPendingDashboard(dashboardPath);
    setOtp("");
    setOtpError("");
    setResendNotice("");
    if (inline) {
      setSentMobile(mobile);
      setMobileOtp("");
      setMobileOtpNotice(`OTP sent to +91 ${mobile}.`);
    } else {
      setStep("otp");
    }
  };

  const sendOtpCode = async (inline: boolean, withCaptcha = true) => {
    setApiError("");
    if (inline) setMobileOtpError("");

    const dashboardPath = loanRouteFor(productKey)?.dashboard;
    if (!dashboardPath || !loanKey) {
      const message = "Application form is not available for this product yet.";
      if (inline) setMobileOtpError(message);
      else setApiError(message);
      return;
    }

    setSessionWasSignedIn(isLoggedIn);
    if (inline) setMobileOtpBusy("send");
    else setDetailsBusy(true);
    try {
      if (withCaptcha) {
        const captchaProblem = await captcha.verify();
        if (captchaProblem) {
          if (inline) setMobileOtpError(captchaProblem);
          else setApiError(captchaProblem);
          return;
        }
      }
      const response = await requestOtp();
      if (!response.success) {
        if (isAlreadyRegisteredResponse(response)) {
          switchMode("signin");
          try {
            const loginOtp = await requestLoginOTP({ mobile });
            if (!loginOtp.success) {
              const message =
                loginOtp.message || "We could not send the OTP just now. Please try again.";
              if (inline) setMobileOtpError(message);
              else setApiError(message);
              return;
            }
            setAlreadyRegistered(true);
            markOtpSent(dashboardPath, false);
          } catch (loginError) {
            const message = getApiErrorMessage(
              loginError,
              "We could not send the OTP just now. Please try again.",
            );
            if (inline) setMobileOtpError(message);
            else setApiError(message);
          }
          return;
        }
        const message = response.message || "We could not send the OTP just now. Please try again.";
        if (inline) setMobileOtpError(message);
        else setApiError(message);
        return;
      }
      markOtpSent(dashboardPath, inline);
    } catch (err) {
      const blocked = alreadyAppliedError(err);
      if (blocked) {
        const record = readSubmittedApplication(user?._id ?? mobile, loanKey);
        if (inline) setMobileOtpError("");
        else setApiError("");
        setBlockedNotice(
          noticeForBlockedApplication(
            productName,
            record?.outcome === "rejected",
            blocked.availableAt,
            blocked.message,
          ),
        );
        return;
      }
      const message = getApiErrorMessage(err, "We could not send the OTP just now. Please try again.");
      if (inline) setMobileOtpError(message);
      else setApiError(message);
    } finally {
      if (inline) setMobileOtpBusy("");
      else setDetailsBusy(false);
    }
  };

  /** Step 1 — save the details and send the apply-flow OTP. */
  const handleDetailsSubmit = async (e: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault();
    if (!validateDetails()) return;
    if (!isLoginMode && mobileOtpSent) {
      await handleVerifyMobileOtp();
      return;
    }
    if (mobileOtpSent) {
      setStep("otp");
      return;
    }
    await sendOtpCode(false);
  };

  const handleLoginCaptchaVerified = async () => {
    if (!isLoginMode || detailsBusy || step === "otp") return;
    if (!validateDetails()) return;
    if (mobileOtpSent) {
      setStep("otp");
      return;
    }
    await sendOtpCode(false, false);
  };

  const sendMobileOtpCode = async () => {
    setMobileOtpBusy("send");
    setMobileOtpError("");
    setMobileOtpNotice("");
    const newNumberNotice =
      "This number is not registered yet.";
    try {
      if (isLoginMode) {
        await sendOtpCode(true, false);
        return;
      }
      const response = await requestLoginOTP({ mobile });
      if (response.success) {
        switchMode("signin");
        setAlreadyRegistered(true);
        setSessionWasSignedIn(isLoggedIn);
        markOtpSent(loanRouteFor(productKey)?.dashboard ?? "", false);
        return;
      }
      setMobileOtpNotice(newNumberNotice);
    } catch (err) {
      const message = getApiErrorMessage(
        err,
        "We could not check this number just now. Please try again.",
      );
      if (/not\s+(found|registered|exist)|does not exist|no user|unregistered/i.test(message)) {
        setMobileOtpNotice(newNumberNotice);
      } else {
        setMobileOtpError(message);
      }
    } finally {
      setMobileOtpBusy("");
    }
  };

  const handleSendMobileOtp = async () => {
    if (!MOBILE_REGEX.test(mobile)) {
      setMobileOtpError("Enter a valid 10-digit mobile number first");
      return;
    }
    if (!isLoginMode) {
      await sendOtpCode(true);
      return;
    }
    await sendMobileOtpCode();
  };

  const verifyMobileCode = async (code: string, setError: (message: string) => void) => {
    if (!loanKey) {
      setError("Please start sign-in from the loan product you want to apply for.");
      return;
    }
    try {
      const response = isLoginMode
        ? await verifyLoginOTP(loanKey, { mobile, otp: code })
        : await verifyOTP({ mobile, otp: code });
      if (!response.success || !response.token || !response.user) {
        setError("The verification response was incomplete. Check the code and try again.");
        return;
      }
      login(response.token, response.user);
      setVerifiedMobile(mobile);
      if (isLoginMode) {
        const pendingDraft = readPendingCreditScoreDraft(response.user._id);
        if (pendingDraft) {
          if (remainingCreditScoreWindow(pendingDraft.createdAt).expired) {
            clearPendingCreditScoreDraft();
          } else {
            resetAll();
            onClose();
            const draftDashboard = loanRouteFor(pendingDraft.loanKey)?.dashboard;
            navigate(draftDashboard ?? "/credit-score", {
              state: draftDashboard
                ? undefined
                : {
                  product: loanLabelFor(pendingDraft.loanKey) ?? pendingDraft.loanKey,
                  requestedProduct: productName,
                },
            });
            return;
          }
        }
        resetAll();
        onClose();
        navigate(pendingDashboard);
        return;
      }
      if (!sessionWasSignedIn) markApplySessionPending();
      openApplicationForm(pendingDashboard);
    } catch (err) {
      const blocked = alreadyAppliedError(err);
      if (blocked) {
        const record = loanKey ? readSubmittedApplication(user?._id ?? mobile, loanKey) : null;
        setError("");
        setBlockedNotice(
          noticeForBlockedApplication(
            productName,
            record?.outcome === "rejected",
            blocked.availableAt,
            blocked.message,
          ),
        );
        return;
      }
      setError(getApiErrorMessage(err, "Invalid OTP. Please try again."));
    }
  };

  /** Step 2 — the verify screen's submit. */
  const handleOtpVerify = async (e: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault();
    const code = otp.trim();
    if (!code) {
      setOtpError("Please enter the OTP");
      return;
    }
    if (!isValidOtpCode(code)) {
      setOtpError("Enter a valid OTP");
      return;
    }
    setOtpBusy(true);
    setOtpError("");
    await verifyMobileCode(code, setOtpError);
    setOtpBusy(false);
  };

  const handleVerifyMobileOtp = async () => {
    const code = mobileOtp.replace(/\D/g, "");
    if (!isValidOtpCode(code)) {
      setMobileOtpError("Enter the OTP sent to your mobile");
      return;
    }
    setMobileOtpBusy("verify");
    setMobileOtpError("");
    setMobileOtpNotice("");
    await verifyMobileCode(code, setMobileOtpError);
    setMobileOtpBusy("");
  };

  const handleOtpResend = async () => {
    if (!loanKey) {
      setOtpError("Could not resend the OTP. Please try again.");
      return;
    }
    setResending(true);
    setOtpError("");
    setResendNotice("");
    try {
      const response = await requestOtp();
      if (!response.success) {
        setOtpError(response.message || "Could not resend the OTP. Please try again.");
        return;
      }
      setResendNotice("OTP resent successfully!");
    } catch (err) {
      setOtpError(getApiErrorMessage(err, "Could not resend the OTP. Please try again."));
    } finally {
      setResending(false);
    }
  };

  return {
    navigate,
    productName,
    loanKey,
    mode,
    isLoginMode,
    step,
    fullName,
    setFullName,
    mobile,
    handleMobileChange,
    email,
    handleEmailChange,
    dob,
    setDob,
    pan,
    setPan,
    cleanEmail,
    continent,
    selectContinent,
    country,
    selectCountry,
    stateName,
    selectState,
    aadhaar,
    handleAadhaarChange,
    panVerified,
    panVerifyBusy,
    aadhaarVerified,
    handleVerifyPan,
    handleVerifyAadhaar,
    signupStep,
    setSignupStep,
    continentOptions,
    continentsLoading,
    countryOptions,
    countriesLoading,
    stateOptions,
    statesLoading,
    fieldErrors,
    setFieldErrors,
    emailVerified,
    emailOtp,
    setEmailOtp,
    emailOtpBusy,
    emailOtpError,
    setEmailOtpError,
    emailOtpNotice,
    emailOtpSent,
    handleSendEmailOtp,
    handleVerifyEmailOtp,
    mobileVerified,
    mobileOtp,
    setMobileOtp,
    mobileOtpBusy,
    mobileOtpError,
    setMobileOtpError,
    mobileOtpNotice,
    setMobileOtpNotice,
    mobileOtpSent,
    handleSendMobileOtp,
    handleVerifyMobileOtp,
    apiError,
    blockedNotice,
    setBlockedNotice,
    alreadyRegistered,
    detailsBusy,
    handleDetailsSubmit,
    handleLoginCaptchaVerified,
    otp,
    setOtp,
    otpError,
    setOtpError,
    otpBusy,
    resendNotice,
    setResendNotice,
    resending,
    handleOtpVerify,
    handleOtpResend,
    captcha,
    handleClose,
    switchMode,
    setStep,
  };
};

export type ApplicationModalForm = ReturnType<typeof useApplicationModalForm>;
