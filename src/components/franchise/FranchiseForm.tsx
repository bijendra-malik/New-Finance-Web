import { useEffect, useState } from "react";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import { Link } from "react-router-dom";
import { useMasters } from "../../hooks/useMasters";
import { verifyPincode } from "../../api/masters";
import { useLocationMasters } from "../../hooks/useLocationMasters";
import { advanceOnEnter } from "../../utils/enterToNext";
import { getApiErrorMessage, getApiFieldErrors } from "../../utils/apiError";
import { PINCODE_REGEX } from "../../utils/validation";
import { registerFranchise, verifyFranchiseOTP } from "../../api/franchise";
import type { FranchiseEntryPayload } from "../../api/franchise";
import { useFranchisePlans } from "../../hooks/useFranchisePlans";
import type { FranchisePlan } from "./franchiseData";
import {
  buildFranchiseEnquiryLink,
  buildFranchiseErrors,
  buildFranchisePayload,
} from "./franchiseFormActions";
import { PlanSummary } from "./PlanSelector";
import { Field } from "../ui/FieldRenderer";
import { EnquiryReadyPanel, OtpStagePanel, SubmittedPanel } from "./FranchiseFormPanels";
import CaptchaField from "../ui/CaptchaField";
import { useCaptcha } from "../../hooks/useCaptcha";
import { FranchiseFields } from "./franchiseFormFields";
import FranchiseIcon from "./FranchiseIcon";
import { cx } from "../ui/cx";
import { TILE_GRADIENT } from "./franchiseStyles";

import {
  API_FIELD_TO_FORM,
  EMPTY,
  FRANCHISEE_FIELD_ORDER,
  FRANCHISEE_STEPS,
  PINCODE_DEBOUNCE_MS,
  inputClass,
  type FieldKey,
  type FranchiseFormProps,
  type FranchiseFormValues,
  type VerifiedLocation,
} from "./franchiseFormConfig";

export type { FranchiseFormValues, FranchiseFormPresentation } from "./franchiseFormConfig";

const CARD_PANEL = "rounded-2xl bg-white p-4 ring-1 ring-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-5";
const PRIMARY_BG = { background: "linear-gradient(135deg,var(--brand-navy) 0%,var(--brand-teal) 100%)" };

