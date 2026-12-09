import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  LOAN_AGAINST_PROPERTY_MAX_TENURE_YEARS,
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyLoanAgainstProperty } from "../../../../../api/loanApplications";
import type { LoanAgainstPropertyApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { CollateralPropertySection } from "../../shared/CollateralPropertySection";
import {
  collateralPropertyPayload,
  initialCollateralPropertyFields,
  validateCollateralProperty,
  type CollateralPropertyFields,
} from "../../shared/collateralProperty";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's LoanAgainstProperty document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { LoanAgainstPropertyApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: LoanAgainstPropertyApplication) => void;
}

type FormData = BaseFormState & EmploymentFormValues & CollateralPropertyFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    ...initialCollateralPropertyFields(),
  }));

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<LoanAgainstPropertyApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.loanAgainstProperty,
    maxTenureYears: LOAN_AGAINST_PROPERTY_MAX_TENURE_YEARS,
    sections: ["residence", "business", "collateralProperty"],
    loadCities,
    banks: masters.banks,
    coApplicant: true,
    includeBusinessLocation: true,
    untouchEmploymentFields: false,
    validateProduct: validateCollateralProperty,
    submit: async () => {
      const application = {
        product: "lap" as const,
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
        ...collateralPropertyPayload(form),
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
      const res = await applyLoanAgainstProperty(application);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Loan Against Property"
      headline="Unlock the best Loan Against Property offers suitable for your needs from 43+ lenders"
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
          label: "Required Loan Tenure (not less than 3 year)",
          options: masters.loanAgainstPropertyTenureYears,
          maxYears: LOAN_AGAINST_PROPERTY_MAX_TENURE_YEARS,
        }}
        requirements={{
          after: (
            <CollateralPropertySection
              form={form}
              errors={errors}
              set={set}
              masters={masters}
              loadCities={loadCities}
              onPincodeResolved={onPincodeResolved}
            />
          ),
        }}
        income={{
          mode: "section",
          employmentTypeOptions: masters.loanAgainstPropertyEmploymentTypes,
          datePickerPortalId: "lap-business-established-datepicker-portal",
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
