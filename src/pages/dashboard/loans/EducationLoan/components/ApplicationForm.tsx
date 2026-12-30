import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  EDUCATION_LOAN_MAX_TENURE_YEARS,
  LOAN_AMOUNT_RANGES,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { buildProductSections } from "./receiptSections";
import { applyEducationLoan } from "../../../../../api/loanApplications";
import type { EducationLoanApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";
import EducationFieldsSection from "./EducationFieldsSection";
import ParentDetailsSection from "./ParentDetailsSection";
import {
  initialEducationFields,
  validateEducationLoan,
  type EducationLoanFormData,
} from "./educationLoanFields";
import { buildEducationLoanPayload } from "./educationLoanPayload";

export type { EducationLoanApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: EducationLoanApplication) => void;
}

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<EducationLoanFormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    ...initialEducationFields(),
  }));

  const {
    set, errors, shellProps, mergeForm, setEmploymentType, onPincodeResolved,
  } = useProductFormState<EducationLoanApplication, EducationLoanFormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.education,
    maxTenureYears: EDUCATION_LOAN_MAX_TENURE_YEARS,
    sections: ["residence", "business", "parent"],
    loadCities,
    banks: masters.banks,
    includeBusinessLocation: true,
    personalValidation: false,
    validateProduct: validateEducationLoan,
    submit: async () => {
      const res = await applyEducationLoan(buildEducationLoanPayload(form));
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Education Loan"
      headline="Unlock the best Education Loan offers suitable for your needs from 43+ lenders"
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
        transactionBankOptions={[]}
        addTransactionBank={() => undefined}
        removeTransactionBank={() => undefined}
        mergeForm={mergeForm}
        tenure={{
          options: masters.educationLoanTenureYears,
          maxYears: EDUCATION_LOAN_MAX_TENURE_YEARS,
        }}
        requirements={{
          subtitle: "Tell us about the course you're financing",
          after: (
            <EducationFieldsSection form={form} errors={errors} set={set} masters={masters} />
          ),
        }}
        income={{
          mode: "section",
          title: "Income Details (Self/Father/Mother)",
          subtitle: "Tell us about the co-applicant's employment",
          employmentTypeOptions: masters.homeEmploymentTypes,
          datePickerPortalId: "educationloan-business-established-datepicker-portal",
        }}
        personal={{
          fullNamePlaceholder: "As per Aadhaar Card",
          dobLabel: "Date of Birth (as per aadhar card)",
          panLabel: "PAN Number (if any)",
          panRequired: false,
        }}
        extra={
          <ParentDetailsSection
            form={form}
            errors={errors}
            set={set}
            masters={masters}
            loadCities={loadCities}
            onPincodeResolved={(result) => onPincodeResolved("parent", result)}
          />
        }
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
