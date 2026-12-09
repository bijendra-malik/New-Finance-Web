import { useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  FDI_MAX_TENURE_YEARS,
  FDI_MIN_TENURE_YEARS,
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
  OTHER_OPTION,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import {
  AmountField,
  FieldLabel,
  PincodeInputField,
  SelectField,
  SelectWithOther,
  TextField,
} from "../../../../../components/form/FormControls";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyFDI } from "../../../../../api/loanApplications";
import type { FDIApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import BusinessIncomeSection from "../../shared/BusinessIncomeSection";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Field set mirrors LoanAgainstProperty's ApplicationForm.
export type { FDIApplication } from "../../../../../api/loanApplications";

const COMPANY_EVALUATION = "Company Valuation";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: FDIApplication) => void;
}

interface FdiFields {
  collateralPropertyType: string;
  collateralPropertyTypeOther: string;
  collateralPropertyMarketValue: number;
  collateralPropertyAge: string;
  collateralPropertyState: string;
  collateralPropertyCity: string;
  collateralPropertyPincode: string;
  companyEvaluationValue: number;
  interestedInEquityPartner: string;
  equityShareOffered: number;
}

type FormData = BaseFormState & EmploymentFormValues & FdiFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    collateralPropertyType: "",
    collateralPropertyTypeOther: "",
    collateralPropertyMarketValue: 0,
    collateralPropertyAge: "",
    collateralPropertyState: "",
    collateralPropertyCity: "",
    collateralPropertyPincode: "",
    companyEvaluationValue: 0,
    interestedInEquityPartner: "",
    equityShareOffered: 0,
  }));

  const collateralRequired = form.interestedInEquityPartner !== "Yes";
  const collateralPropertyCityOptions = useMemo(
    () => loadCities(form.collateralPropertyState),
    [form.collateralPropertyState, loadCities],
  );

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<FDIApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.fdi,
    maxTenureYears: FDI_MAX_TENURE_YEARS,
    minTenureYears: FDI_MIN_TENURE_YEARS,
    sections: ["residence", "business", "collateralProperty"],
    loadCities,
    banks: masters.banks,
    includeBusinessLocation: true,
    untouchEmploymentFields: false,
    validateProduct: (draft, errors) => {
      if (!draft.collateralPropertyType)
        errors.collateralPropertyType = "Please select what you wish to take the fund against";
      else if (draft.collateralPropertyType === OTHER_OPTION && !draft.collateralPropertyTypeOther.trim())
        errors.collateralPropertyTypeOther = "Please mention fund against type";

      if (draft.collateralPropertyType === COMPANY_EVALUATION) {
        if (!draft.companyEvaluationValue)
          errors.companyEvaluationValue = "Current valuation of the company is required";
        if (!draft.interestedInEquityPartner) errors.interestedInEquityPartner = "Please select Yes or No";
        else if (draft.interestedInEquityPartner === "Yes") {
          if (!draft.equityShareOffered) errors.equityShareOffered = "Equity share is required";
          else if (draft.equityShareOffered > 100) errors.equityShareOffered = "Equity share cannot exceed 100%";
        }
      }
      const required = draft.interestedInEquityPartner !== "Yes";
      if (required && !draft.collateralPropertyMarketValue)
        errors.collateralPropertyMarketValue = "Collateral property market value is required";
      else if (required && draft.collateralPropertyMarketValue > 1000000000)
        errors.collateralPropertyMarketValue = "Market value cannot exceed ₹1,00,00,00,000";
      if (required && !draft.collateralPropertyAge.trim())
        errors.collateralPropertyAge = "Collateral property age is required";
      else if (required && parseInt(draft.collateralPropertyAge) > 150)
        errors.collateralPropertyAge = "Property age cannot exceed 150 years";
      if (required && !draft.collateralPropertyState)
        errors.collateralPropertyState = "Collateral property state is required";
      if (required && !draft.collateralPropertyCity)
        errors.collateralPropertyCity = "Collateral property city is required";
      if (!draft.collateralPropertyPincode) {
        if (required) errors.collateralPropertyPincode = "Collateral property pincode is required";
      } else if (!/^[1-9]\d{5}$/.test(draft.collateralPropertyPincode))
        errors.collateralPropertyPincode = "Enter valid 6-digit pincode";
    },
    submit: async () => {
      const app = {
        product: "fdiLoan" as const,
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
        collateralPropertyType:
          form.collateralPropertyType === OTHER_OPTION ? OTHER_OPTION : form.collateralPropertyType,
        collateralPropertyTypeOther:
          form.collateralPropertyType === OTHER_OPTION
            ? form.collateralPropertyTypeOther.trim() || undefined
            : undefined,
        collateralPropertyMarketValue: form.collateralPropertyMarketValue,
        collateralPropertyAge: parseInt(form.collateralPropertyAge) || 0,
        collateralPropertyState: form.collateralPropertyState,
        collateralPropertyCity: form.collateralPropertyCity,
        collateralPropertyPincode: form.collateralPropertyPincode,
        companyEvaluationValue:
          form.collateralPropertyType === COMPANY_EVALUATION ? form.companyEvaluationValue : undefined,
        interestedInEquityPartner:
          form.collateralPropertyType === COMPANY_EVALUATION ? form.interestedInEquityPartner : undefined,
        equityShareOffered:
          form.collateralPropertyType === COMPANY_EVALUATION && form.interestedInEquityPartner === "Yes"
            ? form.equityShareOffered
            : undefined,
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
      const res = await applyFDI(app);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="FDI / Fund Against Security"
      headline="Unlock the best FDI offers suitable for your needs from 43+ lenders"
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
        amountLabel="Required Fund Amount"
        tenure={{
          label: "Required Fund Tenure",
          options: masters.fdiTenureYears,
          maxYears: FDI_MAX_TENURE_YEARS,
          minYears: FDI_MIN_TENURE_YEARS,
        }}
        requirements={{
          title: "Funds Requirements",
          after: (
            <>
              <SelectWithOther
                id="collateralPropertyType"
                label="Wish To Take Fund Against"
                required
                value={form.collateralPropertyType}
                onChange={(value) => {
                  set("collateralPropertyType", value);
                  if (value !== OTHER_OPTION) set("collateralPropertyTypeOther", "");
                }}
                options={masters.fdiFundAgainstTypes}
                err={errors.collateralPropertyType}
                otherId="collateralPropertyTypeOther"
                otherLabel="Mention Fund Against Type"
                otherValue={form.collateralPropertyTypeOther}
                onOtherChange={(value) => set("collateralPropertyTypeOther", value)}
                otherPlaceholder="Enter fund against type"
                otherErr={errors.collateralPropertyTypeOther}
              />

              {form.collateralPropertyType === COMPANY_EVALUATION && (
                <>
                  <div id="companyEvaluationValue">
                    <FieldLabel label="Current Valuation of the Company" required />
                    <AmountField
                      value={form.companyEvaluationValue === 0 ? "" : String(form.companyEvaluationValue)}
                      onChange={(value) => set("companyEvaluationValue", parseInt(value) || 0)}
                      placeholder="Enter Amount In INR"
                      err={errors.companyEvaluationValue}
                    />
                  </div>
                  <div id="interestedInEquityPartner">
                    <FieldLabel label="Interested to Take Investor as Equity Partner" required />
                    <SelectField
                      value={form.interestedInEquityPartner}
                      onChange={(value) => {
                        set("interestedInEquityPartner", value);
                        if (value !== "Yes") set("equityShareOffered", 0);
                      }}
                      options={masters.yesNo}
                      placeholder="Select"
                      err={errors.interestedInEquityPartner}
                    />
                  </div>
                  {form.interestedInEquityPartner === "Yes" && (
                    <div id="equityShareOffered">
                      <FieldLabel label="What Equity Share Would You Like to Offer the Investor?" required />
                      <TextField
                        type="number"
                        value={form.equityShareOffered === 0 ? "" : String(form.equityShareOffered)}
                        onChange={(value) =>
                          set("equityShareOffered", Math.min(100, Math.max(0, parseInt(value) || 0)))
                        }
                        placeholder="e.g. 10 (Max 100%)"
                        err={errors.equityShareOffered}
                      />
                    </div>
                  )}
                </>
              )}

              <div id="collateralPropertyMarketValue">
                <FieldLabel label="Collateral Property Market Value (Approx)" required={collateralRequired} />
                <AmountField
                  value={form.collateralPropertyMarketValue === 0 ? "" : String(form.collateralPropertyMarketValue)}
                  onChange={(value) => set("collateralPropertyMarketValue", parseInt(value) || 0)}
                  placeholder="Enter Amount In INR"
                  err={errors.collateralPropertyMarketValue}
                />
              </div>
              <div id="collateralPropertyAge">
                <FieldLabel label="Collateral Property Age (in years)" required={collateralRequired} />
                <TextField
                  type="number"
                  value={form.collateralPropertyAge}
                  onChange={(value) => set("collateralPropertyAge", value.replace(/\D/g, ""))}
                  placeholder="In Years"
                  err={errors.collateralPropertyAge}
                />
              </div>
              <PincodeInputField
                id="collateralPropertyPincode"
                label="Collateral Property Pincode"
                required={collateralRequired}
                value={form.collateralPropertyPincode}
                onChange={(value) => set("collateralPropertyPincode", value)}
                onResolved={(result) => onPincodeResolved("collateralProperty", result)}
                err={errors.collateralPropertyPincode}
              />
              <div id="collateralPropertyState">
                <FieldLabel label="Collateral Property State" required={collateralRequired} />
                <SelectField
                  value={form.collateralPropertyState}
                  onChange={(value) => {
                    set("collateralPropertyState", value);
                    set("collateralPropertyCity", "");
                    loadCities(value);
                  }}
                  options={masters.states}
                  placeholder="Select"
                  err={errors.collateralPropertyState}
                />
              </div>
              <div id="collateralPropertyCity">
                <FieldLabel label="Collateral Property City" required={collateralRequired} />
                <SelectField
                  value={form.collateralPropertyCity}
                  onChange={(value) => set("collateralPropertyCity", value)}
                  options={collateralPropertyCityOptions}
                  placeholder={form.collateralPropertyState ? "Select city" : "Select state first"}
                  disabled={!form.collateralPropertyState}
                  err={errors.collateralPropertyCity}
                />
              </div>
            </>
          ),
        }}
        income={{
          mode: "custom",
          node: (
            <BusinessIncomeSection
              form={form}
              errors={errors}
              set={set}
              masters={masters}
              loadCities={loadCities}
              onPincodeResolved={onPincodeResolved}
              employmentTypeOptions={masters.fdiEmploymentTypes}
              onEmploymentTypeChange={setEmploymentType}
              transactionBankOptions={transactionBankOptions}
              addTransactionBank={addTransactionBank}
              removeTransactionBank={removeTransactionBank}
              businessNameLabel="Company Full Name"
              businessNamePlaceholder="Registered Business / Firm Name"
              panPlaceholder="ABCDE1234F"
              establishmentLabel="Date Of Business Establishment"
              priorTurnoverLabel="Last (2 Years old) Turnover"
              datePickerPortalId="fdi-business-established-datepicker-portal"
            />
          ),
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
