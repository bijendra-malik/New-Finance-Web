import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, CircleAlert, Landmark, LoaderCircle, UserRound } from "lucide-react";
import NotFoundPage from "../NotFoundPage";
import PageBanner from "../../components/common/PageBanner";
import Container from "../../components/common/Container";
import CreditReportModal from "../../components/creditReport/CreditReportModal";
import { saveCreditReportResult } from "../../components/creditReport/creditReportStore";
import type { CreditBureauId } from "../../constants/creditBureaus";
import useSEO from "../../hooks/useSEO";
import { DateOfBirthPicker } from "../../components/form/FormControls";
import { fieldClass } from "../../utils/formatters";
import { productByKey, productBySlug, productPath, productSlug } from "./models";
import {
  Card, FieldError, FieldLabel, PlainField, primaryButtonClass,
} from "./fieldControls";
import EligibilityProgress from "./EligibilityProgress";
import EligibilityProductFields from "./productFields";
import EligibilityResultPanel from "./EligibilityResultPanel";
import EligibilityVerificationGate from "./EligibilityVerificationGate";
import { useEligibilityCalculator } from "./useEligibilityCalculator";

const EligibilityCalculatorPage = () => {
  const navigate = useNavigate();
  const [reportOpen, setReportOpen] = useState(false);
  const { productSlug: slug } = useParams<{ productSlug: string }>();
  const routeProduct = productBySlug(slug);
  const product = routeProduct ?? productByKey("personal");
  const sessionKey = slug;

  useSEO({
    title: `${product.label} Eligibility Calculator — Check in 2 Minutes`,
    description: `Check how much you may be eligible for on a ${product.label.toLowerCase()}. Free and instant estimate built on your income and obligations — no documents needed.`,
    path: productPath(product.key),
  });

  const {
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
  } = useEligibilityCalculator(product, sessionKey);

  if (!routeProduct) {
    return <NotFoundPage />;
  }

  const handleChooseBureau = (bureauId: CreditBureauId) => {
    saveCreditReportResult(bureauId);
    setReportOpen(false);
    navigate("/know-your-score");
  };

  return (
    <div className="bg-(--surface-muted)">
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
        <div className="mx-auto flex max-w-3xl flex-col gap-5 py-8 md:py-10">
          <EligibilityProgress currentStep={!contact ? 0 : result ? 2 : 1} />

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

          {/* ── Form — shown after the OTP check ─────────────────────────── */}
          {contact && (
            <form id="eligibility-form" onSubmit={handleSubmit} noValidate className="scroll-mt-28">
              <div className="grid gap-5">

                {/* Card 1 — the loan-specific numbers */}
                <Card
                  title="Loan Details"
                  note="Tell us the numbers behind the loan you have in mind."
                  badge={product.label}
                  icon={Landmark}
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
                  icon={UserRound}
                  footer={
                    <>
                      {submitError && (
                        <div
                          role="alert"
                          className="mb-3.5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium leading-5 text-red-800"
                        >
                          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" strokeWidth={2} aria-hidden="true" />
                          <p>{submitError}</p>
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={submitting}
                        aria-busy={submitting}
                        className={primaryButtonClass}
                      >
                        {submitting ? (
                          <>
                            <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" strokeWidth={2.4} aria-hidden="true" />
                            Checking...
                          </>
                        ) : (
                          <>
                            Check My Loan Eligibility
                            <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                          </>
                        )}
                      </button>

                      <ul className="mt-3.5 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-xs font-medium text-slate-600">
                        {["Free & instant", "No documents needed", "Indicative estimate"].map((item) => (
                          <li key={item} className="flex items-center gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-(--brand-teal-deep)" strokeWidth={2.2} aria-hidden="true" />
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
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold leading-4 text-(--brand-teal-deep)">
                          <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                          Verified via OTP
                        </p>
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
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold leading-4 text-(--brand-teal-deep)">
                          <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                          Verified via OTP
                        </p>
                      </div>
                    </div>

                    <div className="grid items-start gap-5 sm:grid-cols-2">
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
                          <p className="mt-1.5 text-xs leading-4 text-slate-500">You are {age} years old.</p>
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
                          placeholder="300 to 900"
                          aria-invalid={errors.creditScore ? true : undefined}
                          value={form.creditScore}
                          onChange={(event) => set("creditScore", event.target.value.replace(/\D/g, ""))}
                          className={fieldClass(errors.creditScore)}
                        />
                        <FieldError>{errors.creditScore}</FieldError>
                        <button
                          type="button"
                          onClick={() => setReportOpen(true)}
                          className="mt-2 inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-left text-xs font-semibold text-(--brand-navy) underline underline-offset-2 hover:text-(--brand-navy-deep)"
                        >
                          Don't know your score? Check it here
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Consent */}
                    <div className={`rounded-xl border p-4 transition-colors focus-within:border-(--brand-teal-44) ${errors.authorized ? "border-red-300 bg-red-50/40" : "border-(--border-subtle) bg-(--surface-muted)"}`}>
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={form.authorized}
                          onChange={(event) => set("authorized", event.target.checked)}
                          aria-required="true"
                          aria-invalid={errors.authorized ? true : undefined}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-(--brand-navy)"
                        />
                        <span className="text-xs leading-5 text-slate-600">
                          I authorise the website and its partner providers to call or SMS me about this application, and agree to
                          the{" "}
                          <Link to="/terms-of-use" className="font-semibold text-(--brand-navy) underline underline-offset-2">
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

      <CreditReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onChoose={handleChooseBureau}
      />
    </div>
  );
};

export default EligibilityCalculatorPage;
