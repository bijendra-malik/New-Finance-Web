import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { SALARIED, SELF_EMPLOYED_BUSINESS } from "../../constants/masters";
import { ageOn } from "../../utils/validation";
import { useApplyGate } from "../../hooks/useApplyGate";
import { useSetApplicantPrefill } from "../../context/applicantPrefillContext";
import { checkEligibility, readEligibilityError, type EligibilityApiResult } from "../../api/eligibility";
import { onAuthCleared } from "../../utils/sessionSignals";
import type { EligibilityContact } from "../../api/eligibilityVerification";
import {
  CREDIT_SCORE_FLOOR,
  assetLtvFor,
  productSlug,
  type ProductSpec,
} from "./models";
import {
  BUSINESS_OCCUPATIONS,
  INITIAL_FORM,
  OCCUPATIONS,
  incomeCopyFor,
  num,
  type FormState,
} from "./formState";
import { validateEligibility, type EligibilityInput } from "./eligibilityValidation";
import { FORM_FIELD_FOR_API_FIELD, buildEligibilityPayload } from "./payload";
import { buildApiResult } from "./apiResult";
import {
  readEligibilityContact,
  readEligibilityToken,
  saveEligibilityContact,
} from "./verificationSession";

/** State, validation, API submit and session handling for one eligibility product. */
export const useEligibilityCalculator = (product: ProductSpec, sessionKey: string | undefined) => {
  const { requestApply, gate } = useApplyGate();
  const setApplicantPrefill = useSetApplicantPrefill();

  const [contact, setContact] = useState<EligibilityContact | null>(() => readEligibilityContact(sessionKey));
  const [form, setForm] = useState<FormState>(() => ({
    ...INITIAL_FORM,
    mobile: contact?.mobile ?? "",
    email: contact?.email ?? "",
    fullName: contact?.fullName ?? "",
    dob: contact?.dob ?? "",
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<EligibilityApiResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const occupation =
    product.key === "personal"
      ? SALARIED
      : product.key === "business" && form.occupation === SALARIED
        ? SELF_EMPLOYED_BUSINESS
        : form.occupation;
  const occupationOptions: readonly string[] =
    product.key === "personal" || product.family === "lrd"
      ? []
      : product.key === "business"
        ? BUSINESS_OCCUPATIONS
        : OCCUPATIONS;
  const incomeCopy = incomeCopyFor(occupation);
  const hasCoApplicant =
    product.key === "home" || product.key === "lap" || product.key === "vehicleLoan" || product.family === "commercial" || product.family === "turnover" || product.family === "gold" || product.family === "share";
  const coApplicantIncomeField =
    product.family === "commercial" ? "commercialCoApplicant" : "coApplicantIncome";
  const incomeLabel = hasCoApplicant ? `Applicant ${incomeCopy.label}` : incomeCopy.label;
  const incomeHint = incomeCopy.hint;
  const age = ageOn(form.dob);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    const isLockedField = contact && (key === "mobile" || key === "email" || key === "fullName" || key === "dob");
    if (isLockedField) {
      return;
    }
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => (previous[key] ? { ...previous, [key]: "" } : previous));
  };

  useEffect(() => {
    if (result) {
      requestAnimationFrame(() => {
        document.getElementById("eligibility-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [result]);

  const [contactSession, setContactSession] = useState(sessionKey);
  if (contactSession !== sessionKey) {
    setContactSession(sessionKey);
    setContact(readEligibilityContact(sessionKey));
  }

  const [shownProductKey, setShownProductKey] = useState(product.key);
  if (shownProductKey !== product.key) {
    setShownProductKey(product.key);
    setForm({
      ...INITIAL_FORM,
      mobile: contact?.mobile ?? "",
      email: contact?.email ?? "",
      fullName: contact?.fullName ?? "",
      dob: contact?.dob ?? "",
    });
    setErrors({});
    setResult(null);
    setSubmitError("");
  }

  const prevSession = useRef(sessionKey);
  useEffect(() => {
    if (prevSession.current === sessionKey) return;
    prevSession.current = sessionKey;
    try {
      window.sessionStorage.removeItem(
        `indexia.eligibility.verification-${sessionKey}`,
      );
      window.sessionStorage.removeItem(
        `indexia.eligibility.verification-token-${sessionKey}`,
      );
    } catch {
      /* ignore */
    }
  }, [sessionKey]);

  const prevProductKey = useRef(product.key);
  useEffect(() => {
    if (prevProductKey.current === product.key) return;
    prevProductKey.current = product.key;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [product.key]);

  useEffect(
    () =>
      onAuthCleared(() => {
        setContact(null);
        setForm({ ...INITIAL_FORM });
        setErrors({});
        setResult(null);
        setSubmitError("");
      }),
    [],
  );

  const asset = product.asset;
  const lapAssetType =
    form.lapPropertyType === "Other" ? form.lapPropertyOther.trim() || "Other" : form.lapPropertyType;
  const assetLtv = asset ? assetLtvFor(asset, num(form[asset.field]), lapAssetType, form.lapCity) : 0;

  const input: EligibilityInput = {
    product,
    form,
    occupation,
    age,
    hasCoApplicant,
    coApplicantIncomeField,
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const next = validateEligibility(input);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitError("");
    setSubmitting(true);
    try {
      const api = await checkEligibility(
        productSlug(product),
        buildEligibilityPayload(product, form),
        readEligibilityToken(sessionKey),
      );
      setResult(api);
    } catch (error) {
      const failure = readEligibilityError(error);
      const fieldErrors = failure.fieldErrors ?? {};
      const mapped: Record<string, string> = {};
      for (const [field, message] of Object.entries(fieldErrors)) {
        mapped[FORM_FIELD_FOR_API_FIELD[field] ?? field] = message;
      }
      if (Object.keys(mapped).length > 0) {
        setErrors((previous) => ({ ...previous, ...mapped }));
      }
      setSubmitError(failure.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerified = (next: EligibilityContact, token: string) => {
    saveEligibilityContact(next, token, sessionKey);
    setContact(next);
    setForm((previous) => ({
      ...previous,
      mobile: next.mobile,
      email: next.email,
      fullName: next.fullName ?? previous.fullName,
      dob: next.dob ?? previous.dob,
    }));
  };

  const startApplication = () => {
    setApplicantPrefill?.({
      identity: {
        fullName: form.fullName.trim(),
        mobile: form.mobile,
        email: form.email.trim(),
        dob: form.dob,
      },
      note: "Your eligibility details are carried into this application. You can review them there.",
      authoritative: false,
    });
    requestApply(product.key);
  };

  const lowCreditScore = num(form.creditScore) > 0 && num(form.creditScore) < CREDIT_SCORE_FLOOR;
  const resultView = result ? buildApiResult(result, product) : null;

  return {
    contact,
    form,
    errors,
    result,
    resultView,
    submitting,
    submitError,
    set,
    handleSubmit,
    handleVerified,
    startApplication,
    lowCreditScore,
    occupation,
    occupationOptions,
    incomeLabel,
    incomeHint,
    asset,
    assetLtv,
    age,
    gate,
  };
};
