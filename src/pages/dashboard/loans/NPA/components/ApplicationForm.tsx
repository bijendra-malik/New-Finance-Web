import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { THEME as C } from "../../../../../constants/theme";
import { FORM } from "../../../../../constants/formStyles";
import { LOAN_AMOUNT_RANGES, NPA_MAX_TENURE_YEARS, OTHER_OPTION } from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import {
  AmountField,
  FieldLabel,
  FormCard,
  MORE_THAN_TENURE_OPTION,
  OtherOptionList,
  PillMultiSelect,
  SelectWithOther,
} from "../../../../../components/form/FormControls";
import { buildProductSections } from "./receiptSections";
import { applyNPA } from "../../../../../api/loanApplications";
import type { NPAApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { CollateralPropertySection } from "../../shared/CollateralPropertySection";
import {
  collateralPropertyPayload,
  initialCollateralPropertyFields,
  validateCollateralProperty,
  type CollateralPropertyFields,
} from "../../shared/collateralProperty";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Field set mirrors LoanAgainstProperty's ApplicationForm — NPA resolution is typically negotiated against the same kind of property collateral.
export type { NPAApplication } from "../../../../../api/loanApplications";

const OTS_OFFER_OPTION = "OTS Offer";
const NPA_STATUS_OPTIONS = [
  "1-6 Months", "12 Months", "More Than 1 Year", "More Than 2 Years", "More Than 3 Years",
  OTS_OFFER_OPTION, "Case in NCLT", "Property Recovered By Bank", "Property Is About To Auctioned",
  OTHER_OPTION,
];

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: NPAApplication) => void;
}

interface NpaFields {
  npaStatus: string;
  npaStatusOther: string;
  otsOfferAmount: number;
  npaPrincipalLoanAmount: number;
  npaCurrentOutstandingAmount: number;
  existingBanksNpa: string[];
  existingBanksNpaOther: string[];
  existingBanksNonNpa: string[];
  existingBanksNonNpaOther: string[];
  existingLoanTypesNpa: string[];
  existingLoanTypesNpaOther: string[];
  existingLoanTypesNonNpa: string[];
  existingLoanTypesNonNpaOther: string[];
}

