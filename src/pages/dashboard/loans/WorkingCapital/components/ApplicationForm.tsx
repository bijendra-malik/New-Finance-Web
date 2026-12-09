import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
  WORKING_CAPITAL_MAX_TENURE_YEARS,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyWorkingCapital } from "../../../../../api/loanApplications";
import type { WorkingCapitalApplication } from "../../../../../api/loanApplications";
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

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's WorkingCapital document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { WorkingCapitalApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: WorkingCapitalApplication) => void;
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
  } = useProductFormState<WorkingCapitalApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.workingCapital,
    maxTenureYears: WORKING_CAPITAL_MAX_TENURE_YEARS,
    sections: ["residence", "business", "collateralProperty"],
    loadCities,
    banks: masters.banks,
    coApplicant: true,
    validateProduct: validateCollateralProperty,
    submit: async () => {
      const application = {
        product: "workingCapital" as const,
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
      const res = await applyWorkingCapital(application);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Working Capital"
      headline="Unlock the best Working Capital offers suitable for your needs from 43+ lenders"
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
          options: masters.workingCapitalTenureYears,
          maxYears: WORKING_CAPITAL_MAX_TENURE_YEARS,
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
          employmentTypeOptions: masters.workingCapitalEmploymentTypes,
          datePickerPortalId: "business-established-datepicker-portal",
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
