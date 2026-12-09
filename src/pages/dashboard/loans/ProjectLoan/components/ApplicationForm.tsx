import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
  OTHER_OPTION,
  PROJECT_LOAN_MAX_TENURE_YEARS,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import { AmountField, FieldLabel, SelectWithOther } from "../../../../../components/form/FormControls";
import { DateField } from "../../../../../components/form/DateField";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyProjectLoan } from "../../../../../api/loanApplications";
import type { ProjectLoanApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's ProjectLoan document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { ProjectLoanApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: ProjectLoanApplication) => void;
}

interface ProjectFields {
  projectType: string;
  projectTypeOther: string;
  totalProjectCost: string;
  projectStartDate: string;
  projectCompletionDate: string;
  ownInvestment: string;
}

type FormData = BaseFormState & EmploymentFormValues & ProjectFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    projectType: "",
    projectTypeOther: "",
    totalProjectCost: "",
    projectStartDate: "",
    projectCompletionDate: "",
    ownInvestment: "",
  }));

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const projectDateMin = new Date(today.getFullYear() - 10, 0, 1);
  const projectDateMax = new Date(today.getFullYear() + 15, 11, 31);

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<ProjectLoanApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.project,
    maxTenureYears: PROJECT_LOAN_MAX_TENURE_YEARS,
    sections: ["residence", "business"],
    loadCities,
    banks: masters.banks,
    validateProduct: (draft, errors) => {
      if (!draft.projectType) errors.projectType = "Project type is required";
      else if (draft.projectType === OTHER_OPTION && !draft.projectTypeOther.trim())
        errors.projectTypeOther = "Please mention project type";
      if (!draft.totalProjectCost.trim()) errors.totalProjectCost = "Total project cost is required";
      else if (parseInt(draft.totalProjectCost) <= 0) errors.totalProjectCost = "Enter a valid project cost";
      else if (parseInt(draft.totalProjectCost) > 1000000000000)
        errors.totalProjectCost = "Total project cost cannot exceed ₹1,00,00,00,00,000";
      if (!draft.projectStartDate) errors.projectStartDate = "Project start date is required";
      if (!draft.projectCompletionDate) errors.projectCompletionDate = "Project completion date is required";
      else if (
        draft.projectStartDate &&
        new Date(draft.projectCompletionDate + "T00:00:00") < new Date(draft.projectStartDate + "T00:00:00")
      )
        errors.projectCompletionDate = "Completion date cannot be before start date";
      if (!draft.ownInvestment.trim())
        errors.ownInvestment = "Own investment on project is required (enter 0 if none)";
      else if (parseInt(draft.ownInvestment) > 1000000000000)
        errors.ownInvestment = "Own investment cannot exceed ₹1,00,00,00,00,000";
      else if (
        draft.totalProjectCost.trim() &&
        parseInt(draft.ownInvestment) > parseInt(draft.totalProjectCost)
      )
        errors.ownInvestment = "Own investment cannot be greater than total project cost";
    },
    submit: async () => {
      const app = {
        product: "projectLoan" as const,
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
        projectType: form.projectType === OTHER_OPTION ? OTHER_OPTION : form.projectType,
        projectTypeOther: form.projectType === OTHER_OPTION ? form.projectTypeOther.trim() || undefined : undefined,
        totalProjectCost: parseInt(form.totalProjectCost) || 0,
        projectStartDate: new Date(form.projectStartDate).toISOString(),
        projectCompletionDate: new Date(form.projectCompletionDate).toISOString(),
        ownInvestment: parseInt(form.ownInvestment) || 0,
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
      const res = await applyProjectLoan(app);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Project Loan"
      headline="Unlock the best Project Loan offers suitable for your needs from 43+ lenders"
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
        tenure={{ options: masters.projectLoanTenureYears, maxYears: PROJECT_LOAN_MAX_TENURE_YEARS }}
        income={{
          mode: "section",
          employmentTypeOptions: masters.homeEmploymentTypes,
          datePickerPortalId: "project-loan-business-established-datepicker-portal",
        }}
        requirements={{
          after: (
            <>
              <SelectWithOther
                id="projectType"
                label="Project Type"
                required
                value={form.projectType}
                onChange={(value) => {
                  set("projectType", value);
                  if (value !== OTHER_OPTION) set("projectTypeOther", "");
                }}
                options={masters.projectTypes}
                err={errors.projectType}
                otherId="projectTypeOther"
                otherLabel="Mention Project Type"
                otherValue={form.projectTypeOther}
                onOtherChange={(value) => set("projectTypeOther", value)}
                otherPlaceholder="Enter project type"
                otherErr={errors.projectTypeOther}
              />
              <div id="totalProjectCost">
                <FieldLabel label="Total Project Cost" required />
                <AmountField
                  value={form.totalProjectCost}
                  onChange={(value) => set("totalProjectCost", value.replace(/\D/g, ""))}
                  placeholder="Enter Amount In INR"
                  err={errors.totalProjectCost}
                />
              </div>
              <div id="projectStartDate">
                <FieldLabel label="Project Start Date" required />
                <DateField
                  value={form.projectStartDate}
                  onChange={(value) => set("projectStartDate", value)}
                  err={errors.projectStartDate}
                  minDate={projectDateMin}
                  maxDate={projectDateMax}
                  portalId="project-start-datepicker-portal"
                />
              </div>
              <div id="projectCompletionDate">
                <FieldLabel label="Project Date of Completion" required />
                <DateField
                  value={form.projectCompletionDate}
                  onChange={(value) => set("projectCompletionDate", value)}
                  err={errors.projectCompletionDate}
                  minDate={form.projectStartDate ? new Date(form.projectStartDate + "T00:00:00") : projectDateMin}
                  maxDate={projectDateMax}
                  portalId="project-completion-datepicker-portal"
                />
              </div>
              <div id="ownInvestment">
                <FieldLabel label="Own Investment on Project" required />
                <AmountField
                  value={form.ownInvestment}
                  onChange={(value) => set("ownInvestment", value.replace(/\D/g, ""))}
                  placeholder="Enter Amount In INR"
                  err={errors.ownInvestment}
                />
              </div>
            </>
          ),
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
