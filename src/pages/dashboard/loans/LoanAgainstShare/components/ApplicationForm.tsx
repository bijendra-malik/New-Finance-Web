import { useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { LOAN_AGAINST_SHARE_MAX_TENURE_YEARS, LOAN_AMOUNT_RANGES, MORE_THAN_TENURE_OPTION } from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import { AmountField, FieldLabel, TextField } from "../../../../../components/form/FormControls";
import { stripOther } from "../../../../../utils/validation";
import { formatNumber } from "../../../../../utils/formatters";
import { buildProductSections } from "./receiptSections";
import { applyLoanAgainstShare } from "../../../../../api/loanApplications";
import type { LoanAgainstShareApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's LoanAgainstShare document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { LoanAgainstShareApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: LoanAgainstShareApplication) => void;
}

interface ShareFields {
  shareCompanyName: string;
  valueOfOneShare: number;
  quantityOfShare: number;
}

type FormData = BaseFormState & EmploymentFormValues & ShareFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    shareCompanyName: "",
    valueOfOneShare: 0,
    quantityOfShare: 1,
  }));

  const totalShareValue = useMemo(
    () => form.valueOfOneShare * form.quantityOfShare,
    [form.valueOfOneShare, form.quantityOfShare],
  );

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<LoanAgainstShareApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.loanAgainstShare,
    maxTenureYears: LOAN_AGAINST_SHARE_MAX_TENURE_YEARS,
    sections: ["residence", "business"],
    loadCities,
    banks: masters.banks,
    validateProduct: (draft, errors) => {
      if (!draft.shareCompanyName.trim()) errors.shareCompanyName = "Share company name is required";
      if (!draft.valueOfOneShare) errors.valueOfOneShare = "Value of one share is required";
      if (!draft.quantityOfShare) errors.quantityOfShare = "Quantity of share is required";
    },
    submit: async () => {
      const application = {
        product: "loanAgainstShare" as const,
        fullName: form.fullName,
        mobile: form.mobile,
        email: form.email,
        dob: new Date(form.dob).toISOString(),
        panNumber: form.panNumber.toUpperCase(),
        state: form.state,
        city: form.city,
        pincode: form.pincode,
        residenceStatus: form.residenceStatus,
        residenceStatusOther: form.residenceStatusOther,
        shareCompanyName: form.shareCompanyName,
        valueOfOneShare: form.valueOfOneShare,
        quantityOfShare: form.quantityOfShare,
        totalShareValue,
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
      const res = await applyLoanAgainstShare(application);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Loan Against Share"
      headline="Unlock the best Loan Against Share offers suitable for your needs from 43+ lenders"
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
        tenure={{
          options: masters.loanAgainstShareTenureYears,
          maxYears: LOAN_AGAINST_SHARE_MAX_TENURE_YEARS,
        }}
        requirements={{
          after: (
            <>
              <div id="shareCompanyName">
                <FieldLabel label="Share Company Name" required />
                <TextField
                  value={form.shareCompanyName}
                  onChange={(value) => set("shareCompanyName", value)}
                  placeholder="e.g. Reliance Industries"
                  err={errors.shareCompanyName}
                />
              </div>
              <div id="valueOfOneShare">
                <FieldLabel label="Value of one share" required />
                <AmountField
                  value={form.valueOfOneShare === 0 ? "" : String(form.valueOfOneShare)}
                  onChange={(value) => set("valueOfOneShare", parseInt(value) || 0)}
                  placeholder="Enter Amount In INR"
                  err={errors.valueOfOneShare}
                />
              </div>
              <div id="quantityOfShare">
                <FieldLabel label="Quantity of share" required />
                <TextField
                  type="number"
                  value={form.quantityOfShare === 0 ? "" : String(form.quantityOfShare)}
                  onChange={(value) => set("quantityOfShare", Math.max(0, parseInt(value) || 0))}
                  placeholder="e.g. 500"
                  err={errors.quantityOfShare}
                />
              </div>
              <div id="totalShareValue">
                <FieldLabel label="Total Share Value" />
                <TextField
                  value={totalShareValue === 0 ? "" : formatNumber(totalShareValue)}
                  onChange={() => {}}
                  placeholder="Total Market Value"
                  disabled
                />
              </div>
            </>
          ),
        }}
        income={{
          mode: "section",
          employmentTypeOptions: masters.loanAgainstShareEmploymentTypes,
          salaryLabel: "Monthly Net Income",
          salaryError:
            errors.monthlyNetSalary ||
            (form.monthlyNetSalary > 0 && form.monthlyNetSalary < 12000
              ? "Monthly net income must be at least ₹12,000"
              : undefined),
          datePickerPortalId: "las-business-established-datepicker-portal",
        }}
        exposure={{ emiLabel: "Total Existing Monthly EMI" }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
