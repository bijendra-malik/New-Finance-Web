import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  requestFranchiseStatusOtp,
  verifyFranchiseStatusOtp,
  type FranchiseStatusLookupResponse,
} from "../../api/statusTracking";
import { clearCredentials, readCredentials, saveCredentials } from "../../utils/credentialStorage";
import { formatTimestamp, formatPAN, maskMobile } from "../../utils/formatters";
import { advanceOnEnter } from "../../utils/enterToNext";
import { onAuthCleared } from "../../utils/sessionSignals";
import { MOBILE_REGEX, PAN_REGEX } from "../../utils/validation";
import Button from "../ui/Button";
import { Field, TextField } from "../ui/FieldRenderer";
import OtpEntryPanel from "./OtpEntryPanel";
import StatusSummaryCard from "./StatusSummaryCard";
import { statusTone } from "./statusFormat";
import { useStatusOtpFlow } from "./useStatusOtpFlow";
import FranchiseIcon from "../ui/FranchiseIcon";
import { EMAIL_CONTACT } from "../../constants/companyContact";

const FranchiseStatusCheck = () => {
  const [stored] = useState(() => readCredentials("franchise-status"));
  const [mobile, setMobile] = useState(() => stored?.mobile ?? "");
  const [panNumber, setPanNumber] = useState(() => stored?.pan ?? "");

  const {
    stage,
    otp,
    setOtp,
    maskedMobile,
    errors,
    clearError,
    apiError,
    notice,
    busy,
    resending,
    result,
    requestOtp,
    handleDetailsSubmit,
    handleVerify,
    changeDetails,
    startOver: resetFlow,
  } = useStatusOtpFlow<FranchiseStatusLookupResponse>({
    send: async () => {
      const response = await requestFranchiseStatusOtp({
        mobile,
        panNumber: panNumber.trim().toUpperCase(),
      });
      if (response.success) {
        saveCredentials("franchise-status", { mobile, pan: panNumber.trim().toUpperCase() });
      }
      return response;
    },
    verify: async (code) => {
      const response = await verifyFranchiseStatusOtp({ mobile, otp: code });
      return { success: response.success, message: response.message, data: response };
    },
    validate: () => {
      const next: Record<string, string> = {};
      if (!MOBILE_REGEX.test(mobile)) next.mobile = "Enter a valid 10-digit mobile number";
      if (!PAN_REGEX.test(panNumber.trim().toUpperCase())) next.panNumber = "Enter a valid PAN number (e.g. ABCDE1234F)";
      return next;
    },
    maskSource: () => mobile,
    sendErrorMessage:
      "We could not send the OTP. Check the mobile number and PAN used in your application, then try again.",
    verifyErrorMessage: "We could not verify that OTP. Request a new one and try again.",
  });

  const startOver = () => {
    clearCredentials("franchise-status");
    setMobile("");
    setPanNumber("");
    resetFlow();
  };

  useEffect(
    () =>
      onAuthCleared(() => {
        setMobile("");
        setPanNumber("");
        resetFlow();
      }),
    [resetFlow],
  );

  const tone = statusTone(result?.franchiseStatus);
  const franchiseId = result?.franchise?.franchiseId?.trim() || result?.franchise?.franchiseeCode?.trim();

  if (stage === "result" && result) {
    const appliedOn = formatTimestamp(result.appliedAt);
    const updatedOn = formatTimestamp(result.updatedAt);
    const summaryItems = [
      ...(franchiseId ? [{ label: "Franchisee ID", value: franchiseId }] : []),
      {
        label: "Registered mobile",
        value: result.franchise?.mobileMasked || maskedMobile || maskMobile(mobile),
      },
      ...(appliedOn ? [{ label: "Applied on", value: appliedOn }] : []),
      ...(updatedOn ? [{ label: "Last updated", value: updatedOn }] : []),
    ];

    return (
      <section aria-live="polite" className="space-y-4">
        <StatusSummaryCard
          eyebrow="Application status"
          title={result.franchise?.name?.trim() || "Franchisee application"}
          tone={tone}
          items={summaryItems}
          message={result.message}
        />

        {result.canLogin ? (
          <p className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="mt-1 h-4 w-4 shrink-0"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span>Your Franchisee access is active. Sign in above with your Franchisee ID and registered mobile number.</span>
          </p>
        ) : (
          <p className="rounded-xl border border-(--border-subtle) bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">
            Portal sign-in opens once your application is approved. If your details need a correction, write to{" "}
            <a
              href={`mailto:${EMAIL_CONTACT}`}
              className="font-semibold text-(--brand-navy) underline-offset-4 hover:underline"
            >
              {EMAIL_CONTACT}
            </a>
            .
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" size="md" onClick={startOver}>
            Check another application
          </Button>
          <Link
            to="/franchise"
            className="inline-flex items-center gap-1.5 rounded text-[13px] font-bold text-(--brand-navy) underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/40"
          >
            Back to the franchise page →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section id="application-status" aria-labelledby="franchise-status-title" className="scroll-mt-28">
      <div className="flex items-start gap-3.5">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
          style={{ background: "linear-gradient(135deg,var(--brand-teal),var(--brand-navy))" }}
        >
          <FranchiseIcon name="search" filled className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h2 id="franchise-status-title" className="text-lg font-extrabold leading-tight tracking-tight text-slate-900 md:text-xl">
            Franchisee Application Status
          </h2>
          <p className="mt-1 text-[13px] leading-6 text-slate-500">
            Already applied? Track it here — no portal login needed.
          </p>
        </div>
      </div>

      <div className="mt-6">
        {stage === "details" ? (
          <form onSubmit={handleDetailsSubmit} onKeyDown={advanceOnEnter} noValidate className="space-y-5">
            <p className="rounded-xl border border-(--border-subtle) bg-slate-50 px-4 py-3 text-[13px] leading-6 text-slate-600">
              Enter the mobile number and PAN used in your franchise application. We will send an OTP to that mobile before showing the status.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="franchise-status-mobile" label="Registered mobile number" required error={errors.mobile}>
                <TextField
                  id="franchise-status-mobile"
                  value={mobile}
                  onChange={(value) => {
                    setMobile(value.replace(/\D/g, "").slice(0, 10));
                    clearError("mobile");
                  }}
                  placeholder="10-Digit Mobile Number"
                  error={errors.mobile}
                  maxLength={10}
                  inputMode="tel"
                />
              </Field>

              <Field id="franchise-status-pan" label="PAN number" required error={errors.panNumber}>
                <TextField
                  id="franchise-status-pan"
                  value={panNumber}
                  onChange={(value) => {
                    setPanNumber(formatPAN(value));
                    clearError("panNumber");
                  }}
                  placeholder="ABCDE1234F"
                  error={errors.panNumber}
                  maxLength={10}
                  extraCls="uppercase tracking-wider"
                />
              </Field>
            </div>

            {apiError && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">
                {apiError}
              </p>
            )}

            <Button type="submit" variant="gradient" size="lg" fullWidth loading={busy}>
              {busy ? "Sending OTP…" : "Send OTP"}
            </Button>
          </form>
        ) : (
          <OtpEntryPanel
            idPrefix="franchise-status"
            maskedMobile={maskedMobile}
            otp={otp}
            onOtpChange={(value) => {
              setOtp(value);
              clearError("otp");
            }}
            otpError={errors.otp}
            apiError={apiError}
            notice={notice}
            busy={busy}
            resending={resending}
            onVerify={handleVerify}
            onResend={() => void requestOtp(true)}
            onChangeDetails={changeDetails}
          />
        )}
      </div>
    </section>
  );
};

export default FranchiseStatusCheck;
