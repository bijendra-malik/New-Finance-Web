import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { FORM } from "../../../../../constants/formStyles";
import { OTHER_OPTION } from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import { FieldLabel, FormCard, SelectField, SelectWithOther } from "../../../../../components/form/FormControls";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyCreditCard } from "../../../../../api/loanApplications";
import type { CreditCardApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's CreditCard document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { CreditCardApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: CreditCardApplication) => void;
}

interface CardFields {
  hasActiveCard: string;
  applyForBank: string;
  applyForBankOther: string;
}

type FormData = BaseFormState & EmploymentFormValues & CardFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    hasActiveCard: "",
    applyForBank: "",
    applyForBankOther: "",
  }));

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<CreditCardApplication, FormData>({
    form,
    setForm,
    sections: ["residence", "business"],
    loadCities,
    banks: masters.banks,
    // A credit card has no loan amount or tenure, and no 70% FOIR rule.
    foirCheck: false,
    personalValidation: { maxAge: 65 },
    validateProduct: (draft, errors) => {
      if (!draft.hasActiveCard) errors.hasActiveCard = "Select whether you have an active credit card";
      if (!draft.applyForBank) errors.applyForBank = "Select the bank you wish to apply for";
      else if (draft.applyForBank === OTHER_OPTION && !draft.applyForBankOther.trim())
        errors.applyForBankOther = "Please mention bank name";
    },
    submit: async () => {
      const app = {
        product: "creditCard" as const,
        fullName: form.fullName,
        mobile: form.mobile,
        email: form.email,
        dob: new Date(form.dob).toISOString(),
        panNumber: form.panNumber.toUpperCase(),
        state: form.state,
        city: form.city,
        pincode: form.pincode,
        residenceStatus: form.residenceStatus === OTHER_OPTION ? OTHER_OPTION : form.residenceStatus,
        residenceStatusOther:
          form.residenceStatus === OTHER_OPTION ? form.residenceStatusOther.trim() || undefined : undefined,
        existingEMI: parseInt(form.existingEMI) || 0,
        existingLoanAmount: parseInt(form.existingLoanAmount) || 0,
        existingBanks: stripOther(form.existingBanks),
        otherBankList: form.existingBanksOther,
        existingLoanTypes: stripOther(form.existingLoanTypes),
        otherLoanList: form.existingLoanTypesOther,
        hasActiveCard: form.hasActiveCard || undefined,
        applyForBank: form.applyForBank
          ? form.applyForBank === OTHER_OPTION
            ? OTHER_OPTION
            : form.applyForBank
          : undefined,
        applyForBankOther: form.applyForBank === OTHER_OPTION ? form.applyForBankOther.trim() || undefined : undefined,
        ...employmentPayload(form),
      };
      const res = await applyCreditCard(app);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Credit Card"
      headline="Unlock the best Credit Card offers suitable for your needs from 43+ lenders"
      buildSections={buildProductSections}
      {...shellProps}
    >
      <ProductFormLayout
        form={form}
        errors={errors}
        set={set}
        masters={masters}
        loadCities={loadCities}
        onPincodeResolved={onPincodeResolved}
        onEmploymentTypeChange={setEmploymentType}
        onClearTransactionBanks={() => setForm((previous) => ({ ...previous, transactionBanks: [] }))}
        transactionBankOptions={transactionBankOptions}
        addTransactionBank={addTransactionBank}
        removeTransactionBank={removeTransactionBank}
        mergeForm={mergeForm}
        requirements={false}
        top={
          <FormCard title="Credit Card Details" subtitle="Tell us about your credit card preferences">
            <div className={FORM.grid}>
              <div id="hasActiveCard">
                <FieldLabel label="Do You Have Any Active Credit Card at Present?" required />
                <SelectField
                  value={form.hasActiveCard}
                  onChange={(value) => set("hasActiveCard", value)}
                  options={masters.yesNo}
                  placeholder="Select"
                  err={errors.hasActiveCard}
                />
              </div>
              <SelectWithOther
                id="applyForBank"
                label="Wish to Apply for (Bank Name)"
                required
                value={form.applyForBank}
                onChange={(value) => {
                  set("applyForBank", value);
                  if (value !== OTHER_OPTION) set("applyForBankOther", "");
                }}
                options={masters.banks}
                placeholder="Select Bank"
                err={errors.applyForBank}
                otherId="applyForBankOther"
                otherLabel="Wish to apply for (Bank Name)"
                otherValue={form.applyForBankOther}
                onOtherChange={(value) => set("applyForBankOther", value)}
                otherPlaceholder="Enter bank name"
                otherErr={errors.applyForBankOther}
              />
            </div>
          </FormCard>
        }
        income={{
          mode: "section",
          employmentTypeOptions: masters.homeEmploymentTypes,
          datePickerPortalId: "creditcard-business-established-datepicker-portal",
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
