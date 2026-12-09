import { useState } from "react";
import { useAuth } from "../../../../../context/authContext";
import { THEME as C } from "../../../../../constants/theme";
import {
  FILM_LOAN_MAX_TENURE_YEARS,
  LOAN_AMOUNT_RANGES,
  MORE_THAN_TENURE_OPTION,
  OTHER_OPTION,
} from "../../../../../constants/masters";
import { useMasters } from "../../../../../hooks/useMasters";
import LoanApplicationFormShell from "../../../../../components/form/LoanApplicationFormShell";
import { employmentPayload, type EmploymentFormValues } from "../../../../../components/form/employmentForm";
import {
  AmountField,
  FieldError,
  FieldLabel,
  OtherOptionList,
  PillMultiSelect,
  SelectWithOther,
} from "../../../../../components/form/FormControls";
import { stripOther } from "../../../../../utils/validation";
import { buildProductSections } from "./receiptSections";
import { applyFilmLoan } from "../../../../../api/loanApplications";
import type { FilmLoanApplication } from "../../../../../api/loanApplications";
import ProductFormLayout from "../../shared/ProductFormLayout";
import BusinessIncomeSection from "../../shared/BusinessIncomeSection";
import { initialBaseForm, initialEmploymentFields, type BaseFormState } from "../../shared/baseFormState";
import { useProductFormState } from "../../shared/useProductFormState";

// Local type — no backend yet, this is purely the shape used to render the UI success state Type lives in the API layer (aligned with the backend's FilmLoan document); re-exported so the dashboard and LoanStatus imports keep working unchanged.
export type { FilmLoanApplication } from "../../../../../api/loanApplications";

const FILM_LANGUAGES = [
  "Hindi", "English", "Tamil", "Telugu", "Malayalam", "Kannada", "Bengali", "Marathi", "Punjabi",
  "Gujarati", "Bhojpuri", "Odia", "Assamese", OTHER_OPTION,
];
const FILM_CATEGORIES = ["Hollywood", "Bollywood", "Tollywood", OTHER_OPTION];
const MAX_STAR_CAST = 5;

interface ApplicationFormProps {
  userName?: string;
  userEmail?: string;
  onSubmit?: (id: string, app: FilmLoanApplication) => void;
}

interface FilmFields {
  filmComesUnder: string;
  filmComesUnderOther: string;
  filmLanguages: string[];
  filmLanguagesOther: string[];
  starCastNames: string[];
  totalProjectCost: number;
  ownInvestmentAmount: number;
}

type FormData = BaseFormState & EmploymentFormValues & FilmFields;

