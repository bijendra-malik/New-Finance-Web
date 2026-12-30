import type { AuthActionResponse } from "../../api/auth";
import {
  AADHAAR_REGEX,
  EMAIL_REGEX,
  MOBILE_REGEX,
  NAME_REGEX,
  PAN_REGEX,
  isAtLeastAge,
  isAtMostAge,
} from "../../utils/validation";

const ALREADY_REGISTERED_SIGNALS = new Set([
  "mobile already exists",
  "mobile already registered",
  "already registered",
  "mobile number already registered",
]);

export interface BlockedNotice {
  kind: "rejected" | "cooldown";
  title: string;
  body: string;
  detail?: string;
}

export interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
  activeProduct?: { id: string } | null;
}

export const formatDay = (date: Date): string =>
  date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export const alreadyAppliedError = (
  err: unknown,
): { message: string; availableAt?: string } | null => {
  const response = (
    err as {
      response?: { status?: number; data?: { message?: string; retryAfter?: { availableAt?: string } } };
    }
  )?.response;
  const message = response?.data?.message;
  if (typeof message !== "string" || !message.trim()) return null;
  const isCooldown =
    response?.status === 409 || /already applied|already submitted/i.test(message);
  if (!isCooldown) return null;
  return { message: message.trim(), availableAt: response?.data?.retryAfter?.availableAt };
};

export const nameProblem = (fullName: string): string => {
  const name = fullName.trim();
  if (!name) return "Full name is required";
  if (!NAME_REGEX.test(name)) return "Enter a valid full name";
  return "";
};

export const dobProblem = (dob: string): string => {
  if (!dob) return "Date of birth is required";
  if (!isAtLeastAge(dob, 18)) return "You must be at least 18 years old to apply for a loan";
  if (!isAtMostAge(dob, 65)) return "Applicants must be 65 years old or younger";
  return "";
};

export const panProblem = (pan: string): string => {
  if (!pan.trim()) return "PAN is required";
  if (!PAN_REGEX.test(pan)) return "Enter a valid PAN, e.g. ABCDE1234F";
  return "";
};

export const aadhaarProblem = (aadhaar: string): string => {
  if (!aadhaar) return "Aadhaar number is required";
  if (!AADHAAR_REGEX.test(aadhaar)) return "Enter a valid 12-digit Aadhaar number";
  return "";
};

export const mobileProblem = (mobile: string): string =>
  MOBILE_REGEX.test(mobile) ? "" : "Enter a valid 10-digit mobile number";

export interface DetailsFormValues {
  mobile: string;
  isLoginMode: boolean;
  fullName: string;
  email: string;
  emailVerified: boolean;
  emailOtpUnavailable: boolean;
  dob: string;
  pan: string;
  panVerified: boolean;
  continent: string;
  country: string;
  state: string;
  aadhaar: string;
  aadhaarVerified: boolean;
}

export const validateDetailsForm = (values: DetailsFormValues): Record<string, string> => {
  const e: Record<string, string> = {};
  const mobileIssue = mobileProblem(values.mobile);
  if (mobileIssue) e.mobile = mobileIssue;
  if (values.isLoginMode) return e;

  const nameIssue = nameProblem(values.fullName);
  if (nameIssue) e.fullName = nameIssue;

  if (!EMAIL_REGEX.test(values.email)) e.email = "Enter a valid email address";
  else if (!values.emailVerified && !values.emailOtpUnavailable)
    e.email = "Verify your email with the OTP sent to it";

  const dobIssue = dobProblem(values.dob);
  if (dobIssue) e.dob = dobIssue;

  const panIssue = panProblem(values.pan);
  if (panIssue) e.pan = panIssue;
  else if (!values.panVerified) e.pan = "Verify your PAN to continue";

  if (!values.continent) e.continent = "Select a continent";
  if (!values.country) e.country = "Select a country";
  if (!values.state) e.state = "Select a state";

  const aadhaarIssue = aadhaarProblem(values.aadhaar);
  if (aadhaarIssue) e.aadhaar = aadhaarIssue;
  else if (!values.aadhaarVerified) e.aadhaar = "Verify your Aadhaar to continue";

  return e;
};

export const structurePan = (value: string): string => {
  const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
  let structured = "";
  for (const c of clean) {
    const pos = structured.length;
    if (pos < 5 && /[A-Z]/.test(c)) structured += c;
    else if (pos >= 5 && pos < 9 && /[0-9]/.test(c)) structured += c;
    else if (pos === 9 && /[A-Z]/.test(c)) structured += c;
  }
  return structured;
};

export const isValidOtpCode = (code: string): boolean => /^\d{6}$/.test(code);

export const formatAvailableAt = (value?: string): string => {
  if (!value) return "";
  const ms = Date.parse(value);
  return Number.isNaN(ms) ? "" : formatDay(new Date(ms));
};

export const noticeForBlockedApplication = (
  productName: string,
  rejected: boolean,
  availableAt?: string,
  message?: string,
): BlockedNotice => {
  const from = formatAvailableAt(availableAt);
  if (rejected) {
    return {
      kind: "rejected",
      title: "Your earlier application was not eligible",
      body: `Our review of your earlier ${productName} application found it was not eligible for a loan.${from ? ` A new application can be filed from ${from}.` : " A new application is not open yet."
        }`,
      detail:
        "A stronger credit score, or clearing existing dues, can change the outcome. Another product may still suit your profile today.",
    };
  }
  return {
    kind: "cooldown",
    title: "You have already applied",
    body: `${message?.trim() || `You have already applied for ${productName}.`}${from ? ` A new application can be filed from ${from}.` : ""
      }`,
    detail: "You can follow the application you have already submitted from My Applications.",
  };
};

export const isAlreadyRegisteredResponse = (response: AuthActionResponse): boolean => {
  if (response.success) return false;
  const message = typeof response.message === "string" ? response.message.trim().toLowerCase() : "";
  if (ALREADY_REGISTERED_SIGNALS.has(message)) return true;
  if (message.includes("already")) {
    if (
      message.includes("mobile") ||
      message.includes("number") ||
      message.includes("registered") ||
      message.includes("exist")
    ) {
      return true;
    }
  }
  return false;
};
