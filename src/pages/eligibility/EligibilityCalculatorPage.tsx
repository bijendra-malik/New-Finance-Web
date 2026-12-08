import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import NotFoundPage from "../NotFoundPage";
import PageBanner from "../../components/common/PageBanner";
import Container from "../../components/common/Container";
import useSEO from "../../hooks/useSEO";
import { useApplyGate } from "../../hooks/useApplyGate";
import { useSetApplicantPrefill } from "../../context/applicantPrefillContext";
import { SALARIED, SELF_EMPLOYED_BUSINESS } from "../../constants/masters";
import { EMAIL_REGEX, MOBILE_REGEX, ageOn } from "../../utils/validation";
import { DateOfBirthPicker } from "../../components/form/FormControls";
import { formatINRRounded } from "../../utils/formatters";
import {
  CREDIT_SCORE_FLOOR,
  PROJECT_MIN_CONTRIBUTION,
  assetLtvFor,
  commercialEligibility,
  educationEligibility,
  goldEligibility,
  lrdEligibility,
  productByKey,
  productBySlug,
  productPath,
  projectEligibility,
  LRD_ROI,
  LRD_TENURE_YEARS,
  shareEligibility,
  termEligibility,
  tenureText,
  turnoverEligibility,
  workingCapitalEligibility,
  type EligibilityOutcome,
  type ProductSpec,
} from "./models";

import {
  BUSINESS_OCCUPATIONS,
  INCOME_COPY,
  INITIAL_FORM,
  OCCUPATIONS,
  incomeFloorError,
  incomeIsAnnual,
  maxTenureFor,
  num,
  toMonthlyIncome,
  type FormState,
} from "./formState";
import { Card, FieldError, FieldLabel, PlainField } from "./fieldControls";
import { SERIF, fieldClass } from "./formState";
import EligibilityProductFields from "./productFields";
import WorkingCapitalResult from "./WorkingCapitalResult";
import OdCcResult from "./OdCcResult";

type ResultStat = { label: string; value: string };

