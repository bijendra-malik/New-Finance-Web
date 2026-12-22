import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import NotFoundPage from "../NotFoundPage";
import PageBanner from "../../components/common/PageBanner";
import Container from "../../components/common/Container";
import useSEO from "../../hooks/useSEO";
import { useApplyGate } from "../../hooks/useApplyGate";
import { useSetApplicantPrefill } from "../../context/applicantPrefillContext";
import { SALARIED, SELF_EMPLOYED_BUSINESS } from "../../constants/masters";
import { ageOn } from "../../utils/validation";
import { DateOfBirthPicker } from "../../components/form/FormControls";
import {
  CREDIT_SCORE_FLOOR,
  assetLtvFor,
  productByKey,
  productBySlug,
  productPath,
  productSlug,
} from "./models";
import {
  BUSINESS_OCCUPATIONS,
  INITIAL_FORM,
  OCCUPATIONS,
  incomeCopyFor,
  num,
  type FormState,
} from "./formState";
import { fieldClass } from "../../utils/formatters";
import { Card, FieldError, FieldLabel, PlainField } from "./fieldControls";
import EligibilityProductFields from "./productFields";
import EligibilityResultPanel from "./EligibilityResultPanel";
import { validateEligibility, type EligibilityInput } from "./eligibilityValidation";
import { checkEligibility, readEligibilityError, type EligibilityApiResult } from "../../api/eligibility";
import { FORM_FIELD_FOR_API_FIELD, buildEligibilityPayload } from "./payload";
import { buildApiResult } from "./apiResult";
import EligibilityVerificationGate from "./EligibilityVerificationGate";
import {
  readEligibilityContact,
  readEligibilityToken,
  saveEligibilityContact,
} from "./verificationSession";
import type { EligibilityContact } from "../../api/eligibilityVerification";

