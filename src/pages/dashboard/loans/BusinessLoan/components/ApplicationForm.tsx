import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  BUSINESS_LOAN_MAX_TENURE_YEARS,
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
  OTHER_OPTION,
} from "../../../../../constants/masters";
import { addCustomBankName } from "../../../../../api/masters";
import { applyBusinessLoan } from "../../../../../api/loanApplications";
import type { BusinessLoanApplication } from "../../../../../api/loanApplications";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import ProductFormLayout from "../../shared/ProductFormLayout";
import BusinessIncomeSection from "../../shared/BusinessIncomeSection";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Type lives in the API layer now (aligned with the backend's BusinessLoan document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { BusinessLoanApplication };

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: BusinessLoanApplication) => void;
}

type FormData = BaseFormState & EmploymentFormValues;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
  }));

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<BusinessLoanApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.business,
    maxTenureYears: BUSINESS_LOAN_MAX_TENURE_YEARS,
    sections: ["residence", "business"],
    loadCities,
    banks: masters.banks,
    submit: async () => {
      if (form.existingBanksOther.length > 0) {
        await Promise.allSettled(form.existingBanksOther.map((bank) => addCustomBankName(bank)));
      }
      const res = await applyBusinessLoan({
        product: "business" as const,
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
        ...employmentPayload(form),
        loanAmount: form.loanAmount,
        loanTenure:
          form.loanTenureYears === MORE_THAN_TENURE_OPTION ? form.loanTenureYearsCustom : form.loanTenureYears,
        existingEMI: parseInt(form.existingEMI) || 0,
        existingLoanAmount: parseInt(form.existingLoanAmount) || 0,
        existingBanks: stripOther(form.existingBanks),
        otherBankList: form.existingBanksOther,
        existingLoanTypes: stripOther(form.existingLoanTypes),
        otherLoanList: form.existingLoanTypesOther,
      });
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Business Loan"
      headline="Unlock the best Business Loan offers suitable for your needs from 43+ lenders"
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
        tenure={{ options: masters.businessLoanTenureYears, maxYears: BUSINESS_LOAN_MAX_TENURE_YEARS }}
        income={{
          mode: "custom",
          subtitle: "Tell us about your business and income",
          node: (
            <BusinessIncomeSection
              form={form}
              errors={errors}
              set={set}
              masters={masters}
              loadCities={loadCities}
              onPincodeResolved={onPincodeResolved}
              employmentTypeOptions={masters.businessEmploymentTypes}
              onEmploymentTypeChange={setEmploymentType}
              transactionBankOptions={transactionBankOptions}
              addTransactionBank={addTransactionBank}
              removeTransactionBank={removeTransactionBank}
              businessNameLabel="Company Full Name"
              businessNamePlaceholder="Registered Business / Firm Name"
              panPlaceholder="AAAAA9999A"
              establishmentLabel="Date Of Business Establishment"
              priorTurnoverLabel="Prior Year Turnover"
            />
          ),
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