const ApplicationForm = ({ userName = "", userEmail = "", onSubmit }: ApplicationFormProps) => {
  const { user } = useAuth();
  const { masters, loadCities } = useMasters();
  const [form, setForm] = useState<FormData>(() => ({
    ...initialBaseForm({ name: user?.name, mobile: user?.mobile, email: user?.email }, userName, userEmail),
    ...initialEmploymentFields(),
    filmComesUnder: "",
    filmComesUnderOther: "",
    filmLanguages: [],
    filmLanguagesOther: [],
    starCastNames: [],
    totalProjectCost: 0,
    ownInvestmentAmount: 0,
  }));

  const {
    set, errors, shellProps, mergeForm, setEmploymentType,
    addTransactionBank, removeTransactionBank, transactionBankOptions,
    onPincodeResolved,
  } = useProductFormState<FilmLoanApplication, FormData>({
    form,
    setForm,
    amountRange: LOAN_AMOUNT_RANGES.film,
    maxTenureYears: FILM_LOAN_MAX_TENURE_YEARS,
    sections: ["residence", "business"],
    loadCities,
    banks: masters.banks,
    validateProduct: (draft, errors) => {
      if (!draft.filmComesUnder) errors.filmComesUnder = "Please select what the film comes under";
      else if (draft.filmComesUnder === OTHER_OPTION && !draft.filmComesUnderOther.trim())
        errors.filmComesUnderOther = "Please mention film category";
      if (draft.filmLanguages.length === 0) errors.filmLanguages = "Select at least one language";
      else if (draft.filmLanguages.includes(OTHER_OPTION) && draft.filmLanguagesOther.length === 0)
        errors.filmLanguages = "Please add at least one other language";
      if (draft.starCastNames.length === 0) errors.starCastNames = "Add at least one star cast name";
      if (!draft.totalProjectCost) errors.totalProjectCost = "Total film project cost is required";
      if (!draft.ownInvestmentAmount) errors.ownInvestmentAmount = "Own investment amount is required";
      else if (draft.totalProjectCost && draft.ownInvestmentAmount > draft.totalProjectCost)
        errors.ownInvestmentAmount = "Own investment amount cannot exceed total film project cost";
      else if (draft.totalProjectCost && draft.ownInvestmentAmount < draft.totalProjectCost * 0.2)
        errors.ownInvestmentAmount = "Own investment amount should be min 20% of the total film project cost";
    },
    submit: async () => {
      const app = {
        product: "filmFunding" as const,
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
        ...employmentPayload(form),
        filmComesUnder: form.filmComesUnder === OTHER_OPTION ? OTHER_OPTION : form.filmComesUnder,
        filmComesUnderOther:
          form.filmComesUnder === OTHER_OPTION ? form.filmComesUnderOther.trim() || undefined : undefined,
        filmLanguages: [...form.filmLanguages.filter((language) => language !== OTHER_OPTION), ...form.filmLanguagesOther],
        starCastNames: form.starCastNames,
        totalProjectCost: form.totalProjectCost,
        ownInvestmentAmount: form.ownInvestmentAmount,
        loanAmount: form.loanAmount,
        loanTenure: form.loanTenureYears === MORE_THAN_TENURE_OPTION ? form.loanTenureYearsCustom : form.loanTenureYears,
        existingEMI: parseInt(form.existingEMI) || 0,
        existingLoanAmount: parseInt(form.existingLoanAmount) || 0,
        existingBanks: stripOther(form.existingBanks),
        otherBankList: form.existingBanksOther,
        existingLoanTypes: stripOther(form.existingLoanTypes),
        otherLoanList: form.existingLoanTypesOther,
      };
      const res = await applyFilmLoan(app);
      return res.data;
    },
    onSubmit,
  });

  const addFilmLanguageOther = (value: string) =>
    setForm((previous) => ({ ...previous, filmLanguagesOther: [...previous.filmLanguagesOther, value] }));
  const removeFilmLanguageOther = (index: number) =>
    setForm((previous) => ({
      ...previous,
      filmLanguagesOther: previous.filmLanguagesOther.filter((_, i) => i !== index),
    }));

  const addStarCastName = (value: string) =>
    setForm((previous) => ({ ...previous, starCastNames: [...previous.starCastNames, value] }));
  const removeStarCastName = (index: number) =>
    setForm((previous) => ({ ...previous, starCastNames: previous.starCastNames.filter((_, i) => i !== index) }));

  return (
    <LoanApplicationFormShell
      productName="Film Funding"
      headline="Unlock the best Film Funding offers suitable for your needs from 43+ lenders"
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
        amountLabel="Required Funds/Investment Amount"
        tenure={{
          label: "Required Tenure (in years)",
          options: masters.filmLoanTenureYears,
          maxYears: FILM_LOAN_MAX_TENURE_YEARS,
        }}
        requirements={{
          title: "Funds Requirements",
          before: (
            <>
              <SelectWithOther
                id="filmComesUnder"
                label="Film Comes Under"
                required
                value={form.filmComesUnder}
                onChange={(value) => {
                  set("filmComesUnder", value);
                  if (value !== OTHER_OPTION) set("filmComesUnderOther", "");
                }}
                options={FILM_CATEGORIES}
                err={errors.filmComesUnder}
                otherId="filmComesUnderOther"
                otherLabel="Mention Film Category"
                otherValue={form.filmComesUnderOther}
                onOtherChange={(value) => set("filmComesUnderOther", value)}
                otherPlaceholder="Enter film category"
                otherErr={errors.filmComesUnderOther}
              />

              <div className="md:col-span-2" id="filmLanguages">
                <FieldLabel label="Film Language" required />
                <p className="text-xs mb-2" style={{ color: C.gray }}>
                  In which languages film will be made
                </p>
                <PillMultiSelect
                  options={FILM_LANGUAGES}
                  selected={form.filmLanguages}
                  onChange={(values) =>
                    setForm((previous) => ({
                      ...previous,
                      filmLanguages: values,
                      filmLanguagesOther: values.includes(OTHER_OPTION) ? previous.filmLanguagesOther : [],
                    }))
                  }
                  color={C.teal}
                />
                <FieldError msg={errors.filmLanguages} />
                {form.filmLanguages.includes(OTHER_OPTION) && (
                  <OtherOptionList
                    label="Add Other Language"
                    placeholder="Enter Language Name"
                    items={form.filmLanguagesOther}
                    onAdd={addFilmLanguageOther}
                    onRemove={removeFilmLanguageOther}
                    color={C.teal}
                    existingOptions={FILM_LANGUAGES}
                  />
                )}
              </div>

              <div className="md:col-span-2" id="starCastNames">
                <OtherOptionList
                  label="Main Star Cast Name"
                  required
                  placeholder="Actor / Actress Name"
                  max={MAX_STAR_CAST}
                  items={form.starCastNames}
                  onAdd={addStarCastName}
                  onRemove={removeStarCastName}
                  color={C.teal}
                />
                <FieldError msg={errors.starCastNames} />
              </div>

              <div id="totalProjectCost">
                <FieldLabel label="Total Film Project Cost" required />
                <AmountField
                  value={form.totalProjectCost === 0 ? "" : String(form.totalProjectCost)}
                  onChange={(value) => set("totalProjectCost", parseInt(value) || 0)}
                  placeholder="Enter Amount In INR"
                  err={errors.totalProjectCost}
                />
              </div>
              <div id="ownInvestmentAmount">
                <FieldLabel label="Own Investment Amount" required />
                <AmountField
                  value={form.ownInvestmentAmount === 0 ? "" : String(form.ownInvestmentAmount)}
                  onChange={(value) => set("ownInvestmentAmount", parseInt(value) || 0)}
                  placeholder="Enter Amount In INR"
                  err={errors.ownInvestmentAmount}
                />
              </div>
            </>
          ),
        }}
        income={{
          mode: "custom",
          subtitle: "Tell us about your business and income",
          node: (
            <BusinessIncomeSection
              form={form}
              errors={errors}
              set={set}
              masters={masters}
              loadCities={loadCities}
              onPincodeResolved={onPincodeResolved}
              employmentTypeOptions={masters.businessEmploymentTypes}
              onEmploymentTypeChange={setEmploymentType}
              transactionBankOptions={transactionBankOptions}
              addTransactionBank={addTransactionBank}
              removeTransactionBank={removeTransactionBank}
              businessNameLabel="Film Production Company Name"
              businessNamePlaceholder="Full Name"
              panPlaceholder="ABCDE1234F"
              establishmentLabel="Date Of Company Establishment"
              priorTurnoverLabel="Last (2 Years old) Turnover"
              entityLabel="Company"
            />
          ),
        }}
        exposure={{ emiLabel: "Existing Loan EMI (Total)" }}
      />
    </LoanApplicationFormShell>
  );
};

export default ApplicationForm;
