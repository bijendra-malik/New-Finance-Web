import { useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  COMMERCIAL_PURCHASE_MAX_TENURE_YEARS,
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
  SelectWithOther,
} from "../../../../../components/form/FormControls";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyCommercialPurchase } from "../../../../../api/loanApplications";
import type { CommercialPurchaseApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";
import BuyingPropertyLocationFields from "../../shared/BuyingPropertyLocationFields";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's CommercialPurchase document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { CommercialPurchaseApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: CommercialPurchaseApplication) => void;
}

interface BuyingPropertyFields {
  buyingPropertyType: string;
  buyingPropertyTypeOther: string;
  buyingPropertyMarketValue: number;
  buyingPropertyAge: string;
  buyingPropertyState: string;
  buyingPropertyCity: string;
  buyingPropertyPincode: string;
}

type FormData = BaseFormState & EmploymentFormValues & BuyingPropertyFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    buyingPropertyType: "",
    buyingPropertyTypeOther: "",
    buyingPropertyMarketValue: 0,
    buyingPropertyAge: "",
    buyingPropertyState: "",
    buyingPropertyCity: "",
    buyingPropertyPincode: "",
  }));

  const buyingPropertyCityOptions = useMemo(
    () => loadCities(form.buyingPropertyState),
    [form.buyingPropertyState, loadCities],
  );

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<CommercialPurchaseApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.commercialPurchase,
    maxTenureYears: COMMERCIAL_PURCHASE_MAX_TENURE_YEARS,
    sections: ["residence", "business", "buyingProperty"],
    loadCities,
    banks: masters.banks,
    coApplicant: true,
    validateProduct: (draft, errors) => {
      if (!draft.buyingPropertyType) errors.buyingPropertyType = "Buying property type is required";
      else if (draft.buyingPropertyType === OTHER_OPTION && !draft.buyingPropertyTypeOther.trim())
        errors.buyingPropertyTypeOther = "Please mention buying property type";
      if (!draft.buyingPropertyMarketValue)
        errors.buyingPropertyMarketValue = "Buying property market value is required";
      else if (draft.buyingPropertyMarketValue > 1000000000)
        errors.buyingPropertyMarketValue = "Market value cannot exceed ₹1,00,00,00,000";
      if (!draft.buyingPropertyAge.trim())
        errors.buyingPropertyAge = "Buying property age is required (enter 0 if new)";
      else if (parseInt(draft.buyingPropertyAge) > 150)
        errors.buyingPropertyAge = "Property age cannot exceed 150 years";
      if (!draft.buyingPropertyState) errors.buyingPropertyState = "Buying property state is required";
      if (!draft.buyingPropertyCity) errors.buyingPropertyCity = "Buying property city is required";
      if (!draft.buyingPropertyPincode) errors.buyingPropertyPincode = "Buying property pincode is required";
      else if (!/^[1-9]\d{5}$/.test(draft.buyingPropertyPincode))
        errors.buyingPropertyPincode = "Enter valid 6-digit pincode";
    },
    submit: async () => {
      const application = {
        product: "commercialPurchase" as const,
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
        buyingPropertyType: form.buyingPropertyType,
        buyingPropertyTypeOther:
          form.buyingPropertyType === OTHER_OPTION ? form.buyingPropertyTypeOther.trim() || undefined : undefined,
        buyingPropertyMarketValue: form.buyingPropertyMarketValue,
        buyingPropertyAge: parseInt(form.buyingPropertyAge) || 0,
        buyingPropertyState: form.buyingPropertyState,
        buyingPropertyCity: form.buyingPropertyCity,
        buyingPropertyPincode: form.buyingPropertyPincode,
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
      const res = await applyCommercialPurchase(application);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Commercial Purchase"
      headline="Unlock the best Commercial Purchase offers suitable for your needs from 43+ lenders"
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
          options: masters.commercialPurchaseTenureYears,
          maxYears: COMMERCIAL_PURCHASE_MAX_TENURE_YEARS,
        }}
        requirements={{
          after: (
            <>
              <SelectWithOther
                id="buyingPropertyType"
                label="Buying Property Type"
                required
                value={form.buyingPropertyType}
                onChange={(value) => {
                  set("buyingPropertyType", value);
                  if (value !== OTHER_OPTION) set("buyingPropertyTypeOther", "");
                }}
                options={masters.commercialPropertyTypes}
                err={errors.buyingPropertyType}
                otherId="buyingPropertyTypeOther"
                otherLabel="Mention Buying Property Type"
                otherValue={form.buyingPropertyTypeOther}
                onOtherChange={(value) => set("buyingPropertyTypeOther", value)}
                otherPlaceholder="Enter property type"
                otherErr={errors.buyingPropertyTypeOther}
              />
              <div id="buyingPropertyMarketValue">
                <FieldLabel label="Buying Property Market Value" required />
                <AmountField
                  value={form.buyingPropertyMarketValue === 0 ? "" : String(form.buyingPropertyMarketValue)}
                  onChange={(value) => set("buyingPropertyMarketValue", parseInt(value) || 0)}
                  placeholder="Enter Amount In INR"
                  err={errors.buyingPropertyMarketValue}
                />
              </div>
                            <BuyingPropertyLocationFields
                age={form.buyingPropertyAge}
                onAgeChange={(value) => set("buyingPropertyAge", value)}
                ageError={errors.buyingPropertyAge}
                agePlaceholder="In Years"
                pincode={form.buyingPropertyPincode}
                onPincodeChange={(value) => set("buyingPropertyPincode", value)}
                onPincodeResolved={(result) => onPincodeResolved("buyingProperty", result)}
                pincodeError={errors.buyingPropertyPincode}
                state={form.buyingPropertyState}
                onStateChange={(value) => {
                  set("buyingPropertyState", value);
                  set("buyingPropertyCity", "");
                  loadCities(value);
                }}
                stateError={errors.buyingPropertyState}
                stateOptions={masters.states}
                city={form.buyingPropertyCity}
                onCityChange={(value) => set("buyingPropertyCity", value)}
                cityOptions={buyingPropertyCityOptions}
                cityError={errors.buyingPropertyCity}
              />
            </>
          ),
        }}
        income={{
          mode: "section",
          employmentTypeOptions: masters.homeEmploymentTypes,
          datePickerPortalId: "business-established-datepicker-portal",
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
