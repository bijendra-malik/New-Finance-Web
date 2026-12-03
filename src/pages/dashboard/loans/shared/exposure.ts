export interface ExistingExposureValues {
  existingEMI: string;
  existingLoanAmount: string;
}

export interface ExposurePills {
  pillBanksSelected: boolean;
  pillLoanTypesSelected: boolean;
  hasExposure: boolean;
}

export const validateExistingExposure = (
  draft: ExistingExposureValues,
  e: Partial<Record<string, string>>,
  pills?: ExposurePills,
): void => {
  if (!draft.existingEMI.trim()) e.existingEMI = "Existing Total EMI is required (enter 0 if none)";
  if (!draft.existingLoanAmount.trim()) e.existingLoanAmount = "Existing Loan Amount is required (enter 0 if none)";
  else if (parseInt(draft.existingEMI) > parseInt(draft.existingLoanAmount)) e.existingEMI = "Existing Total EMI cannot be greater than Existing Loan Amount (Total)";
  if (pills && (pills.pillBanksSelected || pills.pillLoanTypesSelected) && !pills.hasExposure) e.existingEMI = "Since existing loan banks/types are selected, existing EMI or existing loan amount must be greater than 0 (unselect both if you have no existing loans)";
};

export const exposureState = (
  existingEMI: string | number,
  existingLoanAmount: string | number,
  bankSelections: (readonly string[] | undefined)[],
  loanTypeSelections: (readonly string[] | undefined)[],
) => ({
  hasExposure: parseInt(String(existingEMI)) > 0 || parseInt(String(existingLoanAmount)) > 0,
  pillBanksSelected: bankSelections.some((selected) => (selected?.length ?? 0) > 0),
  pillLoanTypesSelected: loanTypeSelections.some((selected) => (selected?.length ?? 0) > 0),
});
