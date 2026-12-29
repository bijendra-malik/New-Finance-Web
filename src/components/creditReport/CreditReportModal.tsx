import { useEffect, useState, type SubmitEvent } from "react";
import { ArrowLeft, Check, Loader2, ShieldCheck, X } from "lucide-react";
import Modal from "../ui/Modal";
import {
  CREDIT_BUREAUS,
  type CreditBureauId,
  type CreditBureauOption,
} from "../../constants/creditBureaus";
import {
  createCreditScoreOrder,
  getCreditScoreOrderStatus,
  getCreditScoreProducts,
  readCreditScoreError,
} from "../../api/creditScore";
import {
  extractOrderDetails,
  mergeCreditScoreProducts,
  mergeOrderStatus,
  saveCreditOrderReturnPath,
  submitPayuCheckout,
  type CreditReportOrder,
} from "./creditReportStore";

interface CreditReportModalProps {
  open: boolean;
  onClose: () => void;
  onChoose?: (bureauId: CreditBureauId) => void;
  onOrderCreated?: (order: CreditReportOrder) => void;
  initialBureauId?: CreditBureauId | null;
  bureaus?: readonly CreditBureauOption[];
}

type ModalStep = "bureau" | "details";

interface OrderFormValues {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  consent: boolean;
}

const EMPTY_FORM: OrderFormValues = {
  firstName: "",
  lastName: "",
  mobile: "",
  email: "",
  consent: false,
};

