import { useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  LEASE_RENTAL_MAX_TENURE_YEARS,
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import {
  AmountField,
  FieldLabel,
  PincodeInputField,
  SelectField,
  TextField,
} from "../../../../../components/form/FormControls";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyLeaseRental } from "../../../../../api/loanApplications";
import type { LeaseRentalApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's LeaseRental document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { LeaseRentalApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: LeaseRentalApplication) => void;
}

interface LeaseFields {
  monthlyLeaseIncome: string;
  totalLeaseAmount: string;
  leasePropertyDuration: string;
  leasePropertyMarketValue: number;
  leasePropertyAge: string;
  leasePropertyState: string;
  leasePropertyCity: string;
  leasePropertyPincode: string;
}

type FormData = BaseFormState & EmploymentFormValues & LeaseFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    monthlyLeaseIncome: "",
    totalLeaseAmount: "",
    leasePropertyDuration: "",
    leasePropertyMarketValue: 0,
    leasePropertyAge: "",
    leasePropertyState: "",
    leasePropertyCity: "",
    leasePropertyPincode: "",
  }));

  const leasePropertyCityOptions = useMemo(
    () => loadCities(form.leasePropertyState),
    [form.leasePropertyState, loadCities],
  );

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<LeaseRentalApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.leaseRental,
    maxTenureYears: LEASE_RENTAL_MAX_TENURE_YEARS,
    sections: ["residence", "business", "leaseProperty"],
    loadCities,
    banks: masters.banks,
    validateProduct: (draft, errors) => {
      if (!draft.leasePropertyState) errors.leasePropertyState = "Lease property state is required";
      if (!draft.leasePropertyCity) errors.leasePropertyCity = "Lease property city is required";
      if (!draft.leasePropertyPincode) errors.leasePropertyPincode = "Lease property pincode is required";
      else if (!/^[1-9]\d{5}$/.test(draft.leasePropertyPincode))
        errors.leasePropertyPincode = "Enter valid 6-digit pincode";
      if (!draft.monthlyLeaseIncome) errors.monthlyLeaseIncome = "Monthly lease income is required";
      if (!draft.totalLeaseAmount)
        errors.totalLeaseAmount = "Total amount to be received from the lease is required";
      if (!draft.leasePropertyDuration) errors.leasePropertyDuration = "Lease property duration is required";
      else if (parseInt(draft.leasePropertyDuration) <= 0)
        errors.leasePropertyDuration = "Enter a duration of at least 1 year";
      if (!draft.leasePropertyMarketValue) errors.leasePropertyMarketValue = "Lease property market value is required";
      else if (draft.leasePropertyMarketValue > 1000000000)
        errors.leasePropertyMarketValue = "Market value cannot exceed ₹1,00,00,00,000";
      if (!draft.leasePropertyAge) errors.leasePropertyAge = "Lease property age is required";
      else if (parseInt(draft.leasePropertyAge) > 150) errors.leasePropertyAge = "Property age cannot exceed 150 years";
    },
    submit: async () => {
      const application = {
        product: "leaseRentalDiscounting" as const,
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
        monthlyLeaseIncome: parseInt(form.monthlyLeaseIncome) || 0,
        totalLeaseAmount: parseInt(form.totalLeaseAmount) || 0,
        leasePropertyDuration: parseInt(form.leasePropertyDuration) || 0,
        leasePropertyMarketValue: form.leasePropertyMarketValue,
        leasePropertyAge: parseInt(form.leasePropertyAge) || 0,
        leasePropertyState: form.leasePropertyState,
        leasePropertyCity: form.leasePropertyCity,
        leasePropertyPincode: form.leasePropertyPincode,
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
      const res = await applyLeaseRental(application);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Lease Rental Discounting"
      headline="Unlock the best Lease Rental Discounting offers suitable for your needs from 43+ lenders"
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
          options: masters.leaseRentalTenureYears,
          maxYears: LEASE_RENTAL_MAX_TENURE_YEARS,
        }}
        requirements={{
          after: (
            <>
              <div id="monthlyLeaseIncome">
                <FieldLabel label="Monthly Net Income Through Lease" required />
                <AmountField
                  value={form.monthlyLeaseIncome}
                  onChange={(value) => set("monthlyLeaseIncome", value.replace(/\D/g, ""))}
                  placeholder="Enter Amount In INR"
                  err={errors.monthlyLeaseIncome}
                />
              </div>
              <div id="totalLeaseAmount">
                <FieldLabel label="Total Amount To Be Received From Lease" required />
                <AmountField
                  value={form.totalLeaseAmount}
                  onChange={(value) => set("totalLeaseAmount", value.replace(/\D/g, ""))}
                  placeholder="Enter Amount In INR"
                  err={errors.totalLeaseAmount}
                />
              </div>
              <div id="leasePropertyDuration">
                <FieldLabel label="Lease Property Duration" required />
                <TextField
                  type="number"
                  value={form.leasePropertyDuration}
                  onChange={(value) => set("leasePropertyDuration", value.replace(/\D/g, ""))}
                  placeholder="In Years"
                  err={errors.leasePropertyDuration}
                />
              </div>
              <div id="leasePropertyMarketValue">
                <FieldLabel label="Lease Property Market Value (Approx)" required />
                <AmountField
                  value={form.leasePropertyMarketValue === 0 ? "" : String(form.leasePropertyMarketValue)}
                  onChange={(value) => set("leasePropertyMarketValue", parseInt(value) || 0)}
                  placeholder="Enter Amount In INR"
                  err={errors.leasePropertyMarketValue}
                />
              </div>
              <div id="leasePropertyAge">
                <FieldLabel label="Lease Property Age" required />
                <TextField
                  type="number"
                  value={form.leasePropertyAge}
                  onChange={(value) => set("leasePropertyAge", value.replace(/\D/g, ""))}
                  placeholder="In Years"
                  err={errors.leasePropertyAge}
                />
              </div>
              <PincodeInputField
                id="leasePropertyPincode"
                label="Lease Property Pincode"
                value={form.leasePropertyPincode}
                onChange={(value) => set("leasePropertyPincode", value)}
                onResolved={(result) => onPincodeResolved("leaseProperty", result)}
                err={errors.leasePropertyPincode}
              />
              <div id="leasePropertyState">
                <FieldLabel label="Lease Property State" required />
                <SelectField
                  value={form.leasePropertyState}
                  onChange={(value) => {
                    set("leasePropertyState", value);
                    set("leasePropertyCity", "");
                    loadCities(value);
                  }}
                  options={masters.states}
                  placeholder="Select"
                  err={errors.leasePropertyState}
                />
              </div>
              <div id="leasePropertyCity">
                <FieldLabel label="Lease Property City" required />
                <SelectField
                  value={form.leasePropertyCity}
                  onChange={(value) => set("leasePropertyCity", value)}
                  options={leasePropertyCityOptions}
                  placeholder={form.leasePropertyState ? "Select city" : "Select state first"}
                  disabled={!form.leasePropertyState}
                  err={errors.leasePropertyCity}
                />
              </div>
            </>
          ),
        }}
        income={{
          mode: "section",
          employmentTypeOptions: masters.leaseRentalEmploymentTypes,
          datePickerPortalId: "business-established-datepicker-portal",
          salaryError: errors.monthlyNetSalary,
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
