import type { ReactNode } from "react";
import { FORM } from "../../../../constants/formStyles";
import { OTHER_OPTION, SALARIED, type Masters } from "../../../../constants/masters";
import type { PincodeSectionName } from "../../../../hooks/usePincodeSections";
import {
  AmountField,
  FieldLabel,
  FormCard,
  SelectField,
  SelectWithOther,
  TenureYearsField,
  TextField,
} from "../../../../components/form/FormControls";
import { ExistingLoanExposureSection } from "../../../../components/form/ExistingLoanExposureSection";
import { PersonalDetailsSection } from "../../../../components/form/PersonalDetailsSection";
import CoApplicantDetailsSection from "../../../../components/form/CoApplicantDetailsSection";
import IncomeDetailsSection from "../../../../components/form/IncomeDetailsSection";
import type { EmploymentFormValues } from "../../../../components/form/employmentForm";
import type { BaseFormState } from "./baseFormState";

type FieldValue = string | number | string[];

type IncomeConfig =
  | {
      mode: "section";
      employmentTypeOptions: readonly string[];
      salaryLabel?: string;
      salaryError?: string;
      datePickerPortalId: string;
      title?: string;
      subtitle?: string;
    }
  | {
      mode: "inline-salaried";
      employmentTypeOptions: readonly string[];
      title?: string;
      subtitle?: string;
    }
  | {
      mode: "custom";
      node: ReactNode;
      title?: string;
      subtitle?: string;
    };

interface ProductFormLayoutProps<TForm extends BaseFormState & EmploymentFormValues> {
  form: TForm;
  errors: Partial<Record<string, string>>;
  set: (key: string, value: FieldValue) => void;
  masters: Masters;
  loadCities: (state: string) => string[];
  onPincodeResolved: (section: PincodeSectionName, result: { pincode: string; state: string; city: string }) => void;
  onEmploymentTypeChange: (value: string) => void;
  onClearTransactionBanks: () => void;
  transactionBankOptions: readonly string[];
  addTransactionBank: (value: string) => void;
  removeTransactionBank: (index: number) => void;
  mergeForm: (patch: Partial<TForm>) => void;
  top?: ReactNode;
  children?: ReactNode;
  tenure?: {
    options: readonly number[];
    maxYears: number;
    minYears?: number;
    allowOther?: boolean;
    label?: string;
    required?: boolean;
  };
  amountLabel?: string;
  requirements?: { title?: string; subtitle?: string; before?: ReactNode; after?: ReactNode } | false;
  income: IncomeConfig;
  exposure?: { emiLabel?: string } | false;
  personal?: {
    fullNamePlaceholder?: string;
    dobLabel?: string;
    panLabel?: string;
    panRequired?: boolean;
  };
  coApplicant?: boolean;
  extra?: ReactNode;
}