const MOBILE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateForm = (values: OrderFormValues): Record<string, string> => {
  const errors: Record<string, string> = {};
  if (!values.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Enter your last name.";
  if (!MOBILE_RE.test(values.mobile.trim())) errors.mobile = "Enter a valid 10-digit mobile number.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.consent) errors.consent = "Please accept the consent to proceed.";
  return errors;
};

interface CreditReportModalBodyProps {
  onClose: () => void;
  onChoose?: (bureauId: CreditBureauId) => void;
  onOrderCreated?: (order: CreditReportOrder) => void;
  initialBureauId: CreditBureauId | null;
  bureausProp?: readonly CreditBureauOption[];
}

const CreditReportModalBody = ({
  onClose,
  onChoose,
  onOrderCreated,
  initialBureauId,
  bureausProp,
}: CreditReportModalBodyProps) => {
  const [step, setStep] = useState<ModalStep>(initialBureauId ? "details" : "bureau");
  const [selectedId, setSelectedId] = useState<CreditBureauId | null>(initialBureauId);
  const [fetchedBureaus, setFetchedBureaus] = useState<readonly CreditBureauOption[] | null>(null);
  const [productsDone, setProductsDone] = useState(Boolean(bureausProp));

  const [form, setForm] = useState<OrderFormValues>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (bureausProp) return;
    let active = true;
    getCreditScoreProducts()
      .then((response) => {
        if (!active) return;
        setFetchedBureaus(mergeCreditScoreProducts(response));
      })
      .catch(() => {
        // Keep default CREDIT_BUREAUS if products API is unavailable.
      })
      .finally(() => {
        if (active) setProductsDone(true);
      });
    return () => {
      active = false;
    };
  }, [bureausProp]);

  const liveBureaus = bureausProp ?? fetchedBureaus ?? CREDIT_BUREAUS;
  const productsLoading = !bureausProp && !productsDone;
  const selected = liveBureaus.find((bureau) => bureau.id === selectedId) ?? null;

  const handleNextStep = () => {
    if (!selectedId) return;
    setFieldErrors({});
    setSubmitError(null);
    setStep("details");
  };

  const updateField = <K extends keyof OrderFormValues>(key: K, value: OrderFormValues[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmitOrder = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedId || submitting) return;

    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setFieldErrors({});

    try {
      const response = await createCreditScoreOrder({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        mobile: form.mobile.trim(),
        email: form.email.trim(),
        bureau: selectedId,
        consent: form.consent,
      });

      let order = extractOrderDetails(response, selectedId, liveBureaus);

      if (order.orderId) {
        try {
          const statusRes = await getCreditScoreOrderStatus(order.orderId);
          order = mergeOrderStatus(order, statusRes);
        } catch {
        }
      }

      if (onOrderCreated) {
        onOrderCreated(order);
      } else if (onChoose) {
        onChoose(selectedId);
      }

      if (order.payuAction && order.payuParams) {
        saveCreditOrderReturnPath(window.location.pathname + window.location.search);
        submitPayuCheckout(order.payuAction, order.payuParams);
        return;
      }

      onClose();
    } catch (error) {
      const failure = readCreditScoreError(error);
      setSubmitError(failure.message);
      if (failure.fieldErrors) {
        setFieldErrors(failure.fieldErrors);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        className="relative shrink-0 overflow-hidden px-4 py-4 pr-14 text-white sm:px-7 sm:py-5 sm:pr-16"
        style={{ background: "linear-gradient(125deg,#0b1730 0%,#123f6b 50%,#0f7ba8 78%,#17a08a 100%)" }}
      >
        <div className="flex min-w-0 items-start gap-3.5 sm:items-center sm:gap-4">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/12 shadow-inner shadow-white/10 backdrop-blur-sm sm:h-12 sm:w-12"
            aria-hidden="true"
          >
            <ShieldCheck className="h-5 w-5 text-(--brand-yellow) sm:h-6 sm:w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-(--brand-yellow)" aria-hidden="true" />
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-(--brand-yellow) sm:text-[11px]">
                {step === "bureau" ? "Credit score & report" : `Step 2 of 2 · ${selected?.shortName ?? ""}`}
              </p>
            </div>
            <h2
              id="credit-report-modal-title"
              className="mt-1 text-[20px] font-extrabold leading-tight tracking-tight text-white sm:text-[24px]"
            >
              {step === "bureau" ? "Choose Your Credit Bureau" : "Enter Your Details"}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[11.5px] leading-snug text-white/85 sm:text-[12.5px]">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                Soft Enquiry · No Score Impact
              </span>
              <span className="text-white/80">
                {step === "bureau"
                  ? "Compare both RBI-licensed bureaus below."
                  : `${selected?.name ?? "Selected bureau"} · ${selected?.priceLabel ?? ""}`}
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 shrink-0 cursor-pointer rounded-xl border border-white/25 bg-white/10 p-2 text-white/80 transition-colors hover:border-white/40 hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:right-4 sm:top-4"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {step === "bureau" ? (
        <>
          <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50 px-4 py-5">
            {productsLoading && (
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-(--brand-navy)" aria-hidden="true" />
                Loading latest bureau pricing…
              </p>
            )}
            <fieldset>
              <legend className="sr-only">Choose a credit bureau</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {liveBureaus.map((bureau, index) => {
                  const isSelected = selectedId === bureau.id;
                  return (
                    <label key={bureau.id} className="relative block cursor-pointer">
                      <input
                        type="radio"
                        name="credit-bureau"
                        value={bureau.id}
                        checked={isSelected}
                        onChange={() => setSelectedId(bureau.id)}
                        autoFocus={index === 0}
                        className="peer sr-only"
                      />
                      <div
                        className={`flex h-full flex-col rounded-2xl border-2 bg-white p-3.5 transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-(--brand-teal) peer-focus-visible:ring-offset-2 sm:p-5 ${
                          isSelected
                            ? "border-(--brand-teal) shadow-[0_14px_32px_-22px_rgba(15,127,122,0.7)]"
                            : "border-slate-200 hover:border-(--brand-teal)/50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span
                              className={`inline-flex rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.1em] sm:px-2.5 sm:text-[10px] ${
                                isSelected
                                  ? "bg-(--brand-teal) text-white"
                                  : "bg-(--brand-teal-14) text-(--brand-navy)"
                              }`}
                            >
                              {bureau.badge}
                            </span>
                            <h3 className="mt-2 text-[15px] font-extrabold leading-tight text-slate-900 sm:text-base">
                              {bureau.name}
                            </h3>
                          </div>
                          <div className="w-[58px] shrink-0 text-right sm:w-auto">
                            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                              Report price
                            </p>
                            <p className="mt-0.5 text-[23px] font-extrabold leading-none text-(--brand-navy) sm:text-[26px]">
                              {bureau.priceLabel}
                            </p>
                          </div>
                        </div>

                        <p className="mt-2 text-[12.5px] leading-5 text-slate-500">{bureau.summary}</p>

                        <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
                          Advantages
                        </p>
                        <ul className="mt-2 flex-1 space-y-2">
                          {bureau.advantages.map((advantage) => (
                            <li
                              key={advantage}
                              className="flex items-start gap-2 text-[12.5px] leading-5 text-slate-700"
                            >
                              <Check
                                className="mt-1 h-3.5 w-3.5 shrink-0 text-(--brand-teal-deep)"
                                strokeWidth={2.8}
                                aria-hidden="true"
                              />
                              {advantage}
                            </li>
                          ))}
                        </ul>

                        <span
                          aria-hidden="true"
                          className={`mt-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-extrabold ${
                            isSelected ? "bg-(--brand-teal) text-white" : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {isSelected ? "Selected" : "Select this bureau"}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-4">
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-[13px] font-bold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)/40"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                disabled={!selectedId}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-44) disabled:cursor-not-allowed disabled:opacity-50"
                style={{
                  background: "linear-gradient(135deg, var(--brand-teal) 0%, var(--brand-navy) 100%)",
                }}
              >
                {selected ? `Continue with ${selected.shortName} · ${selected.priceLabel}` : "Choose a bureau"}
              </button>
            </div>
          </div>
        </>
      ) : (
        <form onSubmit={handleSubmitOrder} noValidate className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50 px-4 py-5 sm:px-6">
            {submitError && (
              <div
                role="alert"
                className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
              >
                {submitError}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="credit-order-first-name"
                  className="block text-xs font-bold text-slate-700"
                >
                  First Name
                </label>
                <input
                  id="credit-order-first-name"
                  type="text"
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                  placeholder="First Name as per PAN"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-(--brand-teal) focus:outline-none focus:ring-2 focus:ring-(--brand-teal)/20"
                />
                {fieldErrors.firstName && (
                  <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.firstName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="credit-order-last-name"
                  className="block text-xs font-bold text-slate-700"
                >
                  Last Name
                </label>
                <input
                  id="credit-order-last-name"
                  type="text"
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                  placeholder="Last Name as per PAN"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-(--brand-teal) focus:outline-none focus:ring-2 focus:ring-(--brand-teal)/20"
                />
                {fieldErrors.lastName && (
                  <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.lastName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="credit-order-mobile"
                  className="block text-xs font-bold text-slate-700"
                >
                  Mobile Number
                </label>
                <input
                  id="credit-order-mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  autoComplete="tel"
                  value={form.mobile}
                  onChange={(e) => updateField("mobile", e.target.value.replace(/\D/g, ""))}
                  placeholder="10-digit mobile"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-(--brand-teal) focus:outline-none focus:ring-2 focus:ring-(--brand-teal)/20"
                />
                {fieldErrors.mobile && (
                  <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.mobile}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="credit-order-email"
                  className="block text-xs font-bold text-slate-700"
                >
                  Email Address
                </label>
                <input
                  id="credit-order-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-(--brand-teal) focus:outline-none focus:ring-2 focus:ring-(--brand-teal)/20"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs font-semibold text-red-600">{fieldErrors.email}</p>
                )}
              </div>
            </div>

            <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-xs leading-5 text-slate-600">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => updateField("consent", e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-(--brand-teal)"
              />
              <span>
                I authorise Indexia Finance to fetch my{" "}
                <strong className="font-bold text-slate-800">{selected?.name ?? "credit"}</strong>{" "}
                report using a soft enquiry. This will not affect my credit score.
              </span>
            </label>
            {fieldErrors.consent && (
              <p className="mt-1.5 text-xs font-semibold text-red-600">{fieldErrors.consent}</p>
            )}
          </div>

          <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-4">
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setStep("bureau")}
                disabled={submitting}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[13px] font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal-44) disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                  background: "linear-gradient(135deg, var(--brand-teal) 0%, var(--brand-navy) 100%)",
                }}
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {submitting
                  ? "Creating order…"
                  : `Create order · ${selected?.priceLabel ?? ""}`}
              </button>
            </div>
          </div>
        </form>
      )}
    </>
  );
};

const CreditReportModal = ({
  open,
  onClose,
  onChoose,
  onOrderCreated,
  initialBureauId = null,
  bureaus,
}: CreditReportModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    labelledBy="credit-report-modal-title"
    maxWidth="max-w-2xl"
  >
    {open && (
      <CreditReportModalBody
        key={initialBureauId ?? "pick"}
        onClose={onClose}
        onChoose={onChoose}
        onOrderCreated={onOrderCreated}
        initialBureauId={initialBureauId}
        bureausProp={bureaus}
      />
    )}
  </Modal>
);

export default CreditReportModal;
