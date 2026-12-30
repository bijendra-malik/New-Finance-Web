import { useState } from "react";
import { structurePan, type BlockedNotice } from "./applicationModalHelpers";

interface UseApplicationModalStateArgs {
  openedAsLogin: boolean;
}

export const useApplicationModalState = ({ openedAsLogin }: UseApplicationModalStateArgs) => {
  const [mode, setMode] = useState<"signup" | "signin">(openedAsLogin ? "signin" : "signup");

  // ── Identity fields ────────────────────────────────────────────────────────
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [pan, __setPan] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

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

  // ── Step 2 — the OTP gate (POST /auth/personal-loan → POST /auth/verify-otp) ──
  const [detailsBusy, setDetailsBusy] = useState(false);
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

  const resetFields = () => {
    setFullName("");
    setMobile("");
    setEmail("");
    setDob("");
    __setPan("");
    setAadhaar("");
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

  return {
    mode,
    setMode,
    fullName,
    setFullName,
    mobile,
    setMobile,
    email,
    setEmail,
    dob,
    setDob,
    pan,
    setPan,
    aadhaar,
    setAadhaar,
    fieldErrors,
    setFieldErrors,
    sentMobile,
    setSentMobile,
    verifiedMobile,
    setVerifiedMobile,
    mobileOtp,
    setMobileOtp,
    mobileOtpBusy,
    setMobileOtpBusy,
    mobileOtpError,
    setMobileOtpError,
    mobileOtpNotice,
    setMobileOtpNotice,
    mobileVerified,
    mobileOtpSent,
    apiError,
    setApiError,
    detailsBusy,
    setDetailsBusy,
    step,
    setStep,
    signupStep,
    setSignupStep,
    otp,
    setOtp,
    otpError,
    setOtpError,
    otpBusy,
    setOtpBusy,
    resendNotice,
    setResendNotice,
    resending,
    setResending,
    pendingDashboard,
    setPendingDashboard,
    sessionWasSignedIn,
    setSessionWasSignedIn,
    alreadyRegistered,
    setAlreadyRegistered,
    blockedNotice,
    setBlockedNotice,
    resetFields,
    switchMode,
  };
};