const FranchiseForm = ({
  variant,
  packageId: packageIdProp,
  onPackageChange,
  presentation = "stacked",
}: FranchiseFormProps) => {
  const isFranchisee = variant === "franchisee";
  const captcha = useCaptcha();
  const { masters, loadCities } = useMasters();
  const franchisorLoginEnabled = true;

  const fid = (name: string) => `${isFranchisee ? "ff" : "fx"}-${name}`;

  const {
    plans,
    loading: plansLoading,
    error: plansError,
    selectedPlanCode,
    reload: reloadPlans,
  } = useFranchisePlans();

  const [values, setValues] = useState<FranchiseFormValues>(() => {
    return EMPTY;
  });
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [consentError, setConsentError] = useState("");
  const [popup, setPopup] = useState<{ tone: "success" | "error"; message: string } | null>(null);
  const [mailtoHref, setMailtoHref] = useState("");
  const [step, setStep] = useState(0);
  const [verifiedLocation, setVerifiedLocation] = useState<VerifiedLocation | null>(null);
  const [pincodeStatus, setPincodeStatus] = useState<"idle" | "verifying" | "notFound" | "error">("idle");
  const {
    continents: continentOptions,
    continentsLoading,
    countries: countryOptions,
    countriesLoading,
  } = useLocationMasters(values.continent);
  const [otpStage, setOtpStage] = useState(false);
  const [entryMobile, setEntryMobile] = useState("");
  const [maskedMobile, setMaskedMobile] = useState("");
  const [lastPayload, setLastPayload] = useState<FranchiseEntryPayload | null>(null);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpApiError, setOtpApiError] = useState("");
  const [otpNotice, setOtpNotice] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  const packageId = packageIdProp || values.packageId || selectedPlanCode;
  const selectedPlan: FranchisePlan | undefined = plans.find((p) => p.id === packageId);

  const stateOptions = masters.states;
  const businessTypeOptions = masters.businessTypes;

  const set = (key: FieldKey, value: string) => {
    setValues((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const setPackage = (id: string) => {
    setValues((p) => ({ ...p, packageId: id }));
    setErrors((p) => ({ ...p, packageId: undefined }));
    onPackageChange?.(id);
  };

  useEffect(() => {
    if (!isFranchisee) return;
    const pincode = values.pincode;
    if (!PINCODE_REGEX.test(pincode)) return;
    let cancelled = false;
    const timer = setTimeout(() => {
      if (cancelled) return;
      setPincodeStatus("verifying");
      verifyPincode(pincode)
        .then((result) => {
          if (cancelled) return;
          if (result.exists && result.info) {
            const { state, city } = result.info;
            setVerifiedLocation({ pincode, state, city });
            setPincodeStatus("idle");
            setValues((p) => ({ ...p, state, city }));
            setErrors((p) => ({ ...p, state: undefined, city: undefined }));
          } else {
            setVerifiedLocation(null);
            setPincodeStatus("notFound");
          }
        })
        .catch(() => {
          if (cancelled) return;
          setVerifiedLocation(null);
          setPincodeStatus("error");
        });
    }, PINCODE_DEBOUNCE_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [values.pincode, isFranchisee]);

  const buildErrors = (vals: FranchiseFormValues) =>
    buildFranchiseErrors(vals, { isFranchisee, packageId });

  const validateStep = (vals: FranchiseFormValues, index: number) => {
    const e = buildErrors(vals);
    setErrors(e);
    return !FRANCHISEE_STEPS[index].fields.some((key) => e[key]);
  };

  const submitEnquiry = (vals: FranchiseFormValues) => {
    const href = buildFranchiseEnquiryLink(vals);
    setMailtoHref(href);
    window.location.href = href;
    setSubmitted(true);
  };

  const submitApplication = async (vals: FranchiseFormValues) => {
    const payload: FranchiseEntryPayload = buildFranchisePayload(vals, packageId);

    setSubmitting(true);
    try {
      const res = await registerFranchise(payload);
      if (!res.success) {
        setPopup({
          tone: "error",
          message: res.message || "We could not submit your application just now. Please try again.",
        });
        return;
      }
      setLastPayload(payload);
      setEntryMobile(payload.mobile ?? "");
      setMaskedMobile(res.mobileMasked?.trim() || "");
      setOtp("");
      setOtpError("");
      setOtpApiError("");
      setOtpNotice(res.message || "An OTP has been sent to your registered mobile number.");
      setOtpStage(true);
    } catch (err) {
      const fromApi = Object.entries(getApiFieldErrors(err)).reduce<Partial<Record<FieldKey, string>>>(
        (acc, [path, message]) => {
          const key = API_FIELD_TO_FORM[path];
          if (key) acc[key] = message;
          return acc;
        },
        {},
      );
      if (Object.keys(fromApi).length > 0) {
        setErrors(fromApi);
        if (isFranchisee && presentation === "stepped") {
          const index = FRANCHISEE_STEPS.findIndex((s) => s.fields.some((key) => fromApi[key]));
          if (index >= 0) setStep(index);
        }
      }
      setPopup({
        tone: "error",
        message: getApiErrorMessage(err, "We could not submit your application just now. Please try again."),
      });
    } finally {
      setSubmitting(false);
    }
  };
  const handleSubmit = async (ev: React.SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    ev.preventDefault();

    if (!agreed) {
      setConsentError("Please accept the declaration above to continue.");
      if (isFranchisee && presentation === "stepped") setStep(FRANCHISEE_STEPS.length - 1);
      return;
    }
    setConsentError("");

    let current = values;
    if (
      isFranchisee &&
      verifiedLocation &&
      (values.state !== verifiedLocation.state || values.city !== verifiedLocation.city)
    ) {
      current = { ...values, state: verifiedLocation.state, city: verifiedLocation.city };
      setValues(current);
    }

    const e = buildErrors(current);
    setErrors(e);
    if (Object.keys(e).length > 0) {
      if (isFranchisee && presentation === "stepped") {
        const index = FRANCHISEE_STEPS.findIndex((s) => s.fields.some((key) => e[key]));
        if (index >= 0) setStep(index);
      }
      return;
    }

    if (!isFranchisee) {
      submitEnquiry(current);
      return;
    }
    const captchaProblem = await captcha.verify();
    if (captchaProblem) {
      setPopup({ tone: "error", message: captchaProblem });
      return;
    }
    void submitApplication(current);
  };

  // ── OTP verification for the Franchisee application ──────────────────────
  const verifyEntryOtp = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setOtpError("Enter the 6-digit OTP sent to your mobile");
      return;
    }
    setVerifying(true);
    setOtpApiError("");
    setOtpNotice("");
    try {
      const res = await verifyFranchiseOTP({ mobile: entryMobile, otp });
      if (!res.success) {
        setOtpApiError(res.message || "The OTP was not accepted. Check it and try again.");
        return;
      }
      setOtpStage(false);
      setSubmitted(true);
    } catch (err) {
      setOtpApiError(getApiErrorMessage(err, "We could not verify that OTP. Request a new one and try again."));
    } finally {
      setVerifying(false);
    }
  };

  const resendEntryOtp = async () => {
    if (!lastPayload) return;
    setResending(true);
    setOtpApiError("");
    try {
      // Re-sending goes through the same entry endpoint that issues the OTP.
      const res = await registerFranchise(lastPayload);
      if (!res.success) {
        setOtpApiError(res.message || "We could not resend the OTP. Try again in a moment.");
        return;
      }
      setMaskedMobile((prev) => res.mobileMasked?.trim() || prev);
      setOtpNotice(res.message || "A new OTP has been sent.");
    } catch (err) {
      setOtpApiError(getApiErrorMessage(err, "We could not resend the OTP. Check your connection and try again."));
    } finally {
      setResending(false);
    }
  };

  const backToForm = () => {
    setOtpStage(false);
    setOtp("");
    setOtpError("");
    setOtpApiError("");
    setOtpNotice("");
  };

  const popupNode = (
    <Modal open={!!popup} onClose={() => setPopup(null)} labelledBy="franchise-api-message" maxWidth="max-w-md">
      <div className="flex items-start gap-3 px-5 pt-5">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white ${popup?.tone === "error" ? "bg-red-500" : "bg-emerald-500"
            }`}
        >
          {popup?.tone === "error" ? (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </span>
        <div className="min-w-0">
          <h2 id="franchise-api-message" className="text-[15px] font-extrabold text-slate-800">
            {popup?.tone === "error" ? "Application not submitted" : "Application submitted"}
          </h2>
          <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{popup?.message}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 px-5 py-4">
        {popup?.tone === "success" && (
          franchisorLoginEnabled ? (
            <Link
              to="/franchise-login"
              onClick={() => setPopup(null)}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:shadow-lg"
              style={{ background: "linear-gradient(135deg,var(--brand-navy),var(--brand-dark))" }}
            >
              Go to Franchisee Login →
            </Link>
          ) : (
            <span
              aria-disabled="true"
              title="Sign in to access the Franchisee portal"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white/60"
              style={{ background: "linear-gradient(135deg,var(--brand-navy),var(--brand-dark))", opacity: 0.6 }}
            >
              Go to Franchisee Login →
            </span>
          )
        )}
        <Button variant="outline" size="md" onClick={() => setPopup(null)}>
          Close
        </Button>
      </div>
    </Modal>
  );

  // ── Success — application received, credentials to follow ────────────────────
  if (submitted && isFranchisee) {
    return (
      <SubmittedPanel
        values={values}
        selectedPlan={selectedPlan}
        franchisorLoginEnabled={franchisorLoginEnabled}
        popup={popupNode}
      />
    );
  }

  if (submitted) {
    return (
      <EnquiryReadyPanel
        values={values}
        mailtoHref={mailtoHref}
        onSubmitAnother={() => {
          setSubmitted(false);
          setValues(EMPTY);
        }}
      />
    );
  }

  // ── OTP stage — shown after the entry call accepts the application ──────
  if (isFranchisee && otpStage) {
    return (
      <OtpStagePanel
        maskedMobile={maskedMobile}
        otp={otp}
        onOtpChange={(value) => {
          setOtp(value);
          setOtpError("");
        }}
        otpError={otpError}
        apiError={otpApiError}
        notice={otpNotice}
        busy={verifying}
        resending={resending}
        onVerify={verifyEntryOtp}
        onResend={() => void resendEntryOtp()}
        onChangeDetails={backToForm}
      />
    );
  }

  const isHorizontal = presentation === "horizontal";
  const isStepped = presentation === "stepped";
  const lastStep = FRANCHISEE_STEPS.length - 1;

  const gridClass = isHorizontal
    ? "grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-3"
    : isStepped
      ? "grid grid-cols-1 gap-4"
      : "grid grid-cols-1 gap-5 sm:grid-cols-2";

  const handleLocationSet = (key: "state" | "city", v: string) => {
    if (key === "state") {
      setValues((p) => ({ ...p, state: v, city: "" }));
      setErrors((p) => ({ ...p, state: undefined, city: undefined }));
    } else {
      set("city", v);
    }
  };

  // Everything the field grid needs, in one place so it stays readable at the call site.
  const fieldProps = {
    values,
    errors,
    set,
    fid,
    isFranchisee,
    presentation,
    businessTypeOptions,
    stateOptions,
    loadCities,
    pincodeStatus,
    verifiedLocation,
    continentOptions,
    continentsLoading,
    countryOptions,
    countriesLoading,
    onPincodeResolved: (r: { pincode: string; state: string; city: string }) => {
      setVerifiedLocation(r.state ? { pincode: r.pincode, state: r.state, city: r.city } : null);
      setPincodeStatus("idle");
      setValues((p) => ({ ...p, pincode: r.pincode, state: r.state, city: r.city }));
      setErrors((p) => ({ ...p, state: undefined, city: undefined }));
    },
    onLocationSet: handleLocationSet,
    plans,
    plansLoading,
    plansError,
    reloadPlans,
    setPackage,
    packageId,
  };
  const planSummaryBlock = (
    <div
      className={cx(
        "rounded-2xl border border-dashed border-(--brand-navy-44) bg-(--brand-navy-14)",
        isHorizontal ? "px-4 py-3" : "p-4",
      )}
      role="region"
      aria-label="Selected plan summary"
    >
      {plansLoading ? (
        <div className="flex items-center gap-2.5 text-[13px] font-semibold text-(--brand-navy)">
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          Loading plan details…
        </div>
      ) : selectedPlan ? (
        <PlanSummary plan={selectedPlan} compact={isHorizontal} />
      ) : null}
    </div>
  );

  const consentText = isHorizontal
    ? "All details must match your PAN card and official documents. Submitting an application does not guarantee allotment. By submitting, you consent to being contacted regarding the franchise programme."
    : isFranchisee
      ? "All details must match your PAN card and other official documents. Submitting this form constitutes an application and does not guarantee franchise allotment. By submitting, you consent to being contacted by Indexia Finance regarding the franchise programme."
      : "All details must match your official documents. Our team reviews every enquiry before getting in touch. By submitting this form, you consent to being contacted by Indexia Finance regarding the franchise programme.";

  return (
    <>
      <form onSubmit={handleSubmit} onKeyDown={advanceOnEnter} noValidate className="space-y-4">
        {/* Stepped layout — progress + which step is on screen */}
        {isStepped && (
          <div
            className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            aria-hidden="true"
          >
            <ol className="flex items-center gap-2">
              {FRANCHISEE_STEPS.map((s, i) => {
                const done = i < step;
                const active = i === step;
                return (
                  <li
                    key={s.id}
                    className={cx("flex min-w-0 flex-1 items-center gap-2", i === lastStep && "flex-none")}
                  >
                    <span
                      className={cx(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold transition-colors",
                        done
                          ? "text-white"
                          : active
                            ? "bg-(--brand-teal-14) text-(--brand-navy) ring-2 ring-(--brand-teal)"
                            : "bg-slate-100 text-slate-400",
                      )}
                      style={done ? TILE_GRADIENT : undefined}
                    >
                      {done ? <FranchiseIcon name="check" className="h-3.5 w-3.5" strokeWidth={2.8} /> : i + 1}
                    </span>
                    <span
                      className={cx(
                        "hidden truncate text-[11px] font-bold uppercase tracking-wider sm:block",
                        active ? "text-(--brand-navy)" : "text-slate-400",
                      )}
                    >
                      {s.label}
                    </span>
                    {i < lastStep && (
                      <span
                        className="h-1 min-w-3 flex-1 rounded-full transition-colors"
                        style={{ background: done ? "var(--brand-teal)" : "#e2e8f0" }}
                      />
                    )}
                  </li>
                );
              })}
            </ol>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-dashed border-slate-200 pt-3">
              <span className="text-[12px] font-extrabold uppercase tracking-wider text-(--brand-navy)">
                Step {step + 1} of {FRANCHISEE_STEPS.length} · {FRANCHISEE_STEPS[step].label}
              </span>
              <span className="text-[11.5px] text-slate-500">{FRANCHISEE_STEPS[step].hint}</span>
            </div>
          </div>
        )}

        {/* Plan summary sits with the plan step in the stepped layout, under the grid otherwise. */}
        {isFranchisee && isStepped && FRANCHISEE_STEPS[step].id === "plan" && planSummaryBlock}

        <div className={CARD_PANEL}>
          <div className={gridClass}>
            {isFranchisee ? (
              <FranchiseFields keys={isStepped ? FRANCHISEE_STEPS[step].fields : FRANCHISEE_FIELD_ORDER} {...fieldProps} />
            ) : (
              <>
                <FranchiseFields keys={["fullName", "mobile", "email", "pan"]} {...fieldProps} />
                <Field id={fid("state")} label="State" required error={errors.state}>
                  <input
                    id={fid("state")}
                    className={inputClass(!!errors.state)}
                    value={values.state}
                    onChange={(e) => set("state", e.target.value)}
                    placeholder="Your State"
                    autoComplete="address-level1"
                  />
                </Field>
                <Field id={fid("city")} label="City" required error={errors.city}>
                  <input
                    id={fid("city")}
                    className={inputClass(!!errors.city)}
                    value={values.city}
                    onChange={(e) => set("city", e.target.value)}
                    placeholder="Your City"
                    autoComplete="address-level2"
                  />
                </Field>
              </>
            )}
          </div>
        </div>

        {/* Selected plan summary — Franchisee only, rendered from the shared PlanSummary module. */}
        {isFranchisee && !isStepped && planSummaryBlock}

        {/* Consent declaration — a required checkbox, shown with the submit control. */}
        {(!isStepped || step === lastStep) && (
          <div>
            <label
              className={cx(
                "flex cursor-pointer select-none items-start gap-3 rounded-2xl px-4 py-3.5 transition-colors",
                consentError
                  ? "bg-red-50 ring-1 ring-red-200"
                  : "bg-white ring-1 ring-slate-200/80 hover:ring-(--brand-teal-33)",
              )}
            >
              <input
                id={fid("consent")}
                type="checkbox"
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked);
                  if (e.target.checked) setConsentError("");
                }}
                aria-required="true"
                aria-invalid={!!consentError}
                aria-describedby={consentError ? fid("consent-error") : undefined}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded"
                style={{ accentColor: "var(--brand-teal)" }}
              />
              <span className="text-[12px] leading-relaxed text-slate-600">
                {consentText}
                <span aria-hidden="true" className="ml-0.5 text-red-500">*</span>
              </span>
            </label>
            {consentError && (
              <p id={fid("consent-error")} role="alert" className="mt-2 text-xs font-semibold text-red-500">
                {consentError}
              </p>
            )}
          </div>
        )}

        {/* Security check — the tick sits in the form; the question opens in a popup. */}
        {isFranchisee && (!isStepped || step === lastStep) && (
          <CaptchaField captcha={captcha} idPrefix="franchise-apply-captcha" />
        )}

        {/* Footer — stepped pages with Continue, everyone else submits from here. */}
        {isFranchisee && isStepped ? (
          <div className="flex items-center gap-3">
            {step > 0 && (
              <Button variant="outline" size="lg" onClick={() => setStep((s) => Math.max(s - 1, 0))}>
                Back
              </Button>
            )}
            {step < lastStep ? (
              <Button
                data-enter-next
                size="lg"
                fullWidth
                className="shadow-lg"
                style={PRIMARY_BG}
                onClick={() => {
                  if (validateStep(values, step)) setStep((s) => Math.min(s + 1, lastStep));
                }}
              >
                Continue
              </Button>
            ) : (
              <Button
                type="submit"
                size="lg"
                fullWidth
                loading={submitting}
                className="shadow-lg"
                style={PRIMARY_BG}
              >
                {submitting ? "Submitting…" : "Apply for Franchise"}
              </Button>
            )}
          </div>
        ) : (
          <Button
            type="submit"
            size="lg"
            fullWidth
            loading={isFranchisee && submitting}
            className="shadow-lg"
            style={PRIMARY_BG}
          >
            {isFranchisee ? (submitting ? "Submitting…" : "Apply for Franchise") : "Submit Details"}
          </Button>
        )}
      </form>
      {popupNode}
    </>
  );
};

export default FranchiseForm;