const EligibilityCalculatorPage = () => {
  const { productSlug: slug } = useParams<{ productSlug: string }>();
  const routeProduct = productBySlug(slug);
  const product = routeProduct ?? productByKey("personal");
  const sessionKey = slug;

  useSEO({
    title: `${product.label} Eligibility Calculator — Check in 2 Minutes`,
    description: `Check how much you may be eligible for on a ${product.label.toLowerCase()}. Free and instant estimate built on your income and obligations — no documents needed.`,
    path: productPath(product.key),
  });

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

  if (!routeProduct) {
    return <NotFoundPage />;
  }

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

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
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

  return (
    <div className="min-h-screen bg-(--surface-muted)">
      <PageBanner
        breadcrumb={`Loan Eligibility / ${product.label.replace(/\s*\/\s*/g, " ")}`}
        titleParts={[
          { text: "How Much" },
          { text: "Loan", accent: true },
          { text: "Can You" },
          { text: "Borrow?", accent: true },
        ]}
        tagline="Answer a few questions and get an instant estimate result. No documents, no waiting."
      />

      <Container>
        <div className="mx-auto flex max-w-3xl flex-col gap-6 py-8 md:py-10">

          {!contact && (
            <EligibilityVerificationGate
              product={productSlug(product)}
              productLabel={product.label}
              onVerified={handleVerified}
            />
          )}

          {contact && result && resultView && (
            /* ── Result — the reply from the eligibility service ── */
            <EligibilityResultPanel
              result={{ outcome: resultView.outcome, product }}
              view={resultView.view}
              lowCreditScore={lowCreditScore}
              onApply={startApplication}
            />
          )}

          {/* ── Form — steps 1 and 2, shown after the OTP check ───────────── */}
          {contact && (
            <form id="eligibility-form" onSubmit={handleSubmit} noValidate className="order-1 scroll-mt-28">
              <div className="grid gap-5">

                {/* Card 1 — the loan-specific numbers */}
                <Card
                  title="Loan Details"
                  note="Tell us the numbers behind the loan you have in mind."
                  badge={product.label}
                  step={1}
                >
                  <EligibilityProductFields
                    product={product}
                    form={form}
                    errors={errors}
                    set={set}
                    occupation={occupation}
                    occupationOptions={occupationOptions}
                    incomeLabel={incomeLabel}
                    incomeHint={incomeHint}
                    asset={asset}
                    assetLtv={assetLtv}
                  />
                </Card>

                {/* Card 2 — applicant, consent and submit */}
                <Card
                  title={
                    product.family === "project"
                      ? "Promoter's Details"
                      : product.family === "education"
                        ? "Guardian's Details"
                        : "Your Details"
                  }
                  note="We use these only to get back to you about this estimate."
                  step={2}
                  footer={
                    <>
                      {submitError && (
                        <p
                          role="alert"
                          className="mb-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] leading-5 text-red-700"
                        >
                          {submitError}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={submitting}
                        aria-busy={submitting}
                        className="w-full cursor-pointer rounded-xl bg-(--brand-navy) px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-16px_rgba(6,106,156,0.9)] transition-all hover:-translate-y-0.5 hover:bg-(--brand-navy-deep) active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      >
                        {submitting ? "Checking..." : "Check My Loan Eligibility"}
                      </button>

                      <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11.5px] text-slate-500">
                        {["Free & instant", "No documents needed", "Indicative estimate"].map((item) => (
                          <li key={item} className="flex items-center gap-1.5">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-(--brand-teal)" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </>
                  }
                >
                  <div className="grid gap-5">
                    <PlainField
                      id="elig-name"
                      label="Full name"
                      value={form.fullName}
                      onChange={(next) => set("fullName", next)}
                      placeholder="As Per Your PAN Card"
                      error={errors.fullName}
                      required
                    />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="elig-mobile" required>Mobile number</FieldLabel>
                        <input
                          id="elig-mobile"
                          type="text"
                          readOnly
                          aria-readonly="true"
                          value={contact.mobile}
                          className={`${fieldClass(undefined, "bg-slate-50", "text-slate-600")} cursor-not-allowed`}
                        />
                        <p className="mt-1 text-[11px] font-medium leading-4 text-(--brand-navy)">Verified by OTP</p>
                      </div>
                      <div>
                        <FieldLabel htmlFor="elig-email" required>Email address</FieldLabel>
                        <input
                          id="elig-email"
                          type="text"
                          readOnly
                          aria-readonly="true"
                          value={contact.email}
                          className={`${fieldClass(undefined, "bg-slate-50", "text-slate-600")} cursor-not-allowed`}
                        />
                        <p className="mt-1 text-[11px] font-medium leading-4 text-(--brand-navy)">Verified by OTP</p>
                      </div>
                    </div>

                    <div className="grid items-start gap-4 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="elig-dob" required>Date of birth</FieldLabel>
                        <DateOfBirthPicker
                          id="elig-dob"
                          value={form.dob}
                          onChange={(next) => set("dob", next)}
                          err={errors.dob}
                          minAge={18}
                          maxAge={65}
                          variant="page"
                        />
                        {!errors.dob && age >= 0 && (
                          <p className="mt-1 text-[11px] leading-4 text-slate-400">You are {age} years old.</p>
                        )}
                      </div>

                      <div>
                        <FieldLabel htmlFor="elig-credit" required>Credit score (CIBIL)</FieldLabel>
                        <input
                          id="elig-credit"
                          type="text"
                          inputMode="numeric"
                          maxLength={3}
                          autoComplete="off"
                          placeholder="Your Latest Credit Score — 300 To 900"
                          value={form.creditScore}
                          onChange={(event) => set("creditScore", event.target.value.replace(/\D/g, ""))}
                          className={`${fieldClass(errors.creditScore)} placeholder:text-[12px]`}
                        />
                        <FieldError>{errors.creditScore}</FieldError>
                        <Link
                          to="/know-your-score"
                          className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-(--brand-navy) underline underline-offset-2 hover:text-(--brand-navy-deep)"
                        >
                          Don't know your score? Check it here →
                        </Link>
                      </div>
                    </div>

                    {/* Consent */}
                    <div className="rounded-xl border border-(--border-subtle) bg-(--surface-muted) p-3.5 transition-colors focus-within:border-(--brand-teal-44)">
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={form.authorized}
                          onChange={(event) => set("authorized", event.target.checked)}
                          aria-required="true"
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ accentColor: "var(--brand-navy)" }}
                        />
                        <span className="text-[12px] leading-5 text-slate-500">
                          I authorise the website and its partner providers to call or SMS me about this application, and agree to
                          the{" "}
                          <Link to="/terms-of-use" className="font-semibold text-(--brand-navy) underline">
                            Terms of Use
                          </Link>
                          .<span aria-hidden="true" className="ml-0.5 text-red-500">*</span>
                        </span>
                      </label>
                      <FieldError>{errors.authorized}</FieldError>
                    </div>

                  </div>
                </Card>
              </div>
            </form>
          )}
        </div>
      </Container>

      {gate}
    </div>
  );
};

export default EligibilityCalculatorPage;
