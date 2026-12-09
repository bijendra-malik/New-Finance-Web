import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { applyHomeLoan } from "../../../../../api/loanApplications";
import type { HomeLoanApplication } from "../../../../../api/loanApplications";
import {
  HOME_LOAN_MAX_TENURE_YEARS,
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
  MULTIPLE_TRANSACTION_BANKS,
  OTHER_OPTION,
  SALARIED,
  SELF_EMPLOYED_BUSINESS,
  SELF_EMPLOYED_PROFESSIONAL,
} from "../../../../../constants/masters";
import { addCustomBankName } from "../../../../../api/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import type { EmploymentFormValues } from "../../../../../components/form/employmentForm";
import { FieldLabel, PincodeInputField, SelectField, SelectWithOther, TextField } from "../../../../../components/form/FormControls";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Type lives in the API layer now (aligned with the backend's HomeLoan document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { HomeLoanApplication };

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: HomeLoanApplication) => void;
}

interface PropertyFields {
  buyingPropertyType: string;
  buyingPropertyTypeOther: string;
  buyingPropertyAge: string;
  buyingPropertyState: string;
  buyingPropertyCity: string;
  buyingPropertyPincode: string;
}

type FormData = BaseFormState & EmploymentFormValues & PropertyFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities, getEmploymentTypesFor } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    buyingPropertyType: "",
    buyingPropertyTypeOther: "",
    buyingPropertyAge: "",
    buyingPropertyState: "",
    buyingPropertyCity: "",
    buyingPropertyPincode: "",
  }));

  const [employmentTypesState, setEmploymentTypesState] = useState<string[]>([]);
  useEffect(() => {
    let cancelled = false;
    getEmploymentTypesFor("home", "homeEmploymentTypes")
      .then((types) => {
        if (!cancelled) setEmploymentTypesState(types);
      })
      .catch(() => {
        /* fallback already returned by the helper */
      });
    return () => {
      cancelled = true;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const employmentTypeOptions = useMemo(
    () => (employmentTypesState.length > 0 ? employmentTypesState : [...masters.homeEmploymentTypes]),
    [employmentTypesState, masters.homeEmploymentTypes],
  );

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<HomeLoanApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.home,
    maxTenureYears: HOME_LOAN_MAX_TENURE_YEARS,
    sections: ["residence", "business", "buyingProperty"],
    loadCities,
    banks: masters.banks,
    includeBusinessLocation: true,
    validateProduct: (draft, errors) => {
      if (!draft.buyingPropertyType) errors.buyingPropertyType = "Buying property type is required";
      else if (draft.buyingPropertyType === OTHER_OPTION && !draft.buyingPropertyTypeOther.trim())
        errors.buyingPropertyTypeOther = "Please mention buying property type";
      if (!draft.buyingPropertyAge.trim())
        errors.buyingPropertyAge = "Buying property age is required (enter 0 if new/under construction)";
      if (!draft.buyingPropertyState) errors.buyingPropertyState = "Buying property state is required";
      if (!draft.buyingPropertyCity) errors.buyingPropertyCity = "Buying property city is required";
      if (!draft.buyingPropertyPincode) errors.buyingPropertyPincode = "Buying property pincode is required";
      else if (!/^[1-9]\d{5}$/.test(draft.buyingPropertyPincode))
        errors.buyingPropertyPincode = "Enter valid 6-digit pincode";
    },
    submit: async () => {
      if (form.existingBanksOther.length > 0) {
        await Promise.allSettled(form.existingBanksOther.map((bank) => addCustomBankName(bank)));
      }
      const res = await applyHomeLoan({
        product: "home" as const,
        employmentType: form.employmentType,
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
        buyingPropertyType: form.buyingPropertyType === OTHER_OPTION ? OTHER_OPTION : form.buyingPropertyType,
        buyingPropertyTypeOther:
          form.buyingPropertyType === OTHER_OPTION ? form.buyingPropertyTypeOther.trim() || undefined : undefined,
        buyingPropertyAge: parseInt(form.buyingPropertyAge) || 0,
        buyingPropertyState: form.buyingPropertyState,
        buyingPropertyCity: form.buyingPropertyCity,
        buyingPropertyPincode: form.buyingPropertyPincode,
        companyName: form.employmentType === SALARIED ? form.companyName : undefined,
        companyType: form.employmentType === SALARIED
          ? (form.companyType === OTHER_OPTION ? OTHER_OPTION : form.companyType)
          : undefined,
        companyTypeOther: form.employmentType === SALARIED
          ? (form.companyType === OTHER_OPTION ? (form.companyTypeOther.trim() || undefined) : undefined)
          : undefined,
        monthlyNetSalary: form.employmentType === SALARIED ? form.monthlyNetSalary : undefined,
        salaryReceivedAs: form.employmentType === SALARIED ? form.salaryReceivedAs : undefined,
        salaryBankName: form.employmentType === SALARIED && form.salaryReceivedAs !== "Cash"
          ? (form.salaryBankName === OTHER_OPTION ? OTHER_OPTION : form.salaryBankName)
          : undefined,
        salaryBankNameOther: form.employmentType === SALARIED && form.salaryReceivedAs !== "Cash"
          ? (form.salaryBankName === OTHER_OPTION ? (form.salaryBankNameOther.trim() || undefined) : undefined)
          : undefined,
        businessName: form.employmentType === SELF_EMPLOYED_BUSINESS ? form.businessName : undefined,
        businessType: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.businessType === OTHER_OPTION ? OTHER_OPTION : form.businessType)
          : undefined,
        businessTypeOther: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.businessType === OTHER_OPTION ? (form.businessTypeOther.trim() || undefined) : undefined)
          : undefined,
        gstNumber: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.gstNumber.trim() ? form.gstNumber.toUpperCase() : undefined)
          : undefined,
        companyPanNumber: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? form.companyPanNumber.toUpperCase()
          : undefined,
        natureOfBusiness: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.natureOfBusiness === OTHER_OPTION ? OTHER_OPTION : form.natureOfBusiness)
          : undefined,
        natureOfBusinessOther: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.natureOfBusiness === OTHER_OPTION ? (form.natureOfBusinessOther.trim() || undefined) : undefined)
          : undefined,
        industryType: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.industryType === OTHER_OPTION ? OTHER_OPTION : form.industryType)
          : undefined,
        industryTypeOther: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.industryType === OTHER_OPTION ? (form.industryTypeOther.trim() || undefined) : undefined)
          : undefined,
        subIndustry: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.subIndustry.trim() || undefined)
          : undefined,
        businessEstablishedDate:
          form.employmentType === SELF_EMPLOYED_BUSINESS && form.businessEstablishedDate
            ? new Date(form.businessEstablishedDate).toISOString()
            : undefined,
        transactionBankName: form.employmentType === SELF_EMPLOYED_BUSINESS
          ? (form.transactionBankName === OTHER_OPTION
            ? OTHER_OPTION
            : form.transactionBankName === MULTIPLE_TRANSACTION_BANKS
              ? { displayName: MULTIPLE_TRANSACTION_BANKS, banks: form.transactionBanks }
              : form.transactionBankName || undefined)
          : undefined,
        transactionBankOther: form.employmentType === SELF_EMPLOYED_BUSINESS && form.transactionBankName === OTHER_OPTION
          ? (form.transactionBankNameOther.trim() || undefined)
          : undefined,
        lastYearTurnover: form.employmentType === SELF_EMPLOYED_BUSINESS ? form.lastYearTurnover : undefined,
        last2YearsTurnover: form.employmentType === SELF_EMPLOYED_BUSINESS ? form.last2YearsTurnover : undefined,
        lastYearNetIncome: form.employmentType === SELF_EMPLOYED_BUSINESS ? form.lastYearNetIncome : undefined,
        last2YearsNetIncome: form.employmentType === SELF_EMPLOYED_BUSINESS ? form.last2YearsNetIncome : undefined,
        profession: form.employmentType === SELF_EMPLOYED_PROFESSIONAL
          ? (form.profession === OTHER_OPTION ? OTHER_OPTION : form.profession)
          : undefined,
        professionOther: form.employmentType === SELF_EMPLOYED_PROFESSIONAL
          ? (form.profession === OTHER_OPTION ? (form.professionOther.trim() || undefined) : undefined)
          : undefined,
        currentYearTurnover: form.employmentType === SELF_EMPLOYED_PROFESSIONAL ? form.currentYearTurnover : undefined,
        priorYearTurnover: form.employmentType === SELF_EMPLOYED_PROFESSIONAL ? form.priorYearTurnover : undefined,
        currentYearNetIncome: form.employmentType === SELF_EMPLOYED_PROFESSIONAL ? form.currentYearNetIncome : undefined,
        previousYearNetIncome:
          form.employmentType === SELF_EMPLOYED_PROFESSIONAL ? form.previousYearNetIncome : undefined,
        businessState:
          form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL
            ? form.businessState
            : undefined,
        businessCity:
          form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL
            ? form.businessCity
            : undefined,
        businessPincode:
          form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL
            ? form.businessPincode
            : undefined,
        businessPlaceStatus:
          form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL
            ? (form.businessPlaceStatus === OTHER_OPTION ? OTHER_OPTION : form.businessPlaceStatus)
            : undefined,
        businessPlaceStatusOther:
          form.employmentType === SELF_EMPLOYED_BUSINESS || form.employmentType === SELF_EMPLOYED_PROFESSIONAL
            ? (form.businessPlaceStatus === OTHER_OPTION
              ? (form.businessPlaceStatusOther.trim() || undefined)
              : undefined)
            : undefined,
        loanAmount: form.loanAmount,
        loanTenure: form.loanTenureYears === MORE_THAN_TENURE_OPTION ? form.loanTenureYearsCustom : form.loanTenureYears,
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

  const buyingPropertyCityOptions = useMemo(
    () => loadCities(form.buyingPropertyState),
    [form.buyingPropertyState, loadCities],
  );

  return (
    <LoanApplicationFormShell
      productName="Home Loan"
      headline="Unlock the best Home Loan offers suitable for your needs from 43+ lenders"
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
          options: masters.homeLoanTenureYears,
          maxYears: HOME_LOAN_MAX_TENURE_YEARS,
          required: true,
        }}
        income={{
          mode: "section",
          employmentTypeOptions,
          datePickerPortalId: "home-business-established-datepicker-portal",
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
                options={masters.buyingPropertyTypes}
                err={errors.buyingPropertyType}
                otherId="buyingPropertyTypeOther"
                otherLabel="Mention Buying Property Type"
                otherValue={form.buyingPropertyTypeOther}
                onOtherChange={(value) => set("buyingPropertyTypeOther", value)}
                otherPlaceholder="Enter property type"
                otherErr={errors.buyingPropertyTypeOther}
              />
              <div id="buyingPropertyAge">
                <FieldLabel label="Buying Property Age" required />
                <TextField
                  type="number"
                  value={form.buyingPropertyAge}
                  onChange={(value) => set("buyingPropertyAge", value.replace(/\D/g, ""))}
                  placeholder="In Years (0 If Property Is New/Under Construction)"
                  err={errors.buyingPropertyAge}
                />
              </div>
              <PincodeInputField
                id="buyingPropertyPincode"
                label="Buying Property Pincode"
                value={form.buyingPropertyPincode}
                onChange={(value) => set("buyingPropertyPincode", value)}
                onResolved={(result) => onPincodeResolved("buyingProperty", result)}
                err={errors.buyingPropertyPincode}
              />
              <div id="buyingPropertyState">
                <FieldLabel label="Buying Property State" required />
                <SelectField
                  value={form.buyingPropertyState}
                  onChange={(value) => {
                    set("buyingPropertyState", value);
                    set("buyingPropertyCity", "");
                    loadCities(value);
                  }}
                  options={masters.states}
                  placeholder="Select"
                  err={errors.buyingPropertyState}
                />
              </div>
              <div id="buyingPropertyCity">
                <FieldLabel label="Buying Property City" required />
                <SelectField
                  value={form.buyingPropertyCity}
                  onChange={(value) => set("buyingPropertyCity", value)}
                  options={buyingPropertyCityOptions}
                  placeholder={form.buyingPropertyState ? "Select city" : "Select state first"}
                  disabled={!form.buyingPropertyState}
                  err={errors.buyingPropertyCity}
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
