import { useState } from "react";
import {
  requestCustomerStatusOtp,
  verifyCustomerStatusOtp,
  type CustomerStatusApplication,
  type CustomerStatusResponse,
} from "../../api/statusTracking";
import { formatTimestamp, formatPAN, maskMobile } from "../../utils/formatters";
import Button from "../ui/Button";
import { Field, TextField } from "../ui/FieldRenderer";
import OtpEntryPanel from "./OtpEntryPanel";
import StatusSummaryCard from "./StatusSummaryCard";
import {
  CUSTOMER_STATUS_SEND_ERROR,
  CUSTOMER_STATUS_VERIFY_ERROR,
  validateCustomerStatusDetails,
} from "./customerStatusFlow";
import { formatInr, statusTone, titleCase } from "./statusFormat";
import { useStatusOtpFlow } from "./useStatusOtpFlow";
import { Link } from "react-router-dom";
import { clearCredentials, readCredentials, saveCredentials } from "../../utils/credentialStorage";

const applicationName = (application: CustomerStatusApplication) =>
  application.loanType?.trim() ||
  application.productName?.trim() ||
  titleCase(application.product) ||
  "Loan application";

const applicationNumber = (application: CustomerStatusApplication) =>
  application.applicationNumber?.trim() || application.applicationNo?.trim() || application._id?.trim();

const submittedAt = (application: CustomerStatusApplication) =>
  application.submittedAt ?? application.createdAt;

// ── Stage: details ──────────────────────────────────────────────────────────