type FormData = BaseFormState & EmploymentFormValues & CollateralPropertyFields & NpaFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    ...initialCollateralPropertyFields(),
    npaStatus: "",
    npaStatusOther: "",
    otsOfferAmount: 0,
    npaPrincipalLoanAmount: 0,
    npaCurrentOutstandingAmount: 0,
    existingBanksNpa: [],
    existingBanksNpaOther: [],
    existingBanksNonNpa: [],
    existingBanksNonNpaOther: [],
    existingLoanTypesNpa: [],
    existingLoanTypesNpaOther: [],
    existingLoanTypesNonNpa: [],
    existingLoanTypesNonNpaOther: [],
  }));

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved, hasExposure,
  } = useProductFormState<NPAApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.npa,
    maxTenureYears: NPA_MAX_TENURE_YEARS,
    sections: ["residence", "business", "collateralProperty"],
    loadCities,
    banks: masters.banks,
    coApplicant: true,
    includeBusinessLocation: true,
    untouchEmploymentFields: false,
    exposureSelection: {
      banks: [form.existingBanksNpa, form.existingBanksNonNpa],
      loanTypes: [form.existingLoanTypesNpa, form.existingLoanTypesNonNpa],
    },
    validateProduct: (draft, errors) => {
      validateCollateralProperty(draft, errors, {
        typeMessage: "Please select the collateral property backing this account",
      });

      if (!draft.npaStatus) errors.npaStatus = "NPA status is required";
      else if (draft.npaStatus === OTS_OFFER_OPTION && !draft.otsOfferAmount)
        errors.otsOfferAmount = "OTS offer amount is required";
      else if (draft.npaStatus === OTHER_OPTION && !draft.npaStatusOther.trim())
        errors.npaStatusOther = "Please mention NPA status";
      if (!draft.npaPrincipalLoanAmount) errors.npaPrincipalLoanAmount = "NPA principal loan amount is required";
      if (!draft.npaCurrentOutstandingAmount)
        errors.npaCurrentOutstandingAmount = "NPA current outstanding amount is required";
    },
    submit: async () => {
      const app = {
        product: "npaLoan" as const,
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
        ...collateralPropertyPayload(form),
        npaStatus: form.npaStatus === OTHER_OPTION ? OTHER_OPTION : form.npaStatus,
        npaStatusOther: form.npaStatus === OTHER_OPTION ? form.npaStatusOther.trim() || undefined : undefined,
        otsOfferAmount: form.npaStatus === OTS_OFFER_OPTION ? form.otsOfferAmount : undefined,
        npaPrincipalLoanAmount: form.npaPrincipalLoanAmount,
        npaCurrentOutstandingAmount: form.npaCurrentOutstandingAmount,
        ...employmentPayload(form),
        loanAmount: form.loanAmount,
        loanTenure: form.loanTenureYears === MORE_THAN_TENURE_OPTION ? form.loanTenureYearsCustom : form.loanTenureYears,
        existingEMI: parseInt(form.existingEMI) || 0,
        existingLoanAmount: parseInt(form.existingLoanAmount) || 0,
        existingBanksNpa: form.existingBanksNpa,
        existingBanksNpaOther: form.existingBanksNpaOther,
        existingBanksNonNpa: form.existingBanksNonNpa,
        existingBanksNonNpaOther: form.existingBanksNonNpaOther,
        existingLoanTypesNpa: form.existingLoanTypesNpa,
        existingLoanTypesNpaOther: form.existingLoanTypesNpaOther,
        existingLoanTypesNonNpa: form.existingLoanTypesNonNpa,
        existingLoanTypesNonNpaOther: form.existingLoanTypesNonNpaOther,
      };
      const res = await applyNPA(app);
      return res.data;
    },
    onSubmit,
  });

  const addOtherBankNpa = (value: string) =>
    setForm((previous) => ({ ...previous, existingBanksNpaOther: [...previous.existingBanksNpaOther, value] }));
  const removeOtherBankNpa = (index: number) =>
    setForm((previous) => ({
      ...previous,
      existingBanksNpaOther: previous.existingBanksNpaOther.filter((_, i) => i !== index),
    }));

  const addOtherBankNonNpa = (value: string) =>
    setForm((previous) => ({ ...previous, existingBanksNonNpaOther: [...previous.existingBanksNonNpaOther, value] }));
  const removeOtherBankNonNpa = (index: number) =>
    setForm((previous) => ({
      ...previous,
      existingBanksNonNpaOther: previous.existingBanksNonNpaOther.filter((_, i) => i !== index),
    }));

  const addOtherLoanTypeNpa = (value: string) =>
    setForm((previous) => ({ ...previous, existingLoanTypesNpaOther: [...previous.existingLoanTypesNpaOther, value] }));
  const removeOtherLoanTypeNpa = (index: number) =>
    setForm((previous) => ({
      ...previous,
      existingLoanTypesNpaOther: previous.existingLoanTypesNpaOther.filter((_, i) => i !== index),
    }));

  const addOtherLoanTypeNonNpa = (value: string) =>
    setForm((previous) => ({
      ...previous,
      existingLoanTypesNonNpaOther: [...previous.existingLoanTypesNonNpaOther, value],
    }));
  const removeOtherLoanTypeNonNpa = (index: number) =>
    setForm((previous) => ({
      ...previous,
      existingLoanTypesNonNpaOther: previous.existingLoanTypesNonNpaOther.filter((_, i) => i !== index),
    }));

  return (
    <LoanApplicationFormShell
      productName="NPA / OTS Funding"
      headline="Unlock the best NPA offers suitable for your needs from 43+ lenders"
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
        exposure={false}
        tenure={{
          label: "Required Tenure (in years)",
          options: masters.npaTenureYears,
          maxYears: NPA_MAX_TENURE_YEARS,
        }}
        requirements={{
          title: "New Loan Requirements",
          subtitle: "How much do you need and for how long?",
          after: (
            <>
              <CollateralPropertySection
                form={form}
                errors={errors}
                set={set}
                masters={masters}
                loadCities={loadCities}
                onPincodeResolved={onPincodeResolved}
                label="Collateral Property Type"
              />
            </>
          ),
        }}
        top={
          <FormCard title="NPA Details" subtitle="Tell us about the current status of this NPA account">
            <div className={FORM.grid}>
              <SelectWithOther
                id="npaStatus"
                label="NPA Status (For how long account in NPA)"
                required
                value={form.npaStatus}
                onChange={(value) => {
                  set("npaStatus", value);
                  if (value !== OTS_OFFER_OPTION) set("otsOfferAmount", 0);
                  if (value !== OTHER_OPTION) set("npaStatusOther", "");
                }}
                options={NPA_STATUS_OPTIONS}
                err={errors.npaStatus}
                otherId="npaStatusOther"
                otherLabel="Mention NPA Status"
                otherValue={form.npaStatusOther}
                onOtherChange={(value) => set("npaStatusOther", value)}
                otherPlaceholder="Enter NPA status"
                otherErr={errors.npaStatusOther}
              />
              {form.npaStatus === OTS_OFFER_OPTION && (
                <div id="otsOfferAmount">
                  <FieldLabel label="OTS Offer By Bank" required />
                  <AmountField
                    value={form.otsOfferAmount === 0 ? "" : String(form.otsOfferAmount)}
                    onChange={(value) => set("otsOfferAmount", parseInt(value) || 0)}
                    placeholder="Enter Amount In INR"
                    err={errors.otsOfferAmount}
                  />
                </div>
              )}
              <div id="npaPrincipalLoanAmount">
                <FieldLabel label="NPA Principal Loan Amount" required />
                <AmountField
                  value={form.npaPrincipalLoanAmount === 0 ? "" : String(form.npaPrincipalLoanAmount)}
                  onChange={(value) => set("npaPrincipalLoanAmount", parseInt(value) || 0)}
                  placeholder="Enter Amount In INR"
                  err={errors.npaPrincipalLoanAmount}
                />
              </div>
              <div id="npaCurrentOutstandingAmount">
                <FieldLabel label="NPA Current Outstanding Amount" required />
                <AmountField
                  value={form.npaCurrentOutstandingAmount === 0 ? "" : String(form.npaCurrentOutstandingAmount)}
                  onChange={(value) => set("npaCurrentOutstandingAmount", parseInt(value) || 0)}
                  placeholder="Enter Amount In INR"
                  err={errors.npaCurrentOutstandingAmount}
                />
              </div>
            </div>
          </FormCard>
        }
        income={{
          mode: "section",
          employmentTypeOptions: masters.npaEmploymentTypes,
          datePickerPortalId: "npa-business-established-datepicker-portal",
        }}
      >
        <FormCard title="Existing Loan Exposure" subtitle="Fill 0 if you have no other existing loans">
          <div className={`${FORM.grid} mb-6`}>
            <div id="existingEMI">
              <FieldLabel label="Existing Loan EMI (Total)" required />
              <AmountField
                value={form.existingEMI}
                onChange={(value) => set("existingEMI", value.replace(/\D/g, ""))}
                placeholder="Enter Amount In INR"
                err={errors.existingEMI}
              />
            </div>
            <div id="existingLoanAmount">
              <FieldLabel label="Existing Loan Amount (Total)" required />
              <AmountField
                value={form.existingLoanAmount}
                onChange={(value) => set("existingLoanAmount", value.replace(/\D/g, ""))}
                placeholder="Enter Amount In INR"
                err={errors.existingLoanAmount}
              />
            </div>
          </div>

          <div className="mb-5">
            <FieldLabel label="Existing Loan Bank's Name (NPA)" />
            {!hasExposure && (
              <p className="text-xs mb-2" style={{ color: C.gray }}>
                Enter Existing Total EMI or Existing Loan Amount above to enable selection
              </p>
            )}
            <PillMultiSelect
              options={masters.banks}
              selected={form.existingBanksNpa}
              disabled={!hasExposure}
              onChange={(values) =>
                setForm((previous) => ({
                  ...previous,
                  existingBanksNpa: values,
                  existingBanksNpaOther: values.includes(OTHER_OPTION) ? previous.existingBanksNpaOther : [],
                }))
              }
              color={C.teal}
            />

            {hasExposure && form.existingBanksNpa.includes(OTHER_OPTION) && (
              <OtherOptionList
                label="Other Existing Loan Bank Name (NPA)"
                placeholder="Enter Other Bank Name"
                items={form.existingBanksNpaOther}
                onAdd={addOtherBankNpa}
                onRemove={removeOtherBankNpa}
                color={C.teal}
                existingOptions={masters.banks}
              />
            )}
          </div>

          <div className="mb-5">
            <FieldLabel label="Existing Loan Types (NPA)" />
            {!hasExposure && (
              <p className="text-xs mb-2" style={{ color: C.gray }}>
                Enter Existing Total EMI or Existing Loan Amount above to enable selection
              </p>
            )}
            <PillMultiSelect
              options={masters.existingLoanTypes}
              selected={form.existingLoanTypesNpa}
              disabled={!hasExposure}
              onChange={(values) =>
                setForm((previous) => ({
                  ...previous,
                  existingLoanTypesNpa: values,
                  existingLoanTypesNpaOther: values.includes(OTHER_OPTION) ? previous.existingLoanTypesNpaOther : [],
                }))
              }
              color={C.navy}
            />

            {hasExposure && form.existingLoanTypesNpa.includes(OTHER_OPTION) && (
              <OtherOptionList
                label="Other Existing Loan Types (NPA)"
                placeholder="Enter Other Loan Type"
                items={form.existingLoanTypesNpaOther}
                onAdd={addOtherLoanTypeNpa}
                onRemove={removeOtherLoanTypeNpa}
                color={C.navy}
                existingOptions={masters.existingLoanTypes}
              />
            )}
          </div>

          <div className="mb-5">
            <FieldLabel label="Existing Loan Bank's Name (Non NPA)" />
            {!hasExposure && (
              <p className="text-xs mb-2" style={{ color: C.gray }}>
                Enter Existing Total EMI or Existing Loan Amount above to enable selection
              </p>
            )}
            <PillMultiSelect
              options={masters.banks}
              selected={form.existingBanksNonNpa}
              disabled={!hasExposure}
              onChange={(values) =>
                setForm((previous) => ({
                  ...previous,
                  existingBanksNonNpa: values,
                  existingBanksNonNpaOther: values.includes(OTHER_OPTION) ? previous.existingBanksNonNpaOther : [],
                }))
              }
              color={C.teal}
            />

            {hasExposure && form.existingBanksNonNpa.includes(OTHER_OPTION) && (
              <OtherOptionList
                label="Other Existing Loan Bank Name (Non NPA)"
                placeholder="Enter Other Bank Name"
                items={form.existingBanksNonNpaOther}
                onAdd={addOtherBankNonNpa}
                onRemove={removeOtherBankNonNpa}
                color={C.teal}
                existingOptions={masters.banks}
              />
            )}
          </div>

          <div>
            <FieldLabel label="Existing Loan Types (Non NPA)" />
            {!hasExposure && (
              <p className="text-xs mb-2" style={{ color: C.gray }}>
                Enter Existing Total EMI or Existing Loan Amount above to enable selection
              </p>
            )}
            <PillMultiSelect
              options={masters.existingLoanTypes}
              selected={form.existingLoanTypesNonNpa}
              disabled={!hasExposure}
              onChange={(values) =>
                setForm((previous) => ({
                  ...previous,
                  existingLoanTypesNonNpa: values,
                  existingLoanTypesNonNpaOther: values.includes(OTHER_OPTION)
                    ? previous.existingLoanTypesNonNpaOther
                    : [],
                }))
              }
              color={C.navy}
            />

            {hasExposure && form.existingLoanTypesNonNpa.includes(OTHER_OPTION) && (
              <OtherOptionList
                label="Other Existing Loan Types (Non NPA)"
                placeholder="Enter Other Loan Type"
                items={form.existingLoanTypesNonNpaOther}
                onAdd={addOtherLoanTypeNonNpa}
                onRemove={removeOtherLoanTypeNonNpa}
                color={C.navy}
                existingOptions={masters.existingLoanTypes}
              />
            )}
          </div>
        </FormCard>
      </ProductFormLayout>
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
