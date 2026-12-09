import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { applyPersonalLoan } from "../../../../../api/loanApplications";
import { addCustomBankName } from "../../../../../api/masters";
import type { PersonalLoanApplication } from "../../../../../api/loanApplications";
import { LOAN_AMOUNT_RANGES, PERSONAL_LOAN_MAX_TENURE_YEARS } from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { salariedEmploymentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: PersonalLoanApplication) => void;
}

type FormData = BaseFormState & EmploymentFormValues;

const HEADLINE = "Unlock the best Personal Loan offers suitable for your needs from 43+ lenders";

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
  } = useProductFormState<PersonalLoanApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.personal,
    maxTenureYears: PERSONAL_LOAN_MAX_TENURE_YEARS,
    sections: ["residence"],
    loadCities,
    banks: masters.banks,
    employmentValidation: "salaried",
    submit: async () => {
      if (form.existingBanksOther.length > 0) {
        await Promise.allSettled(form.existingBanksOther.map((bank) => addCustomBankName(bank)));
      }
      const { monthlyNetSalary, ...employment } = salariedEmploymentPayload(form);
      const res = await applyPersonalLoan({
        product: "personal",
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
        employmentType: form.employmentType,
        ...employment,
        monthlySalary: monthlyNetSalary,
        loanAmount: form.loanAmount,
        loanTenure: form.loanTenureYears,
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
      productName="Personal Loan"
      headline={HEADLINE}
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
          options: masters.personalLoanTenureYears,
          maxYears: PERSONAL_LOAN_MAX_TENURE_YEARS,
          allowOther: false,
        }}
        income={{ mode: "inline-salaried", employmentTypeOptions: masters.personalEmploymentTypes }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