const ProductFormLayout = <TForm extends BaseFormState & EmploymentFormValues>({
  form,
  errors,
  set,
  masters,
  loadCities,
  onPincodeResolved,
  onEmploymentTypeChange,
  onClearTransactionBanks,
  transactionBankOptions,
  addTransactionBank,
  removeTransactionBank,
  mergeForm,
  top,
  children,
  tenure,
  amountLabel = "Required Loan Amount",
  requirements = {},
  income,
  exposure = {},
  personal = {},
  coApplicant = false,
  extra,
}: ProductFormLayoutProps<TForm>) => (
  <>
    {top}
    {children}
    {requirements !== false && tenure && (
    <FormCard
      title={requirements.title ?? "Loan Requirements"}
      subtitle={requirements.subtitle ?? "How much do you need and for how long?"}
    >
      <div className={FORM.grid}>
        {requirements.before}
        <div id="loanAmount">
          <FieldLabel label={amountLabel} required />
          <AmountField
            value={form.loanAmount === 0 ? "" : String(form.loanAmount)}
            onChange={(value) => set("loanAmount", parseInt(value) || 0)}
            placeholder="Enter Amount In INR"
            err={errors.loanAmount}
          />
        </div>
        <TenureYearsField
          id="loanTenureYears"
          label={tenure.label ?? "Required Loan Tenure (in years)"}
          value={form.loanTenureYears}
          onChange={(value) => set("loanTenureYears", value)}
          customValue={form.loanTenureYearsCustom}
          onCustomChange={(value) => set("loanTenureYearsCustom", value)}
          options={tenure.options}
          maxYears={tenure.maxYears}
          minYears={tenure.minYears}
          required={tenure.required}
          err={errors.loanTenureYears}
          customErr={errors.loanTenureYearsCustom}
          allowOther={tenure.allowOther}
        />
        {requirements.after}
      </div>
    </FormCard>
    )}

    <FormCard
      title={income.title ?? "Income Details"}
      subtitle={income.subtitle ?? "Tell us about your employment and income"}
    >
      {income.mode === "custom" ? (
        income.node
      ) : income.mode === "section" ? (
        <IncomeDetailsSection
          form={form}
          errors={errors}
          set={set}
          masters={masters}
          employmentTypeOptions={income.employmentTypeOptions}
          onEmploymentTypeChange={onEmploymentTypeChange}
          onClearTransactionBanks={onClearTransactionBanks}
          transactionBankOptions={transactionBankOptions}
          addTransactionBank={addTransactionBank}
          removeTransactionBank={removeTransactionBank}
          datePickerPortalId={income.datePickerPortalId}
          loadCities={loadCities}
          onPincodeResolved={(result) => onPincodeResolved("business", result)}
          salaryLabel={income.salaryLabel}
          salaryError={income.salaryError}
        />
      ) : (
        <div className={FORM.grid}>
          <div id="employmentType">
            <FieldLabel label="Employment Type" required />
            <SelectField
              value={form.employmentType}
              onChange={onEmploymentTypeChange}
              options={income.employmentTypeOptions}
              placeholder="Select"
              err={errors.employmentType}
            />
          </div>
          {form.employmentType === SALARIED && (
            <>
              <div id="companyName">
                <FieldLabel label="Company Name" required />
                <TextField
                  value={form.companyName}
                  onChange={(value) => set("companyName", value.slice(0, 100))}
                  maxLength={100}
                  placeholder="Company Full Name"
                  err={errors.companyName}
                />
              </div>
              <SelectWithOther
                id="companyType"
                label="Company Type"
                required
                value={form.companyType}
                onChange={(value) => {
                  set("companyType", value);
                  if (value !== OTHER_OPTION) set("companyTypeOther", "");
                }}
                options={masters.companyTypes}
                err={errors.companyType}
                otherId="companyTypeOther"
                otherLabel="Mention Company Type"
                otherValue={form.companyTypeOther}
                onOtherChange={(value) => set("companyTypeOther", value)}
                otherPlaceholder="Enter company type"
                otherErr={errors.companyTypeOther}
              />
              <div id="monthlyNetSalary">
                <FieldLabel label="Monthly Net Salary" required />
                <AmountField
                  value={form.monthlyNetSalary === 0 ? "" : String(form.monthlyNetSalary)}
                  onChange={(value) => set("monthlyNetSalary", parseInt(value) || 0)}
                  placeholder="Enter Amount In INR"
                  err={errors.monthlyNetSalary}
                />
              </div>
              <div id="salaryReceivedAs">
                <FieldLabel label="Salary Received As" required />
                <SelectField
                  value={form.salaryReceivedAs}
                  onChange={(value) => {
                    set("salaryReceivedAs", value);
                    if (value === "Cash") {
                      set("salaryBankName", "");
                      set("salaryBankNameOther", "");
                    }
                  }}
                  options={masters.salaryModes}
                  placeholder="Select"
                  err={errors.salaryReceivedAs}
                />
              </div>
              {form.salaryReceivedAs && form.salaryReceivedAs !== "Cash" && (
                <SelectWithOther
                  id="salaryBankName"
                  label="Salary Bank Name"
                  required
                  value={form.salaryBankName}
                  onChange={(value) => {
                    set("salaryBankName", value);
                    if (value !== OTHER_OPTION) set("salaryBankNameOther", "");
                  }}
                  options={masters.banks}
                  err={errors.salaryBankName}
                  otherId="salaryBankNameOther"
                  otherLabel="Mention Salary Bank Name"
                  otherValue={form.salaryBankNameOther}
                  onOtherChange={(value) => set("salaryBankNameOther", value)}
                  otherPlaceholder="Enter bank name"
                  otherErr={errors.salaryBankNameOther}
                />
              )}
            </>
          )}
        </div>
      )}
    </FormCard>

    {exposure !== false && (
      <ExistingLoanExposureSection
        form={form}
        set={set}
        errors={errors}
        mergeForm={(patch) => mergeForm(patch as Partial<TForm>)}
        banks={masters.banks}
        existingLoanTypes={masters.existingLoanTypes}
        emiLabel={exposure.emiLabel}
      />
    )}

    <PersonalDetailsSection
      form={form}
      set={set}
      errors={errors}
      onPincodeResolved={(result) => onPincodeResolved("residence", result)}
      states={masters.states}
      residenceStatuses={masters.residenceStatuses}
      loadCities={loadCities}
      fullNamePlaceholder={personal.fullNamePlaceholder}
      dobLabel={personal.dobLabel}
      panLabel={personal.panLabel}
      panRequired={personal.panRequired}
    />

    {coApplicant && (
      <CoApplicantDetailsSection form={form} set={set} errors={errors} />
    )}

    {extra}
  </>
);

export default ProductFormLayout;
