import { useMemo } from "react";
import type { Dispatch, SetStateAction } from "react";
import { useLoanApplicationForm } from "../../../../components/form/useLoanApplicationForm";
import {
  resetEmploymentFields,
  validateEmployment,
  validateSalariedEmployment,
  type EmploymentFormValues,
} from "../../../../components/form/employmentForm";
import type { SubmittedApplication } from "../../../../components/form/LoanApplicationFormShell";
import { usePincodeSections, type PincodeSectionName } from "../../../../hooks/usePincodeSections";
import { validateLoanAmount, validatePersonalDetails, validateTenure } from "../../../../utils/validation";
import {
  MULTIPLE_TRANSACTION_BANKS,
  OTHER_OPTION,
  type LoanAmountRange,
} from "../../../../constants/masters";
import { exposureState, validateExistingExposure } from "./exposure";
import {
  EMPLOYMENT_BRANCH_FIELDS,
  EMPLOYMENT_BRANCH_FIELDS_WITH_PLACE,
  type BaseFormState,
} from "./baseFormState";

interface UseProductFormStateArgs<TApplication extends SubmittedApplication, TForm extends BaseFormState & EmploymentFormValues> {
  form: TForm;
  setForm: Dispatch<SetStateAction<TForm>>;
  /** Omit for products without a loan amount (for example a credit card). */
  amountRange?: LoanAmountRange;
  /** Omit for products without a tenure field. */
  maxTenureYears?: number;
  minTenureYears?: number;
  sections: readonly PincodeSectionName[];
  loadCities: (state: string) => string[];
  banks: readonly string[];
  submit: () => Promise<TApplication>;
  onSubmit?: (id: string, app: TApplication) => void;
  /** "full" also validates the self-employed branches; "salaried" only the salaried ones; "none" skips. */
  employmentValidation?: "full" | "salaried" | "none";
  /** Clear the business-place fields too when the employment type changes. */
  includeBusinessLocation?: boolean;
  /** Clear hidden branch-field errors when the employment type changes (default true). */
  untouchEmploymentFields?: boolean;
  /** Passed through to the shared personal-details validation, or false to skip it. */
  personalValidation?: { minAge?: number; maxAge?: number; panExample?: boolean } | false;
  /** Skip the 70% FOIR rule in the salaried validation (default true). */
  foirCheck?: boolean;
  /** Exposure pill state comes from these lists instead of the standard ones. */
  exposureSelection?: {
    banks: (readonly string[] | undefined)[];
    loanTypes: (readonly string[] | undefined)[];
  };
  /** Product-specific rules, merged after the shared ones. */
  validateProduct?: (draft: TForm, errors: Partial<Record<keyof TForm, string>>) => void;
}

export const useProductFormState = <
  TApplication extends SubmittedApplication,
  TForm extends BaseFormState & EmploymentFormValues,
>({
  form,
  setForm,
  amountRange,
  maxTenureYears,
  minTenureYears = 1,
  sections,
  loadCities,
  banks,
  submit,
  onSubmit,
  employmentValidation = "full",
  includeBusinessLocation = false,
  untouchEmploymentFields = true,
  personalValidation,
  foirCheck = true,
  exposureSelection,
  validateProduct,
}: UseProductFormStateArgs<TApplication, TForm>) => {
  const { hasExposure, pillBanksSelected, pillLoanTypesSelected } = exposureState(
    form.existingEMI,
    form.existingLoanAmount,
    exposureSelection?.banks ?? [form.existingBanks],
    exposureSelection?.loanTypes ?? [form.existingLoanTypes],
  );

  const { onPincodeResolved, mismatchErrors } = usePincodeSections({
    set: (key, value) => setForm((previous) => ({ ...previous, [key]: value }) as TForm),
    loadCities,
    sections,
  });

  const computeErrors = (draft: TForm = form) => {
    const errors: Partial<Record<keyof TForm, string>> = {};

    if (amountRange) validateLoanAmount(draft, errors, amountRange);
    if (maxTenureYears) validateTenure(draft, errors, maxTenureYears, minTenureYears);
    validateExistingExposure(draft, errors, { pillBanksSelected, pillLoanTypesSelected, hasExposure });

    if (employmentValidation !== "none") {
      if (!draft.employmentType) errors.employmentType = "Employment type is required";
      if (employmentValidation === "full") validateEmployment(draft, errors, { foir: foirCheck });
      else validateSalariedEmployment(draft, errors);
    }

    if (personalValidation !== false) validatePersonalDetails(draft, errors, personalValidation);
    Object.assign(errors, mismatchErrors(draft));
    validateProduct?.(draft, errors);
    return errors;
  };

  const { errors, shellProps, touch, untouch } = useLoanApplicationForm<TApplication, TForm>({
    form,
    setForm,
    computeErrors,
    submit,
    onSubmit,
  });

  const clearFields = includeBusinessLocation ? EMPLOYMENT_BRANCH_FIELDS_WITH_PLACE : EMPLOYMENT_BRANCH_FIELDS;

  // Loose setter for shared sections, which address fields by string key.
  const setField = (key: string, value: string | number | string[]) => {
    setForm((previous) => ({ ...previous, [key]: value }) as TForm);
    touch(key as Extract<keyof TForm, string>);
  };

  const setEmploymentType = (value: string) => {
    setForm((previous) => ({
      ...previous,
      employmentType: value,
      ...resetEmploymentFields(includeBusinessLocation),
    }));
    touch("employmentType" as Extract<keyof TForm, string>);
    if (untouchEmploymentFields) untouch(clearFields as unknown as (keyof TForm & string)[]);
  };

  const addTransactionBank = (value: string) =>
    setForm((previous) => ({ ...previous, transactionBanks: [...previous.transactionBanks, value] }));

  const removeTransactionBank = (index: number) =>
    setForm((previous) => ({
      ...previous,
      transactionBanks: previous.transactionBanks.filter((_, i) => i !== index),
    }));

  const transactionBankOptions = useMemo(
    () => [...banks.filter((bank) => bank !== OTHER_OPTION), MULTIPLE_TRANSACTION_BANKS, OTHER_OPTION],
    [banks],
  );

  const mergeForm = (patch: Partial<TForm>) => setForm((previous) => ({ ...previous, ...patch }));

  return {
    set: setField,
    errors,
    shellProps,
    touch,
    untouch,
    mergeForm,
    setEmploymentType,
    addTransactionBank,
    removeTransactionBank,
    transactionBankOptions,
    onPincodeResolved,
    hasExposure,
    pillBanksSelected,
    pillLoanTypesSelected,
  };
};