const CustomerStatusLookup = () => {
  // Continue where the visitor left off on this device, if anything was cached.
  // The cached values seed the initial state instead of being written during
  // render, so the first paint already shows them.
  const [storedSearch] = useState(() => readCredentials("customer-status"));
  const [customerId, setCustomerId] = useState(() => storedSearch?.customerId?.trim() ?? "");
  const [panNumber, setPanNumber] = useState(() => storedSearch?.pan?.trim() ?? "");
  const [mobile, setMobile] = useState(() => storedSearch?.mobile?.trim() ?? "");

  const {
    stage,
    otp,
    setOtp,
    maskedMobile,
    errors,
    setErrors,
    clearError,
    apiError,
    notice,
    busy,
    resending,
    result,
    requestOtp,
    handleDetailsSubmit,
    handleVerify,
    startOver: resetFlow,
    changeDetails,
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
    validate: () => validateCustomerStatusDetails({ customerId, panNumber, mobile }),
    maskSource: () => mobile,
    sendErrorMessage: CUSTOMER_STATUS_SEND_ERROR,
    verifyErrorMessage: CUSTOMER_STATUS_VERIFY_ERROR,
    // Persist only after the fields pass validation so stale/partial input is not cached.
    onDetailsAccepted: () =>
      saveCredentials("customer-status", {
        customerId: customerId.trim().toUpperCase(),
        pan: panNumber.trim().toUpperCase(),
        mobile,
      }),
    onChangeDetails: () => clearCredentials("customer-status"),
    onStartOver: () => clearCredentials("customer-status"),
  });

  const startOver = () => {
    setCustomerId("");
    setPanNumber("");
    setMobile("");
    resetFlow();
  };

  const onResultDismiss = changeDetails;

  if (stage === "result" && result) {
    const applications = result.applications ?? result.loans ?? [];
    const overall = result.customerStatus || result.status || "";
    const tone = statusTone(overall || (applications.length ? "Applications found" : "No applications found"));
    const customer = result.customer;
    const shownCustomerId = customer?.customerId || customerId.toUpperCase();
    const firstApplied = formatTimestamp(result.appliedAt);
    const lastUpdated = formatTimestamp(result.updatedAt);
    const summaryItems = [
      { label: "Customer ID", value: shownCustomerId },
      { label: "Registered mobile", value: customer?.mobileMasked || maskedMobile || maskMobile(mobile) },
      ...(firstApplied ? [{ label: "First applied", value: firstApplied }] : []),
      ...(lastUpdated ? [{ label: "Last updated", value: lastUpdated }] : []),
    ];

    return (
      <section aria-live="polite" className="space-y-4">
        <StatusSummaryCard
          eyebrow="Customer status"
          title={customer?.name?.trim() || "Verified customer"}
          tone={tone}
          items={summaryItems}
          message={result.message}
        >
          {/* The headline number of this screen: how many applications we found. */}
          <div className="mt-4 flex items-center justify-between gap-4 rounded-xl bg-white px-4 py-3.5 ring-1 ring-slate-200/80">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500">Applications found</p>
              <p className="mt-0.5 text-xs text-slate-500">
                {applications.length === 0
                  ? "Nothing submitted under this customer ID yet"
                  : `Under customer ID ${shownCustomerId}`}
              </p>
            </div>
            <span
              className="text-3xl font-extrabold leading-none text-(--brand-navy)"
              aria-label={`${applications.length} application${applications.length === 1 ? "" : "s"} found`}
            >
              {applications.length}
            </span>
          </div>
        </StatusSummaryCard>

        {applications.length > 0 ? (
          <div>
            <h4 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500">Submitted applications</h4>
            <ul className="mt-2.5 space-y-2.5">
              {applications.map((application, index) => {
                const applicationTone = statusTone(application.status);
                const amount = formatInr(application.loanAmount);
                return (
                  <li
                    key={application._id || applicationNumber(application) || index}
                    className="rounded-xl border border-(--border-subtle) bg-white p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-bold text-slate-800">{applicationName(application)}</p>
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${applicationTone.className}`}>
                        {applicationTone.label}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                      {applicationNumber(application) && (
                        <span>
                          App no. <strong className="font-semibold text-slate-700">{applicationNumber(application)}</strong>
                        </span>
                      )}
                      {amount && <span>Amount · {amount}</span>}
                      {formatTimestamp(submittedAt(application)) && (
                        <span>Applied · {formatTimestamp(submittedAt(application))}</span>
                      )}
                      {application.statusUpdatedAt && (
                        <span>Updated · {formatTimestamp(application.statusUpdatedAt)}</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-4">
            <p className="text-sm font-bold text-amber-900">No applications found</p>
            <p className="mt-1 text-sm leading-6 text-amber-800">
              Nothing has been submitted under this customer ID yet. Apply for a loan first — your application will show
              up here as soon as it is filed.
            </p>
            <Link
              to="/"
              className="mt-3 inline-flex rounded-lg bg-[linear-gradient(135deg,var(--brand-teal),var(--brand-navy))] px-4 py-2 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-[0.98] active:brightness-95 focus:outline-none focus:ring-2 focus:ring-(--brand-teal-44) motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              Apply for a loan →
            </Link>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" size="md" onClick={startOver}>
            Check another customer
          </Button>
          <Button variant="ghost" size="md" onClick={onResultDismiss}>
            Change details
          </Button>
        </div>
      </section>
    );
  }

  // ── Mobile setter that also persists the latest valid mobile value ─────────
  const setMobileState = (next: string) => {
    const normalized = next.replace(/\D/g, "").slice(0, 10);
    setMobile(normalized);
    setErrors((previous) => ({ ...previous, mobile: undefined }));
    if (normalized) {
      saveCredentials("customer-status", { customerId, pan: panNumber, mobile: normalized });
    }
  };

  return (
    <section id="application-status" aria-labelledby="customer-status-title" className="scroll-mt-28">
      <div className="flex items-start gap-3.5">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
          style={{ background: "linear-gradient(135deg,var(--brand-teal),var(--brand-navy))" }}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </span>
        <div className="min-w-0">
          <h2 id="customer-status-title" className="text-lg font-extrabold leading-tight tracking-tight text-slate-900 md:text-xl">
            Check Application Status
          </h2>
          <p className="mt-1 text-[13px] leading-6 text-slate-500">
            Enter your details and we will send a one-time password to your registered mobile.
          </p>
        </div>
      </div>

      <div className="mt-6">
        {stage === "details" ? (
          <form onSubmit={handleDetailsSubmit} noValidate className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="customer-id" label="Customer ID" required error={errors.customerId} full>
                <TextField
                  id="customer-id"
                  value={customerId}
                  onChange={(value) => {
                    setCustomerId(value.toUpperCase());
                    clearError("customerId");
                  }}
                  placeholder="IFCDN000001"
                  error={errors.customerId}
                  autoComplete="organization"
                />
              </Field>

              <Field id="pan" label="PAN number" required error={errors.panNumber}>
                <TextField
                  id="pan"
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

              <Field id="mobile" label="Registered mobile number" required error={errors.mobile}>
                <TextField
                  id="mobile"
                  value={mobile}
                  onChange={setMobileState}
                  placeholder="10-Digit Mobile Number"
                  error={errors.mobile}
                  maxLength={10}
                  inputMode="tel"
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
            idPrefix="customer-status"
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

export default CustomerStatusLookup;
