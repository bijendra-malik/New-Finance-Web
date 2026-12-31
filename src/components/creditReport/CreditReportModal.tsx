import { useEffect, useState, type SubmitEvent } from "react";
import Modal from "../ui/Modal";
import {
  CREDIT_BUREAUS,
  type CreditBureauId,
  type CreditBureauOption,
} from "../../constants/creditBureaus";
import {
  createCreditScoreOrder,
  getCreditScoreProducts,
  readCreditScoreError,
} from "../../api/creditScore";
import {
  extractOrderDetails,
  mergeCreditScoreProducts,
  saveCreditOrderReturnPath,
  savePendingPayment,
  submitPayuCheckout,
  type CreditReportOrder,
} from "./creditReportStore";
import CreditReportHeader from "./CreditReportHeader";
import CreditReportBureauStep from "./CreditReportBureauStep";
import CreditReportDetailsForm from "./CreditReportDetailsForm";
import {
  EMPTY_FORM,
  validateForm,
  type ModalStep,
  type OrderFormValues,
} from "./creditReportValidation";

interface CreditReportModalProps {
  open: boolean;
  onClose: () => void;
  onChoose?: (bureauId: CreditBureauId) => void;
  onOrderCreated?: (order: CreditReportOrder) => void;
  initialBureauId?: CreditBureauId | null;
  bureaus?: readonly CreditBureauOption[];
}

interface CreditReportModalBodyProps {
  onClose: () => void;
  initialBureauId: CreditBureauId | null;
  bureausProp?: readonly CreditBureauOption[];
}

const CreditReportModalBody = ({
  onClose,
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
  const [submitStage, setSubmitStage] = useState<"idle" | "creating" | "redirecting">("idle");
  const submitting = submitStage !== "idle";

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

    setSubmitStage("creating");
    setSubmitError(null);
    setFieldErrors({});
    let redirecting = false;

    try {
      const response = await createCreditScoreOrder({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        mobile: form.mobile.trim(),
        email: form.email.trim(),
        bureau: selectedId,
        consent: form.consent,
      });

      const order = extractOrderDetails(response, selectedId, liveBureaus);

      if (!order.payuAction || !order.payuParams) {
        setSubmitError("Payment gateway details were not returned. Please try again.");
        return;
      }

      redirecting = true;
      setSubmitStage("redirecting");
      saveCreditOrderReturnPath(window.location.pathname + window.location.search);
      savePendingPayment(order.orderId, order.payuAction, order.payuParams);
      submitPayuCheckout(order.payuAction, order.payuParams);
    } catch (error) {
      redirecting = false;
      const failure = readCreditScoreError(error);
      setSubmitError(failure.message);
      if (failure.fieldErrors) {
        setFieldErrors(failure.fieldErrors);
      }
    } finally {
      if (!redirecting) {
        setSubmitStage("idle");
      }
    }
  };

  return (
    <>
      <CreditReportHeader step={step} selected={selected} onClose={onClose} />

      {step === "bureau" ? (
        <CreditReportBureauStep
          liveBureaus={liveBureaus}
          productsLoading={productsLoading}
          selectedId={selectedId}
          selected={selected}
          onSelect={setSelectedId}
          onClose={onClose}
          onNext={handleNextStep}
        />
      ) : (
        <CreditReportDetailsForm
          form={form}
          fieldErrors={fieldErrors}
          submitError={submitError}
          selected={selected}
          submitStage={submitStage}
          submitting={submitting}
          updateField={updateField}
          onBack={() => setStep("bureau")}
          onSubmit={handleSubmitOrder}
        />
      )}
    </>
  );
};

const CreditReportModal = ({
  open,
  onClose,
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
        initialBureauId={initialBureauId}
        bureausProp={bureaus}
      />
    )}
  </Modal>
);

export default CreditReportModal;