const EligibilityCalculatorPage = () => {
  const { productSlug: slug } = useParams<{ productSlug: string }>();
  const routeProduct = productBySlug(slug);
  const product = routeProduct ?? productByKey("personal");

  useSEO({
    title: `${product.label} Eligibility Calculator — Check in 2 Minutes`,
    description: `Check how much you may be eligible for on a ${product.label.toLowerCase()}. Free and instant estimate built on your income and obligations — no documents needed.`,
    path: productPath(product.key),
  });

  const { requestApply, gate } = useApplyGate();
  const setApplicantPrefill = useSetApplicantPrefill();

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ outcome: EligibilityOutcome; product: ProductSpec } | null>(null);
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
  const incomeCopy = INCOME_COPY[occupation] ?? INCOME_COPY.Salaried;
  const hasCoApplicant =
    product.key === "home" || product.key === "lap" || product.key === "vehicleLoan" || product.family === "commercial" || product.family === "wc" || product.family === "turnover";
  const coApplicantIncomeField =
    product.family === "commercial" ? "commercialCoApplicant" : "coApplicantIncome";
  const incomeLabel = hasCoApplicant ? `Applicant ${incomeCopy.label}` : incomeCopy.label;
  const incomeHint = incomeCopy.hint;
  const annualProfit = incomeIsAnnual(occupation);
  const applicantIncomeMonthly = toMonthlyIncome(num(form.monthlyIncome), occupation);
  const coApplicantIncomeMonthly = toMonthlyIncome(num(form.coApplicantIncome), form.coApplicantOccupation);
  const commercialCoApplicantMonthly = toMonthlyIncome(
    num(form.commercialCoApplicant),
    form.coApplicantOccupation,
  );
  const age = ageOn(form.dob);
  const tenure = maxTenureFor(product);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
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

  const shownProductKey = useRef(product.key);
  useEffect(() => {
    if (shownProductKey.current === product.key) return;
    shownProductKey.current = product.key;
    setForm(INITIAL_FORM);
    setErrors({});
    setResult(null);
    setSubmitError("");
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [product.key]);

  if (!routeProduct) {
    return <NotFoundPage />;
  }

  const lrdInput = {
    product,
    roi: LRD_ROI,
    monthlyRent: num(form.lrdRent),
    leaseMonths: Math.round(num(form.lrdLeaseYears) * 12),
    propertyValue: num(form.lrdPropertyValue),
    repaymentMonths: LRD_TENURE_YEARS * 12,
    creditScore: num(form.creditScore),
  };
  const computeOutcome = (): EligibilityOutcome => {
    if (product.family === "lrd") {
      return lrdEligibility(lrdInput);
    }

    if (product.family === "education") {
      return educationEligibility({
        product,
        months: tenure,
        courseFees: num(form.eduFees),
        hostelCost: num(form.eduHostel),
        otherCost: num(form.eduOther),
        scholarships: num(form.eduScholarship),
        coApplicantIncome: toMonthlyIncome(num(form.monthlyIncome), form.coApplicantOccupation),
        existingEmi: num(form.existingEmi),
        creditScore: num(form.creditScore),
      });
    }

    if (product.family === "project") {
      return projectEligibility({
        product,
        months: tenure,
        projectCost: num(form.projectCost),
        promoterContribution: num(form.projectContribution),
        monthlyCashFlow: num(form.projectCashFlow),
        creditScore: num(form.creditScore),
      });
    }

    if (product.family === "commercial") {
      return commercialEligibility({
        product,
        months: tenure,
        propertyValue: num(form.propertyValue),
        monthlyRent: num(form.commercialRent),
        monthlyIncome: applicantIncomeMonthly,
        existingEmi: num(form.existingEmi),
        coApplicantIncome: commercialCoApplicantMonthly,
        coApplicantEmi: num(form.coApplicantEmi),
        creditScore: num(form.creditScore),
      });
    }

    if (product.family === "turnover") {
      return turnoverEligibility({
        product,
        turnover: num(form.turnover),
        currentAssets: num(form.wcCurrentAssets),
        currentLiabilities: num(form.wcCurrentLiabilities),
        existingLimit: num(form.wcExistingLimit),
        creditScore: num(form.creditScore),
        applicantIncome: num(form.turnover) / 12,
        applicantEmi: num(form.existingEmi),
        coApplicantIncome: coApplicantIncomeMonthly,
        coApplicantEmi: num(form.coApplicantEmi),
      });
    }

    if (product.family === "gold") {
      return goldEligibility({
        product,
        grams: num(form.goldGrams),
        ratePerGram: num(form.goldRate),
        months: tenure,
        monthlyIncome: applicantIncomeMonthly,
        existingEmi: num(form.existingEmi),
        creditScore: num(form.creditScore),
      });
    }

    if (product.family === "wc") {
      return workingCapitalEligibility({
        product,
        turnover: num(form.turnover),
        stock: num(form.stock),
        debtors: num(form.debtors),
        otherCurrentLiabilities: num(form.otherCurrentLiabilities),
        creditScore: num(form.creditScore),
        existingLimit: num(form.odExistingLimit),
        applicantIncome: num(form.turnover) / 12,
        applicantEmi: num(form.existingEmi),
        coApplicantIncome: coApplicantIncomeMonthly,
        coApplicantEmi: num(form.coApplicantEmi),
      });
    }

    if (product.family === "share") {
      return shareEligibility({
        product,
        marketValue: num(form.shareValue),
        monthlyIncome: applicantIncomeMonthly,
        existingEmi: num(form.existingEmi),
        months: tenure,
        creditScore: num(form.creditScore),
        existingExposure: num(form.shareExposure),
      });
    }

    const asset = product.asset;
    return termEligibility({
      product,
      monthlyIncome: applicantIncomeMonthly,
      existingEmi: num(form.existingEmi),
      coApplicantIncome: coApplicantIncomeMonthly,
      coApplicantEmi: num(form.coApplicantEmi),
      tenureMonths: tenure,
      assetValue: asset ? num(form[asset.field]) : 0,
      assetType: product.key === "lap" ? lapAssetType : undefined,
      cityCategory: product.key === "lap" ? form.lapCity : undefined,
      existingLoanOnAsset: product.key === "lap" ? num(form.lapExistingLoan) : 0,
      rentalIncome: product.key === "lap" && form.lapUsage === "Rented Out" ? num(form.lapRent) : 0,
      creditScore: num(form.creditScore),
    });
  };

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const next: Record<string, string> = {};

    if (product.family === "term") {
      const applicantIncomeError = incomeFloorError(num(form.monthlyIncome), occupation);
      if (applicantIncomeError) next.monthlyIncome = applicantIncomeError;
      if (product.asset && num(form[product.asset.field]) <= 0) {
        next[product.asset.field] = `Enter the ${product.asset.label.toLowerCase()}`;
      }
      if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
      if (product.key === "lap" && form.lapPropertyType === "Other" && !form.lapPropertyOther.trim()) {
        next.lapPropertyOther = "Name the property type";
      }
      if (product.key === "lap" && form.lapUsage === "Rented Out" && num(form.lapRent) <= 0) {
        next.lapRent = "Enter the monthly rent received";
      }
    }
    if (product.family === "lrd") {
      const leaseYears = num(form.lrdLeaseYears);
      if (num(form.lrdRent) <= 0) next.lrdRent = "Enter the monthly rent your tenant pays";
      if (leaseYears <= 0) next.lrdLeaseYears = "Enter the lease left to run in years";
      if (num(form.lrdPropertyValue) <= 0) next.lrdPropertyValue = "Enter the property's market value";
    }
    if (product.family === "education") {
      if (num(form.eduFees) <= 0) next.eduFees = "Enter the course fees";
      const guardianIncomeError = incomeFloorError(
        num(form.monthlyIncome),
        form.coApplicantOccupation,
        "the guardian's",
      );
      if (guardianIncomeError) next.monthlyIncome = guardianIncomeError;
      if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
    }
    if (product.family === "project") {
      if (num(form.projectCost) <= 0) next.projectCost = "Enter the total project cost";
      else if (num(form.projectContribution) <= 0) {
        next.projectContribution = "Enter the promoter's own contribution";
      } else if (num(form.projectContribution) < num(form.projectCost) * PROJECT_MIN_CONTRIBUTION) {
        next.projectContribution = `Promoter contribution must be at least ${Math.round(PROJECT_MIN_CONTRIBUTION * 100)}% of the project cost`;
      }
    }
    if (product.family === "commercial") {
      if (num(form.propertyValue) <= 0) next.propertyValue = "Enter the commercial property's market value";
      const applicantIncomeError = incomeFloorError(
        num(form.monthlyIncome),
        occupation,
        "the applicant's",
      );
      if (applicantIncomeError) next.monthlyIncome = applicantIncomeError;
      if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
    }
    if (product.family === "turnover") {
      if (num(form.turnover) <= 0) next.turnover = "Enter your annual business turnover";
      if (num(form.wcCurrentAssets) <= 0) {
        next.wcCurrentAssets = "Enter the eligible current assets for the working capital gap method";
      }
      if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
    }
    if (product.family === "gold") {
      if (num(form.goldGrams) <= 0) next.goldGrams = "Enter the gold weight in grams";
      if (num(form.goldRate) <= 0) next.goldRate = "Enter the rate per gram";
      const applicantIncomeError = incomeFloorError(num(form.monthlyIncome), occupation);
      if (applicantIncomeError) next.monthlyIncome = applicantIncomeError;
      if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
    }
    if (product.family === "wc") {
      if (num(form.turnover) <= 0) next.turnover = "Enter your annual business turnover";
      if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
    }
    if (hasCoApplicant) {
      const coApplicantIncomeError = incomeFloorError(
        num(form[coApplicantIncomeField]),
        form.coApplicantOccupation,
        "the co-applicant's",
      );
      if (coApplicantIncomeError) next[coApplicantIncomeField] = coApplicantIncomeError;
      if (!form.coApplicantEmi.trim()) next.coApplicantEmi = "Enter the co-applicant's EMIs (0 if none)";
    }
    const score = num(form.creditScore);
    if (!form.creditScore) next.creditScore = "Enter your credit score";
    else if (score < 300 || score > 900) next.creditScore = "Credit scores run from 300 to 900";
    if (product.family === "share") {
      if (num(form.shareValue) <= 0) next.shareValue = "Enter the market value of the shares";
      const applicantIncomeError = incomeFloorError(num(form.monthlyIncome), occupation);
      if (applicantIncomeError) next.monthlyIncome = applicantIncomeError;
      if (!form.existingEmi.trim()) next.existingEmi = "Enter the EMIs you already pay (0 if none)";
    }

    if (!form.dob) next.dob = "Enter your date of birth";
    else if (age < 0) next.dob = "Date of birth cannot be in the future";
    else if (age < 18) next.dob = "You must be at least 18 years old to apply for a loan";
    else if (age > 65) next.dob = "Applicants must be 65 years old or younger";

    if (form.fullName.trim().length < 2) next.fullName = "Enter your full name";
    if (!MOBILE_REGEX.test(form.mobile)) next.mobile = "Enter a valid 10-digit mobile number";
    if (!EMAIL_REGEX.test(form.email.trim())) next.email = "Enter a valid email address";
    if (!form.authorized) next.authorized = "Please accept the terms to continue";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitError("");
    setSubmitting(true);
    try {
      setResult({ outcome: computeOutcome(), product });
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : "We could not check your eligibility just now. Please try again in a moment.",
      );
    } finally {
      setSubmitting(false);
    }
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

  const asset = product.asset;
  const lapAssetType =
    form.lapPropertyType === "Other" ? form.lapPropertyOther.trim() || "Other" : form.lapPropertyType;
  const assetLtv = asset ? assetLtvFor(asset, num(form[asset.field]), lapAssetType, form.lapCity) : 0;

  const incomeNoun = annualProfit ? "net profit a month" : incomeLabel.toLowerCase();
  const lowCreditScore = num(form.creditScore) > 0 && num(form.creditScore) < CREDIT_SCORE_FLOOR;

  const basedOn = result
    ? result.product.family === "education"
      ? `Based on ${formatINRRounded(num(form.eduFees) + num(form.eduHostel) + num(form.eduOther))} of course cost, less ${formatINRRounded(num(form.eduScholarship))} of scholarships${num(form.monthlyIncome) > 0 ? `, and a co-applicant income of ${formatINRRounded(num(form.monthlyIncome))}` : ""}.`
      : result.product.family === "project"
        ? `Based on a ${formatINRRounded(num(form.projectCost))} project with ${formatINRRounded(num(form.projectContribution))} from the promoters.`
        : result.product.family === "commercial"
          ? `Based on a commercial property valued at ${formatINRRounded(num(form.propertyValue))}${num(form.commercialRent) > 0 ? ` let for ${formatINRRounded(num(form.commercialRent))} a month` : ""}.`
          : result.product.family === "turnover"
            ? `Based on ${formatINRRounded(num(form.turnover))} of annual turnover, ${formatINRRounded(num(form.wcCurrentAssets))} of eligible current assets and ${formatINRRounded(num(form.wcCurrentLiabilities))} of current liabilities.`
            : result.product.family === "gold"
              ? `Based on ${form.goldGrams} g of ${form.goldCarat}K gold at ${formatINRRounded(num(form.goldRate))} per gram.`
              : result.product.family === "wc"
                ? `Based on ${formatINRRounded(num(form.turnover))} of annual business turnover, ${formatINRRounded(num(form.stock))} of stock and ${formatINRRounded(num(form.debtors))} of receivables${num(form.otherCurrentLiabilities) > 0 ? `, after ${formatINRRounded(num(form.otherCurrentLiabilities))} of other short-term dues` : ""}.`
                : result.product.family === "lrd"
                  ? `Based on ${formatINRRounded(num(form.lrdRent))} of monthly rent, ${form.lrdLeaseYears} years of lease left and a property valued at ${formatINRRounded(num(form.lrdPropertyValue))}.`
                  : result.product.family === "share"
                    ? `Based on shares worth ${formatINRRounded(num(form.shareValue))} pledged as security.`
                    : result.outcome.credit
                      ? `Based on ${formatINRRounded(applicantIncomeMonthly)} ${incomeNoun}, ${formatINRRounded(num(form.existingEmi) + num(form.coApplicantEmi))} of EMIs and a credit score of ${result.outcome.credit.score}.`
                      : `Based on ${formatINRRounded(applicantIncomeMonthly)} ${incomeNoun} and ${formatINRRounded(num(form.existingEmi) + num(form.coApplicantEmi))} of existing EMIs.`
    : "";

  const caps = [...(result?.outcome.caps ?? [])].sort((a, b) => Number(b.key === "foir") - Number(a.key === "foir"));
  const shownHeadline = result?.outcome.headline ?? 0;
  const shownHeadlineLabel = result?.outcome.eligible
    ? result.product.family === "wc"
      ? result.outcome.headlineLabel
      : "A Bank or NBFC may offer"
    : "Your Estimate";
  const shownEmi = result?.outcome.monthly ?? 0;
  const capacityCap = caps.find((cap) => cap.key === "foir");
  const securityCap = caps.find((cap) => cap.key === "asset" || cap.key === "gold" || cap.key === "cost");
  const capStats: ResultStat[] = caps.map((cap) => ({
    label: cap.key === "foir" ? "Your Eligibility" : cap.label,
    value: formatINRRounded(cap.value),
  }));

  const stats: ResultStat[] = result
    ? result.product.family === "education"
        ? [
          ...capStats,
          { label: "Course cost", value: formatINRRounded(num(form.eduFees) + num(form.eduHostel) + num(form.eduOther)) },
          { label: "Scholarships", value: formatINRRounded(num(form.eduScholarship)) },
          { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
        ]
        : result.product.family === "project"
          ? [
            ...capStats,
            { label: "Project cost", value: formatINRRounded(num(form.projectCost)) },
            { label: "Promoter contribution", value: formatINRRounded(num(form.projectContribution)) },
            { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
          ]
          : result.product.family === "commercial"
            ? [
              ...capStats,
              { label: "Property price", value: formatINRRounded(num(form.propertyValue)) },
              { label: "Down payment", value: formatINRRounded(Math.max(0, num(form.propertyValue) - shownHeadline)) },
              { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
            ]
            : result.product.family === "turnover"
              ? [
                ...capStats,
                { label: result.outcome.monthlyLabel, value: formatINRRounded(shownEmi) },
              ]
              : result.product.family === "lrd"
                ? [
                  ...capStats,
                  { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
                ]
                : result.product.family === "gold"
                  ? [
                    ...capStats,
                    { label: "Gold value", value: formatINRRounded(result.outcome.gold?.value ?? 0) },
                    { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
                  ]
                  : result.product.family === "share"
                    ? [
                      ...capStats,
                      { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
                      ...(result.outcome.share?.existingExposure
                        ? [
                          { label: "Existing LAS exposure", value: formatINRRounded(result.outcome.share.existingExposure) },
                          { label: "Remaining eligibility", value: formatINRRounded(result.outcome.headline) },
                        ]
                        : []),
                    ]
                    : [
                      ...capStats,
                      { label: "Monthly EMI", value: formatINRRounded(shownEmi) },
                      { label: "Total interest", value: formatINRRounded(Math.max(0, shownEmi * result.outcome.months - shownHeadline)) },
                    ]
    : [];

  const summary = stats.filter((stat) => !/^(tenure|interest rate|repayment tenure|remaining lease|rate)$/i.test(stat.label));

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

          {result && (
            /* ── Result — appears under Your Details once the form is sent ── */
            <section id="eligibility-result" className="order-2 w-full scroll-mt-28">
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-(--brand-teal-deep) text-[11px] font-black text-white shadow-(--shadow-xs)"
                >
                  3
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Your Estimate
                </span>
              </div>
              <div className="overflow-hidden rounded-2xl border border-(--border-subtle) bg-white shadow-[0_12px_32px_-24px_rgba(6,106,156,0.5)]">
                <div
                  className="px-6 py-6 text-white md:px-7 md:py-7"
                  style={{
                    background: result.outcome.eligible
                      ? "linear-gradient(135deg,var(--brand-teal-deep) 0%,#13908a 60%,var(--brand-teal) 100%)"
                      : "linear-gradient(135deg,#7c2d12 0%,#b45309 100%)",
                  }}
                >
                  <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                    {result.outcome.eligible
                      ? result.product.family === "turnover"
                        ? "Best case"
                        : shownHeadlineLabel
                      : "Your estimate"}
                  </p>
                  {result.outcome.eligible ? (
                    <p
                      className="mt-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-[28px] font-bold leading-none tabular-nums sm:text-[40px]"
                      style={SERIF}
                    >
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-white/70 sm:text-[12px] sm:tracking-[0.14em]">
                        Approx.
                      </span>
                      <span className="whitespace-nowrap">{formatINRRounded(shownHeadline)}</span>
                    </p>
                  ) : (
                    <p className="mt-2 text-[26px] font-bold leading-tight">We can't estimate an amount yet</p>
                  )}
                  <p className="mt-2 text-[13px] text-white/80">
                    {result.outcome.eligible
                      ? result.product.family === "wc" || result.product.family === "turnover"
                        ? `${result.outcome.roi}% p.a. · reviewed every year`
                        : `${result.outcome.roi}% p.a. · ${tenureText(result.outcome.months)}`
                      : "Adjust a detail or two and check again."}
                  </p>
                </div>

                <div className="p-6 md:p-7">
                  {result.product.family === "wc" && result.outcome.workCapital ? (
                    <OdCcResult data={result.outcome.workCapital} />
                  ) : result.product.family === "turnover" && result.outcome.wcLoan ? (
                    <WorkingCapitalResult data={result.outcome.wcLoan} />
                  ) : result.outcome.eligible && (
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {summary.map((stat) => (
                        <div key={stat.label} className="min-w-0 rounded-xl border border-(--border-subtle) bg-(--surface-muted) px-3.5 py-3">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">{stat.label}</p>
                          <p className="mt-1 text-[15px] font-bold tabular-nums text-(--brand-navy)">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {result.outcome.eligible && caps.length > 1 && result.product.family !== "turnover" && result.product.family !== "wc" && (
                    <p className="mt-2.5 text-[12.5px] leading-5 text-slate-600">
                      {capacityCap && securityCap ? (
                        capacityCap.value > securityCap.value ? (
                          <>
                            Your income can repay {formatINRRounded(capacityCap.value)}, but the security you offer supports
                            only {formatINRRounded(securityCap.value)}. A bank or NBFC can lend up to the lower figure —{" "}
                            <strong className="font-bold text-(--brand-navy)">{formatINRRounded(shownHeadline)}</strong>.
                          </>
                        ) : capacityCap.value < securityCap.value ? (
                          <>
                            The security supports {formatINRRounded(securityCap.value)}, but your income can repay only{" "}
                            {formatINRRounded(capacityCap.value)}. A bank or NBFC can lend up to the lower figure —{" "}
                            <strong className="font-bold text-(--brand-navy)">{formatINRRounded(shownHeadline)}</strong>.
                          </>
                        ) : (
                          <>
                            Your income and the security you offer both support{" "}
                            <strong className="font-bold text-(--brand-navy)">{formatINRRounded(shownHeadline)}</strong>, so
                            that is what a bank or NBFC can lend.
                          </>
                        )
                      ) : (
                        "You get the lowest of these — the smallest figure becomes your estimate."
                      )}
                    </p>
                  )}

                  {result.outcome.message && (
                    <p className={`text-sm leading-6 text-slate-600 ${result.outcome.eligible ? "mt-5" : ""}`}>
                      {result.outcome.message}
                    </p>
                  )}

                  {result.outcome.eligible && lowCreditScore && (
                    <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
                      <p className="text-[13px] leading-5 text-red-700">
                        As per your income, existing EMI obligations and the security offered, the amount a lender may
                        offer is {formatINRRounded(shownHeadline)}. However, your CIBIL score is below{" "}
                        {CREDIT_SCORE_FLOOR}. In such cases, the lender may offer a higher interest rate (ROI), reduce the
                        eligible loan amount, or reject the application altogether. The final decision rests solely with
                        the bank or NBFC.
                      </p>
                      <p className="mt-2 text-[13px] font-semibold leading-5 text-emerald-700">
                        Suggestion:{" "}
                        <Link
                          to="/how-to-improve-credit-score"
                          className="underline underline-offset-2 hover:text-emerald-900"
                        >
                          need to improve your credit score
                        </Link>
                        .
                      </p>
                    </div>
                  )}

                  {result.outcome.suggestions.length > 0 && (
                    <ul className="mt-3 space-y-1.5 rounded-xl bg-amber-50 p-4 text-[13px] leading-5 text-amber-900">
                      {result.outcome.suggestions.map((suggestion) => (
                        <li key={suggestion} className="flex gap-2">
                          <span aria-hidden="true">•</span>
                          <span>{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-3 text-[12px] text-slate-400">{basedOn}</p>

                  {result.product.family === "lrd" && (
                    <p className="mt-3 text-[11px] leading-5 text-slate-400">
                      Loan eligibility shown is indicative and subject to property valuation, tenant profile, lease
                      documentation, lender policies, credit assessment and final approval. Actual loan amount may vary.
                    </p>
                  )}

                  {result.outcome.eligible && (
                    <div className="mt-6 flex flex-col gap-2.5 border-t border-(--border-subtle) pt-5 sm:flex-row">
                      <button
                        type="button"
                        onClick={startApplication}
                        className="flex-1 cursor-pointer rounded-xl px-5 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
                        style={{
                          background:
                            "linear-gradient(135deg,var(--brand-teal-deep) 0%,#13908a 60%,var(--brand-teal) 100%)",
                        }}
                      >
                        Apply for {result.product.label} →
                      </button>
                    </div>
                  )}

                  {result.outcome.eligible && (
                    <p className="mt-4 text-[11px] leading-5 text-slate-400">
                      This is an indicative estimate, not a sanction. Final terms depend on the lender's credit policy,
                      credit bureau report and document verification.
                    </p>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* ── Form — steps 1 and 2, always on the page ─────────────────── */}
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
                        {submitting ? "Checking..." : "Check My Eligibility"}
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
                      <PlainField
                        id="elig-mobile"
                        label="Mobile number"
                        value={form.mobile}
                        onChange={(next) => set("mobile", next.replace(/\D/g, ""))}
                        inputMode="tel"
                        maxLength={10}
                        placeholder="10-Digit Mobile Number"
                        error={errors.mobile}
                        required
                      />
                      <PlainField
                        id="elig-email"
                        label="Email address"
                        value={form.email}
                        onChange={(next) => set("email", next)}
                        inputMode="email"
                        placeholder="you@example.com"
                        error={errors.email}
                        required
                      />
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
                          placeholder="Your Latest Score — 300 To 900"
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
        </div>
      </Container>

      {gate}
    </div>
  );
};

export default EligibilityCalculatorPage;
