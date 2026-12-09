import { useMemo, useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { THEME as C } from "../../../../../constants/theme";
import {
  GOLD_LOAN_MAX_TENURE_YEARS,
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
  OTHER_OPTION,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import { AmountField, FieldLabel, SelectWithOther, TextField } from "../../../../../components/form/FormControls";
import { FORM } from "../../../../../constants/formStyles";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyGoldLoan } from "../../../../../api/loanApplications";
import type { GoldLoanApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Field set mirrors LoanAgainstProperty's ApplicationForm.
export type { GoldLoanApplication } from "../../../../../api/loanApplications";

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: GoldLoanApplication) => void;
}

interface GoldFields {
  typeOfLoan: string;
  typeOfLoanOther: string;
  goldCarats: string;
  goldCaratsOther: string;
  goldWeight: number;
  jewelryGoldWeight: number;
  jewelryStoneWeight: number;
  jewelryOtherMaterialName: string;
  jewelryOtherMaterialWeight: number;
  jewelryOtherMaterials: { name: string; weight: number }[];
  collateralPropertyMarketValue: number;
}

type FormData = BaseFormState & EmploymentFormValues & GoldFields;

const JEWELLERY = "Jewellery";

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    typeOfLoan: "",
    typeOfLoanOther: "",
    goldCarats: "",
    goldCaratsOther: "",
    goldWeight: 0,
    jewelryGoldWeight: 0,
    jewelryStoneWeight: 0,
    jewelryOtherMaterialName: "",
    jewelryOtherMaterialWeight: 0,
    jewelryOtherMaterials: [],
    collateralPropertyMarketValue: 0,
  }));

  const goldCaratsOptions = useMemo(
    () => (form.typeOfLoan === JEWELLERY ? masters.goldCaratsJewelry : masters.goldCaratsNonJewelry),
    [form.typeOfLoan, masters.goldCaratsJewelry, masters.goldCaratsNonJewelry],
  );

  const {
    set, errors, shellProps, mergeForm, touch, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<GoldLoanApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.gold,
    maxTenureYears: GOLD_LOAN_MAX_TENURE_YEARS,
    sections: ["residence", "business"],
    loadCities,
    banks: masters.banks,
    includeBusinessLocation: true,
    validateProduct: (draft, errors) => {
      if (!draft.typeOfLoan) errors.typeOfLoan = "Please select type of loan";
      else if (draft.typeOfLoan === OTHER_OPTION && !draft.typeOfLoanOther.trim())
        errors.typeOfLoanOther = "Please mention type of loan";
      if (!draft.goldCarats) errors.goldCarats = "Please select gold Karat";
      else if (draft.goldCarats === OTHER_OPTION && !draft.goldCaratsOther.trim())
        errors.goldCaratsOther = "Please mention gold Karat";
      if (draft.typeOfLoan !== JEWELLERY && !draft.goldWeight) errors.goldWeight = "Gold weight is required";
      if (draft.typeOfLoan === JEWELLERY && !draft.jewelryGoldWeight)
        errors.jewelryGoldWeight = "Gold weight in jewellery is required";
      else if (draft.typeOfLoan === JEWELLERY && draft.jewelryGoldWeight + draft.jewelryStoneWeight > 5000)
        errors.jewelryGoldWeight = "Total gold weight cannot exceed 5 kg (5000 g)";
      else if (draft.typeOfLoan === JEWELLERY && draft.jewelryGoldWeight + draft.jewelryStoneWeight <= 0)
        errors.jewelryGoldWeight = "Please enter the total gold weight for jewellery";
      if (!draft.collateralPropertyMarketValue)
        errors.collateralPropertyMarketValue = "Collateral property market value is required";
      else if (draft.collateralPropertyMarketValue > 1000000000)
        errors.collateralPropertyMarketValue = "Gold market value cannot exceed ₹1,00,00,00,000";
    },
    submit: async () => {
      const application = {
        product: "goldLoan" as const,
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
        typeOfLoan: form.typeOfLoan,
        typeOfLoanOther: form.typeOfLoan === OTHER_OPTION ? form.typeOfLoanOther.trim() || undefined : undefined,
        goldCarats: form.goldCarats,
        goldCaratsOther: form.goldCarats === OTHER_OPTION ? form.goldCaratsOther.trim() || undefined : undefined,
        goldWeight: form.typeOfLoan === JEWELLERY ? form.jewelryGoldWeight : form.goldWeight,
        jewelryGoldWeight: form.typeOfLoan === JEWELLERY ? form.jewelryGoldWeight : undefined,
        jewelryStoneWeight: form.typeOfLoan === JEWELLERY ? form.jewelryStoneWeight : undefined,
        jewelryOtherMaterials:
          form.typeOfLoan === JEWELLERY && form.jewelryOtherMaterials.length > 0
            ? form.jewelryOtherMaterials
            : undefined,
        collateralPropertyMarketValue: form.collateralPropertyMarketValue,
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
      const res = await applyGoldLoan(application);
      return res.data;
    },
    onSubmit,
  });

  const setTypeOfLoan = (value: string) => {
    setForm((previous) => ({
      ...previous,
      typeOfLoan: value,
      typeOfLoanOther: value === OTHER_OPTION ? previous.typeOfLoanOther : "",
      goldCarats: "",
      goldCaratsOther: "",
      goldWeight: 0,
      jewelryGoldWeight: 0,
      jewelryStoneWeight: 0,
      jewelryOtherMaterialName: "",
      jewelryOtherMaterialWeight: 0,
      jewelryOtherMaterials: [],
    }));
    touch("typeOfLoan");
  };

  const setGoldCarats = (value: string) => {
    set("goldCarats", value);
    if (value !== OTHER_OPTION) set("goldCaratsOther", "");
  };

  const addJewelryOtherMaterial = () => {
    const name = form.jewelryOtherMaterialName.trim();
    if (!name || !form.jewelryOtherMaterialWeight) return;
    setForm((previous) => ({
      ...previous,
      jewelryOtherMaterials: [...previous.jewelryOtherMaterials, { name, weight: previous.jewelryOtherMaterialWeight }],
      jewelryOtherMaterialName: "",
      jewelryOtherMaterialWeight: 0,
    }));
  };

  const removeJewelryOtherMaterial = (index: number) =>
    setForm((previous) => ({
      ...previous,
      jewelryOtherMaterials: previous.jewelryOtherMaterials.filter((_, i) => i !== index),
    }));

  return (
    <LoanApplicationFormShell
      productName="Gold Loan"
      headline="Unlock the best Gold Loan offers suitable for your needs from 43+ lenders"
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
          label: "Required Loan Tenure",
          options: masters.goldLoanTenureYears,
          maxYears: GOLD_LOAN_MAX_TENURE_YEARS,
        }}
        requirements={{
          after: (
            <>
              <SelectWithOther
                id="typeOfLoan"
                label="Gold Form"
                required
                value={form.typeOfLoan}
                onChange={setTypeOfLoan}
                options={masters.goldLoanTypes}
                err={errors.typeOfLoan}
                otherId="typeOfLoanOther"
                otherLabel="Mention Type of Loan"
                otherValue={form.typeOfLoanOther}
                onOtherChange={(value) => set("typeOfLoanOther", value)}
                otherPlaceholder="Enter type of loan"
                otherErr={errors.typeOfLoanOther}
              />
              <SelectWithOther
                id="goldCarats"
                label="Gold Karat"
                required
                value={form.goldCarats}
                onChange={setGoldCarats}
                options={goldCaratsOptions}
                placeholder={form.typeOfLoan ? "Select" : "Select type of loan first"}
                disabled={!form.typeOfLoan}
                err={errors.goldCarats}
                otherId="goldCaratsOther"
                otherLabel="Mention Gold Karat"
                otherValue={form.goldCaratsOther}
                onOtherChange={(value) => set("goldCaratsOther", value)}
                otherPlaceholder="Enter gold Karat"
                otherErr={errors.goldCaratsOther}
              />
              {form.typeOfLoan !== JEWELLERY && (
                <div id="goldWeight">
                  <FieldLabel label="Gold Weight (Approx)" required />
                  <TextField
                    type="number"
                    value={form.goldWeight === 0 ? "" : String(form.goldWeight)}
                    onChange={(value) => set("goldWeight", Math.max(0, parseFloat(value) || 0))}
                    placeholder="e.g. 20 (In Grams)"
                    err={errors.goldWeight}
                  />
                </div>
              )}
              {form.typeOfLoan === JEWELLERY && (
                <>
                  <div className="md:col-span-2">
                    <h3 className="text-sm font-bold mt-2" style={{ color: C.dark }}>
                      Total Weight of Jewellery (In Grams)
                    </h3>
                  </div>
                  <div id="jewelryGoldWeight">
                    <FieldLabel label="Gold Weight in Jewellery" required />
                    <TextField
                      type="number"
                      value={form.jewelryGoldWeight === 0 ? "" : String(form.jewelryGoldWeight)}
                      onChange={(value) => set("jewelryGoldWeight", Math.max(0, parseFloat(value) || 0))}
                      placeholder="e.g. 25"
                      err={errors.jewelryGoldWeight}
                    />
                  </div>
                  <div id="jewelryStoneWeight">
                    <FieldLabel label="Stone Weight in Jewellery" />
                    <TextField
                      type="number"
                      value={form.jewelryStoneWeight === 0 ? "" : String(form.jewelryStoneWeight)}
                      onChange={(value) => set("jewelryStoneWeight", Math.max(0, parseFloat(value) || 0))}
                      placeholder="e.g. 2 (Enter 0 If None)"
                    />
                  </div>
                  <div className="md:col-span-2" id="jewelryOtherMaterials">
                    <FieldLabel label="Other Material Weight in Jewellery" />
                    <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3 items-start">
                      <TextField
                        value={form.jewelryOtherMaterialName}
                        onChange={(value) => set("jewelryOtherMaterialName", value)}
                        placeholder="Material Name e.g. Diamond"
                      />
                      <TextField
                        type="number"
                        value={form.jewelryOtherMaterialWeight === 0 ? "" : String(form.jewelryOtherMaterialWeight)}
                        onChange={(value) => set("jewelryOtherMaterialWeight", Math.max(0, parseFloat(value) || 0))}
                        placeholder="Weight In Grams e.g. 2"
                      />
                      <button
                        type="button"
                        onClick={addJewelryOtherMaterial}
                        className="px-5 py-2.5 rounded-xl text-sm font-bold text-white shrink-0 transition-all hover:opacity-90 w-full md:w-auto"
                        style={{ background: C.teal }}
                      >
                        Add
                      </button>
                    </div>
                    {form.jewelryOtherMaterials.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {form.jewelryOtherMaterials.map((material, index) => (
                          <li
                            key={`${material.name}-${index}`}
                            className="flex items-center justify-between px-3 py-2 rounded-lg text-sm"
                            style={{ background: `${C.teal14}`, border: `1px solid ${C.teal22}` }}
                          >
                            <span style={{ color: C.dark }}>
                              {index + 1}. {material.name} — {material.weight} g
                            </span>
                            <button
                              type="button"
                              onClick={() => removeJewelryOtherMaterial(index)}
                              className="text-xs font-semibold ml-3 shrink-0 hover:underline"
                              style={{ color: FORM.error }}
                            >
                              Remove
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </>
              )}
              <div id="collateralPropertyMarketValue">
                <FieldLabel label="Current Gold Market Value (Approx)" required />
                <AmountField
                  value={form.collateralPropertyMarketValue === 0 ? "" : String(form.collateralPropertyMarketValue)}
                  onChange={(value) => set("collateralPropertyMarketValue", parseInt(value) || 0)}
                  placeholder="Enter Amount In INR"
                  err={errors.collateralPropertyMarketValue}
                />
              </div>
            </>
          ),
        }}
        income={{
          mode: "section",
          employmentTypeOptions: masters.goldLoanEmploymentTypes,
          datePickerPortalId: "goldloan-business-established-datepicker-portal",
        }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
