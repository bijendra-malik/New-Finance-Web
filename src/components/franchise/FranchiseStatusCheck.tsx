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
import OtpEntryPanel from "../status/OtpEntryPanel";
import { statusTone } from "../status/statusFormat";
import { useStatusOtpFlow } from "../status/useStatusOtpFlow";
import FranchiseIcon from "./FranchiseIcon";
import { FRANCHISE_EMAIL } from "./franchiseData";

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

  return (
    <section
      id="application-status"
      aria-labelledby="franchise-status-title"
      className="mt-6 scroll-mt-28 rounded-2xl p-6 md:p-8"
      style={{ border: "1px solid rgba(6,106,156,0.12)", boxShadow: "0 2px 16px rgba(6,106,156,0.08)" }}
    >
      <div className="flex items-center gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
          style={{ background: "linear-gradient(135deg,var(--brand-teal),var(--brand-navy))" }}
        >
          <FranchiseIcon name="search" filled className="h-5 w-5" />
        </span>
        <div>
          <h2 id="franchise-status-title" className="text-xl font-bold text-slate-800">
            Franchisee Application Status
          </h2>
          <p className="text-[12.5px] text-slate-500">
            Already applied? Track it here — no portal login needed.
          </p>
        </div>
      </div>

      {stage === "result" && result ? (
        <div aria-live="polite" className="mt-5 space-y-4">
          <div className="rounded-xl border border-(--brand-teal)/25 bg-(--brand-teal)/5 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Application status</p>
                <h3 className="mt-1 text-xl font-extrabold text-(--brand-navy)">
                  {result.franchise?.name?.trim() || "Franchisee application"}
                </h3>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${tone.className}`}>{tone.label}</span>
            </div>

            <dl className="mt-4 grid gap-x-6 gap-y-2 border-t border-slate-200/70 pt-3 text-sm sm:grid-cols-2">
              {franchiseId && (
                <div className="flex justify-between gap-4 sm:block">
                  <dt className="text-slate-500">Franchisee ID</dt>
                  <dd className="font-semibold text-slate-700">{franchiseId}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4 sm:block">
                <dt className="text-slate-500">Registered mobile</dt>
                <dd className="font-semibold text-slate-700">
                  {result.franchise?.mobileMasked || maskedMobile || maskMobile(mobile)}
                </dd>
              </div>
              {formatTimestamp(result.appliedAt) && (
                <div className="flex justify-between gap-4 sm:block">
                  <dt className="text-slate-500">Applied on</dt>
                  <dd className="font-semibold text-slate-700">{formatTimestamp(result.appliedAt)}</dd>
                </div>
              )}
              {formatTimestamp(result.updatedAt) && (
                <div className="flex justify-between gap-4 sm:block">
                  <dt className="text-slate-500">Last updated</dt>
                  <dd className="font-semibold text-slate-700">{formatTimestamp(result.updatedAt)}</dd>
                </div>
              )}
            </dl>

            {result.message && <p className="mt-3 text-sm leading-6 text-slate-600">{result.message}</p>}
          </div>

          {result.canLogin ? (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800">
              Your Franchisee access is active. Sign in above with your Franchisee ID and registered mobile number.
            </p>
          ) : (
            <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">
              Portal sign-in opens once your application is approved. If your details need a correction,
              write to{" "}
              <a href={`mailto:${FRANCHISE_EMAIL}`} className="font-semibold text-(--brand-navy) hover:underline">
                {FRANCHISE_EMAIL}
              </a>
              .
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="md" onClick={startOver}>
              Check another application
            </Button>
            <Link to="/franchise" className="text-[12.5px] font-semibold text-(--brand-navy) hover:underline">
              Back to the franchise page →
            </Link>
          </div>
        </div>
      ) : stage === "details" ? (
        <form onSubmit={handleDetailsSubmit} onKeyDown={advanceOnEnter} noValidate className="mt-5 space-y-4">
          <p className="text-[12.5px] leading-relaxed text-slate-500">
            Enter the mobile number and PAN used in your franchise application. We will send an OTP to
            that mobile before showing the status.
          </p>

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

          {apiError && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700">
              {apiError}
            </p>
          )}

          <Button type="submit" size="lg" fullWidth loading={busy}>
            {busy ? "Sending OTP…" : "Send OTP"}
          </Button>
        </form>
      ) : (
        <div className="mt-5">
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
        </div>
      )}
    </section>
  );
};

export default FranchiseStatusCheck;
