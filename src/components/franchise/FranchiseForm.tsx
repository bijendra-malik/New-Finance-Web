import { useEffect, useState } from "react";
import Button from "../ui/Button";
import Spinner from "../ui/Spinner";
import { useMasters } from "../../hooks/useMasters";
import { verifyPincode } from "../../api/masters";
import { useLocationMasters } from "../../hooks/useLocationMasters";
import { advanceOnEnter } from "../../utils/enterToNext";
import { getApiErrorMessage, getApiFieldErrors } from "../../utils/apiError";
import { PINCODE_REGEX } from "../../utils/validation";
import { registerFranchise, verifyFranchiseOTP } from "../../api/franchiseEntry";
import type { FranchiseEntryPayload } from "../../api/franchiseEntry";
import { useFranchisePlans } from "../../hooks/useFranchisePlans";
import type { FranchisePlan } from "./franchiseData";
import { buildFranchiseErrors, buildFranchisePayload } from "./franchiseFormActions";
import { PlanSummary } from "./PlanSelector";
import { OtpStagePanel, SubmittedPanel } from "./FranchiseFormPanels";
import CaptchaField from "../ui/CaptchaField";
import { useCaptcha } from "../../hooks/useCaptcha";
import { FranchiseFields } from "./franchiseFormFields";
import FranchiseMessageModal from "./FranchiseMessageModal";
import FranchiseFormStepper from "./FranchiseFormStepper";
import { cx } from "../ui/cx";
import { CARD, PRIMARY_BUTTON_BG } from "./franchiseStyles";

import {
  API_FIELD_TO_FORM,
  EMPTY,
  FRANCHISEE_FIELD_ORDER,
  FRANCHISEE_STEPS,
  PINCODE_DEBOUNCE_MS,
  type FieldKey,
  type FranchiseFormProps,
  type FranchiseFormValues,
  type VerifiedLocation,
} from "./franchiseFormConfig";

const FranchiseForm = ({
  packageId: packageIdProp,
  onPackageChange,
  presentation = "stepped",
}: FranchiseFormProps) => {
  const captcha = useCaptcha();
  const { masters, loadCities } = useMasters();

  const fid = (name: string) => `ff-${name}`;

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
  }, [values.pincode]);

  const buildErrors = (vals: FranchiseFormValues) => buildFranchiseErrors(vals, packageId);

  const validateStep = (vals: FranchiseFormValues, index: number) => {
    const e = buildErrors(vals);
    setErrors(e);
    return !FRANCHISEE_STEPS[index].fields.some((key) => e[key]);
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
        if (presentation === "stepped") {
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
      if (presentation === "stepped") setStep(FRANCHISEE_STEPS.length - 1);
      return;
    }
    setConsentError("");

    let current = values;
    if (
      verifiedLocation &&
      (values.state !== verifiedLocation.state || values.city !== verifiedLocation.city)
    ) {
      current = { ...values, state: verifiedLocation.state, city: verifiedLocation.city };
      setValues(current);
    }

    const e = buildErrors(current);
    setErrors(e);
    if (Object.keys(e).length > 0) {
      if (presentation === "stepped") {
        const index = FRANCHISEE_STEPS.findIndex((s) => s.fields.some((key) => e[key]));
        if (index >= 0) setStep(index);
      }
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
    <FranchiseMessageModal
      tone={popup?.tone}
      message={popup?.message}
      onClose={() => setPopup(null)}
    />
  );

  // ── Success — application received, credentials to follow ────────────────────
  if (submitted) {
    return (
      <SubmittedPanel values={values} selectedPlan={selectedPlan} popup={popupNode} />
    );
  }

  // ── OTP stage — shown after the entry call accepts the application ──────
  if (otpStage) {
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
    : "grid grid-cols-1 gap-4";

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
          <Spinner size={16} />
          Loading plan details…
        </div>
      ) : selectedPlan ? (
        <PlanSummary plan={selectedPlan} compact={isHorizontal} />
      ) : null}
    </div>
  );

  const consentText = isHorizontal
    ? "All details must match your PAN card and official documents. Submitting an application does not guarantee allotment. By submitting, you consent to being contacted regarding the franchise programme."
    : "All details must match your PAN card and other official documents. Submitting this form constitutes an application and does not guarantee franchise allotment. By submitting, you consent to being contacted by Indexia Finance regarding the franchise programme.";

  return (
    <>
      <form onSubmit={handleSubmit} onKeyDown={advanceOnEnter} noValidate className="space-y-4">
        {/* Stepped layout — progress + which step is on screen */}
        {isStepped && <FranchiseFormStepper step={step} />}

        {/* Plan summary sits with the plan step in the stepped layout, under the grid otherwise. */}
        {isStepped && FRANCHISEE_STEPS[step].id === "plan" && planSummaryBlock}

        <div className={cx(CARD, "p-4 sm:p-5")}>
          <div className={gridClass}>
            <FranchiseFields keys={isStepped ? FRANCHISEE_STEPS[step].fields : FRANCHISEE_FIELD_ORDER} {...fieldProps} />
          </div>
        </div>

        {/* Selected plan summary — rendered from the shared PlanSummary module. */}
        {!isStepped && planSummaryBlock}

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
        {(!isStepped || step === lastStep) && (
          <CaptchaField captcha={captcha} idPrefix="franchise-apply-captcha" />
        )}

        {/* Footer — stepped pages with Continue, the horizontal layout submits from here. */}
        {isStepped ? (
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
                style={PRIMARY_BUTTON_BG}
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
                style={PRIMARY_BUTTON_BG}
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
            loading={submitting}
            className="shadow-lg"
            style={PRIMARY_BUTTON_BG}
          >
            {submitting ? "Submitting…" : "Apply for Franchise"}
          </Button>
        )}
      </form>
      {popupNode}
    </>
  );
};

export default FranchiseForm;
