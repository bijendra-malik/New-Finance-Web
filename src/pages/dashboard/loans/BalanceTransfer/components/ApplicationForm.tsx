import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  BALANCE_TRANSFER_MAX_TENURE_YEARS,
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
  OTHER_OPTION,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import {
  employmentPayload,
  type EmploymentFormValues,
} from "../../../../../components/form/employmentForm";
import { AmountField, FieldLabel, SelectWithOther } from "../../../../../components/form/FormControls";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyBalanceTransfer } from "../../../../../api/loanApplications";
import type { BalanceTransferApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's BalanceTransfer document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { BalanceTransferApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: BalanceTransferApplication) => void;
}

interface TransferFields {
  balanceTransferType: string;
  balanceTransferTypeOther: string;
  currentPropertyValue: string;
  topUpAmount: string;
}

type FormData = BaseFormState & EmploymentFormValues & TransferFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    balanceTransferType: "",
    balanceTransferTypeOther: "",
    currentPropertyValue: "",
    topUpAmount: "",
  }));

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<BalanceTransferApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.balanceTransfer,
    maxTenureYears: BALANCE_TRANSFER_MAX_TENURE_YEARS,
    sections: ["residence", "business"],
    loadCities,
    banks: masters.banks,
    coApplicant: true,
    includeBusinessLocation: true,
    validateProduct: (draft, errors) => {
      if (!draft.balanceTransferType) errors.balanceTransferType = "Type of balance transfer is required";
      else if (draft.balanceTransferType === OTHER_OPTION && !draft.balanceTransferTypeOther.trim())
        errors.balanceTransferTypeOther = "Please mention type of balance transfer";

      if (draft.currentPropertyValue.trim()) {
        const value = parseInt(draft.currentPropertyValue);
        if (value < 100000) errors.currentPropertyValue = "Minimum property value is ₹1,00,000";
        else if (value > 1000000000) errors.currentPropertyValue = "Property value cannot exceed ₹1,00,00,00,000";
      }

      if (draft.topUpAmount.trim()) {
        const topUp = parseInt(draft.topUpAmount);
        if (topUp < 1000) errors.topUpAmount = "Minimum top-up amount is ₹1,000";
        else if (topUp > 1000000000) errors.topUpAmount = "Top-up amount cannot exceed ₹1,00,00,00,000";
      }
    },
    submit: async () => {
      const application = {
        product: "balanceTransfer" as const,
        fullName: form.fullName,
        mobile: form.mobile,
        email: form.email,
        dob: new Date(form.dob).toISOString(),
        panNumber: form.panNumber.toUpperCase(),
        coApplicantFullName: form.coApplicantFullName.trim() || undefined,
        coApplicantMobile: form.coApplicantMobile.trim() || undefined,
        coApplicantEmail: form.coApplicantEmail.trim() || undefined,
        coApplicantDob: form.coApplicantDob ? new Date(form.coApplicantDob).toISOString() : undefined,
        coApplicantPan: form.coApplicantPan.trim().toUpperCase() || undefined,
        coApplicantIncome: parseInt(form.coApplicantIncome) || 0,
        coApplicantEmi: parseInt(form.coApplicantEmi) || 0,
        state: form.state,
        city: form.city,
        pincode: form.pincode,
        residenceStatus: form.residenceStatus,
        residenceStatusOther: form.residenceStatusOther,
        balanceTransferType: form.balanceTransferType,
        balanceTransferTypeOther:
          form.balanceTransferType === OTHER_OPTION
            ? form.balanceTransferTypeOther.trim() || undefined
            : undefined,
        currentPropertyValue: form.currentPropertyValue.trim() ? parseInt(form.currentPropertyValue) : undefined,
        topUpAmount: form.topUpAmount.trim() ? parseInt(form.topUpAmount) : undefined,
        ...employmentPayload(form),
        loanAmount: form.loanAmount,
        loanTenure: form.loanTenureYears === MORE_THAN_TENURE_OPTION ? form.loanTenureYearsCustom : form.loanTenureYears,
        existingEMI: parseInt(form.existingEMI) || 0,
        existingLoanAmount: parseInt(form.existingLoanAmount) || 0,
        existingBanks: stripOther(form.existingBanks),
        otherBankList: form.existingBanksOther,
        existingLoanTypes: stripOther(form.existingLoanTypes),
        otherLoanList: form.existingLoanTypesOther,
      };
      const res = await applyBalanceTransfer(application);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Balance Transfer"
      headline="Unlock the best Balance Transfer offers suitable for your needs from 43+ lenders"
      buildSections={buildProductSections}
      {...shellProps}
    >
      <ProductFormLayout
        coApplicant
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
        tenure={{
          label: "Balance Transfer Tenure (in years)",
          options: masters.balanceTransferTenureYears,
          maxYears: BALANCE_TRANSFER_MAX_TENURE_YEARS,
        }}
        requirements={{
          title: "Transfer Requirements",
          subtitle: "Tell us about the loan you want to transfer",
          before: (
            <>
              <SelectWithOther
                id="balanceTransferType"
                label="Type of Balance Transfer"
                required
                value={form.balanceTransferType}
                onChange={(value) => {
                  set("balanceTransferType", value);
                  if (value !== OTHER_OPTION) set("balanceTransferTypeOther", "");
                }}
                options={masters.existingLoanTypes}
                err={errors.balanceTransferType}
                otherId="balanceTransferTypeOther"
                otherLabel="Mention Type of Balance Transfer"
                otherValue={form.balanceTransferTypeOther}
                onOtherChange={(value) => set("balanceTransferTypeOther", value)}
                otherPlaceholder="Enter loan type"
                otherErr={errors.balanceTransferTypeOther}
              />
              <div id="currentPropertyValue">
                <FieldLabel label="Current Value of Property (approx) - if secured" />
                <AmountField
                  value={form.currentPropertyValue}
                  onChange={(value) => set("currentPropertyValue", value.replace(/\D/g, ""))}
                  placeholder="Enter Amount In INR"
                  err={errors.currentPropertyValue}
                />
              </div>
            </>
          ),
          after: (
            <div id="topUpAmount">
              <FieldLabel label="Top-up Amount (if any)" />
              <AmountField
                value={form.topUpAmount}
                onChange={(value) => set("topUpAmount", value.replace(/\D/g, ""))}
                placeholder="Enter Amount In INR"
                err={errors.topUpAmount}
              />
            </div>
          ),
        }}
        income={{
          mode: "section",
          employmentTypeOptions: masters.homeEmploymentTypes,
          datePickerPortalId: "balance-transfer-business-established-datepicker-portal",
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
