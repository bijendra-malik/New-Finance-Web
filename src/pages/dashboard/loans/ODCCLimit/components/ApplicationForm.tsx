import { useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
  ODCC_MAX_TENURE_YEARS,
  ODCC_MIN_TENURE_YEARS,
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
import { applyODCCLimit } from "../../../../../api/loanApplications";
import type { ODCCLimitApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's ODCCLimit document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { ODCCLimitApplication } from "../../../../../api/loanApplications";

const UNSECURED = "Unsecured";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: ODCCLimitApplication) => void;
}

interface CollateralFields {
  collateralPropertyType: string;
  collateralPropertyTypeOther: string;
  collateralPropertyMarketValue: number;
  collateralPropertyAge: string;
  collateralPropertyState: string;
  collateralPropertyCity: string;
  collateralPropertyPincode: string;
}

type FormData = BaseFormState & EmploymentFormValues & CollateralFields;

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
  }));

  const collateralPropertyCityOptions = useMemo(
    () => loadCities(form.collateralPropertyState),
    [form.collateralPropertyState, loadCities],
  );

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<ODCCLimitApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.odCc,
    maxTenureYears: ODCC_MAX_TENURE_YEARS,
    minTenureYears: ODCC_MIN_TENURE_YEARS,
    sections: ["residence", "business", "collateralProperty"],
    loadCities,
    banks: masters.banks,
    personalValidation: { panExample: true },
    validateProduct: (draft, errors) => {
      if (!draft.collateralPropertyType)
        errors.collateralPropertyType = "Please select what you wish to take the limit against";
      else if (draft.collateralPropertyType === OTHER_OPTION && !draft.collateralPropertyTypeOther.trim())
        errors.collateralPropertyTypeOther = "Please mention collateral property type";

      if (draft.collateralPropertyType !== UNSECURED) {
        if (!draft.collateralPropertyMarketValue)
          errors.collateralPropertyMarketValue = "Collateral property market value is required";
        else if (draft.collateralPropertyMarketValue > 1000000000)
          errors.collateralPropertyMarketValue = "Market value cannot exceed ₹1,00,00,00,000";
        if (!draft.collateralPropertyAge.trim()) errors.collateralPropertyAge = "Collateral property age is required";
        else if (parseInt(draft.collateralPropertyAge) > 150)
          errors.collateralPropertyAge = "Property age cannot exceed 150 years";
        if (!draft.collateralPropertyState) errors.collateralPropertyState = "Collateral property state is required";
        if (!draft.collateralPropertyCity) errors.collateralPropertyCity = "Collateral property city is required";
        if (!draft.collateralPropertyPincode)
          errors.collateralPropertyPincode = "Collateral property pincode is required";
        else if (!/^[1-9]\d{5}$/.test(draft.collateralPropertyPincode))
          errors.collateralPropertyPincode = "Enter valid 6-digit pincode";
      }
    },
    submit: async () => {
      const unsecured = form.collateralPropertyType === UNSECURED;
      const application = {
        product: "odCcLimit" as const,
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
        collateralPropertyType:
          form.collateralPropertyType === OTHER_OPTION ? OTHER_OPTION : form.collateralPropertyType,
        collateralPropertyTypeOther:
          form.collateralPropertyType === OTHER_OPTION
            ? form.collateralPropertyTypeOther.trim() || undefined
            : undefined,
        collateralPropertyMarketValue: unsecured ? 0 : form.collateralPropertyMarketValue,
        collateralPropertyAge: unsecured ? 0 : parseInt(form.collateralPropertyAge) || 0,
        collateralPropertyState: unsecured ? "" : form.collateralPropertyState,
        collateralPropertyCity: unsecured ? "" : form.collateralPropertyCity,
        collateralPropertyPincode: unsecured ? "" : form.collateralPropertyPincode,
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
      const res = await applyODCCLimit(application);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="OD/CC Limit"
      headline="Unlock the best OD/CC Limit offers suitable for your needs from 43+ lenders"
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
        amountLabel="Required OD / CC Limit"
        tenure={{
          label: "Required Renewal Tenure (in years)",
          required: true,
          options: masters.odCcTenureYears,
          maxYears: ODCC_MAX_TENURE_YEARS,
          minYears: ODCC_MIN_TENURE_YEARS,
        }}
        requirements={{
          title: "Limit Requirements",
          after: (
            <>
              <SelectWithOther
                id="collateralPropertyType"
                label="Wish To Take OD/CC Limit Against"
                required
                value={form.collateralPropertyType}
                onChange={(value) => {
                  if (value === UNSECURED) {
                    setForm((previous) => ({
                      ...previous,
                      collateralPropertyType: value,
                      collateralPropertyTypeOther: "",
                      collateralPropertyMarketValue: 0,
                      collateralPropertyAge: "",
                      collateralPropertyState: "",
                      collateralPropertyCity: "",
                      collateralPropertyPincode: "",
                    }));
                    return;
                  }
                  set("collateralPropertyType", value);
                  if (value !== OTHER_OPTION) set("collateralPropertyTypeOther", "");
                }}
                options={masters.odCcLimitAgainstTypes}
                err={errors.collateralPropertyType}
                otherId="collateralPropertyTypeOther"
                otherLabel="Mention Collateral Property Type"
                otherValue={form.collateralPropertyTypeOther}
                onOtherChange={(value) => set("collateralPropertyTypeOther", value)}
                otherPlaceholder="Enter property type"
                otherErr={errors.collateralPropertyTypeOther}
              />
              {form.collateralPropertyType !== UNSECURED && (
                <>
                  <div id="collateralPropertyMarketValue">
                    <FieldLabel label="Collateral Property Market Value (Approx)" required />
                    <AmountField
                      value={
                        form.collateralPropertyMarketValue === 0 ? "" : String(form.collateralPropertyMarketValue)
                      }
                      onChange={(value) => set("collateralPropertyMarketValue", parseInt(value) || 0)}
                      placeholder="Enter Amount In INR"
                      err={errors.collateralPropertyMarketValue}
                    />
                  </div>
                  <div id="collateralPropertyAge">
                    <FieldLabel label="Collateral Property Age (in years)" required />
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
                    value={form.collateralPropertyPincode}
                    onChange={(value) => set("collateralPropertyPincode", value)}
                    onResolved={(result) => onPincodeResolved("collateralProperty", result)}
                    err={errors.collateralPropertyPincode}
                  />
                  <div id="collateralPropertyState">
                    <FieldLabel label="Collateral Property State" required />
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
                    <FieldLabel label="Collateral Property City" required />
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
              )}
            </>
          ),
        }}
        income={{
          mode: "section",
          employmentTypeOptions: masters.odCcEmploymentTypes,
          datePickerPortalId: "odcc-business-established-datepicker-portal",
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
