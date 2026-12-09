import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import {
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
  OTHER_OPTION,
  VEHICLE_LOAN_MAX_TENURE_YEARS,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import { FieldLabel, SelectField, SelectWithOther, TextField } from "../../../../../components/form/FormControls";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyVehicleLoan } from "../../../../../api/loanApplications";
import type { VehicleLoanApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's VehicleLoan document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { VehicleLoanApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: VehicleLoanApplication) => void;
}

interface VehicleFields {
  vehicleType: string;
  vehicleTypeOther: string;
  transmissionType: string;
  transmissionTypeOther: string;
  manufacturer: string;
  model: string;
  fuelType: string;
  vehiclePurchaseType: string;
  vehiclePurchaseTypeOther: string;
}

type FormData = BaseFormState & EmploymentFormValues & VehicleFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    vehicleType: "",
    vehicleTypeOther: "",
    transmissionType: "",
    transmissionTypeOther: "",
    manufacturer: "",
    model: "",
    fuelType: "",
    vehiclePurchaseType: "",
    vehiclePurchaseTypeOther: "",
  }));

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<VehicleLoanApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.vehicle,
    maxTenureYears: VEHICLE_LOAN_MAX_TENURE_YEARS,
    sections: ["residence", "business"],
    loadCities,
    banks: masters.banks,
    coApplicant: true,
    validateProduct: (draft, errors) => {
      if (!draft.vehicleType) errors.vehicleType = "Vehicle type is required";
      if (!draft.transmissionType) errors.transmissionType = "Transmission type is required";
      if (!draft.vehiclePurchaseType) errors.vehiclePurchaseType = "Purchase type is required";
      if (!draft.fuelType) errors.fuelType = "Fuel type is required";
      if (!draft.manufacturer.trim()) errors.manufacturer = "Manufacturer is required";
      if (!draft.model.trim()) errors.model = "Model is required";
      if (draft.vehicleType === OTHER_OPTION && !draft.vehicleTypeOther.trim())
        errors.vehicleTypeOther = "Please mention vehicle type";
      if (draft.transmissionType === OTHER_OPTION && !draft.transmissionTypeOther.trim())
        errors.transmissionTypeOther = "Please mention transmission type";
      if (draft.vehiclePurchaseType === OTHER_OPTION && !draft.vehiclePurchaseTypeOther.trim())
        errors.vehiclePurchaseTypeOther = "Please mention purchase type";
    },
    submit: async () => {
      const app = {
        product: "vehicleLoan" as const,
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
        residenceStatus: form.residenceStatus === OTHER_OPTION ? OTHER_OPTION : form.residenceStatus,
        residenceStatusOther:
          form.residenceStatus === OTHER_OPTION ? form.residenceStatusOther.trim() || undefined : undefined,
        vehicleType: form.vehicleType ? (form.vehicleType === OTHER_OPTION ? OTHER_OPTION : form.vehicleType) : undefined,
        vehicleTypeOther: form.vehicleType === OTHER_OPTION ? form.vehicleTypeOther.trim() || undefined : undefined,
        transmissionType: form.transmissionType
          ? form.transmissionType === OTHER_OPTION
            ? OTHER_OPTION
            : form.transmissionType
          : undefined,
        transmissionTypeOther:
          form.transmissionType === OTHER_OPTION ? form.transmissionTypeOther.trim() || undefined : undefined,
        manufacturer: form.manufacturer.trim() || undefined,
        model: form.model.trim() || undefined,
        fuelType: form.fuelType || undefined,
        vehiclePurchaseType: form.vehiclePurchaseType
          ? form.vehiclePurchaseType === OTHER_OPTION
            ? OTHER_OPTION
            : form.vehiclePurchaseType
          : undefined,
        vehiclePurchaseTypeOther:
          form.vehiclePurchaseType === OTHER_OPTION ? form.vehiclePurchaseTypeOther.trim() || undefined : undefined,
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
      const res = await applyVehicleLoan(app);
      return res.data;
    },
    onSubmit,
  });

  return (
    <LoanApplicationFormShell
      productName="Vehicle Loan"
      headline="Unlock the best Vehicle Loan offers suitable for your needs from 43+ lenders"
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
          options: masters.VehicleLoanTenureYears,
          maxYears: VEHICLE_LOAN_MAX_TENURE_YEARS,
          required: true,
        }}
        income={{
          mode: "section",
          employmentTypeOptions: masters.homeEmploymentTypes,
          datePickerPortalId: "Vehicleloan-business-established-datepicker-portal",
        }}
        requirements={{
          after: (
            <>
              <SelectWithOther
                id="vehicleType"
                label="Buying Vehicle Type"
                required
                value={form.vehicleType}
                onChange={(value) => {
                  set("vehicleType", value);
                  if (value !== OTHER_OPTION) set("vehicleTypeOther", "");
                }}
                options={masters.vehicleTypes}
                err={errors.vehicleType}
                otherId="vehicleTypeOther"
                otherLabel="Mention Vehicle Type"
                otherValue={form.vehicleTypeOther}
                onOtherChange={(value) => set("vehicleTypeOther", value)}
                otherPlaceholder="Enter vehicle type"
                otherErr={errors.vehicleTypeOther}
              />
              <SelectWithOther
                id="transmissionType"
                label="Buying Transmission Type"
                required
                value={form.transmissionType}
                onChange={(value) => {
                  set("transmissionType", value);
                  if (value !== OTHER_OPTION) set("transmissionTypeOther", "");
                }}
                options={masters.transmissionTypes}
                err={errors.transmissionType}
                otherId="transmissionTypeOther"
                otherLabel="Mention Transmission Type"
                otherValue={form.transmissionTypeOther}
                onOtherChange={(value) => set("transmissionTypeOther", value)}
                otherPlaceholder="Enter transmission type"
                otherErr={errors.transmissionTypeOther}
              />
              <div id="manufacturer">
                <FieldLabel label="Manufacturer" required />
                <TextField
                  value={form.manufacturer}
                  onChange={(value) => set("manufacturer", value)}
                  placeholder="ex: TATA, Volkswagen, Hyundai"
                  err={errors.manufacturer}
                />
              </div>
              <div id="model">
                <FieldLabel label="Model" required />
                <TextField
                  value={form.model}
                  onChange={(value) => set("model", value)}
                  placeholder="ex: Camry, Civic, Corolla"
                  err={errors.model}
                />
              </div>
              <div id="fuelType">
                <FieldLabel label="Fuel Type" required />
                <SelectField
                  value={form.fuelType}
                  onChange={(value) => set("fuelType", value)}
                  options={masters.fuelTypes}
                  placeholder="Select"
                  err={errors.fuelType}
                />
              </div>
              <SelectWithOther
                id="vehiclePurchaseType"
                label="Wants to Buy a ?"
                required
                value={form.vehiclePurchaseType}
                onChange={(value) => {
                  set("vehiclePurchaseType", value);
                  if (value !== OTHER_OPTION) set("vehiclePurchaseTypeOther", "");
                }}
                options={masters.vehiclePurchaseTypes}
                err={errors.vehiclePurchaseType}
                otherId="vehiclePurchaseTypeOther"
                otherLabel="Mention Purchase Type"
                otherValue={form.vehiclePurchaseTypeOther}
                onOtherChange={(value) => set("vehiclePurchaseTypeOther", value)}
                otherPlaceholder="Enter purchase type"
                otherErr={errors.vehiclePurchaseTypeOther}
              />
            </>
          ),
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
