import { OTHER_OPTION } from "../../../../constants/masters";

/** Collateral property block shared by Loan Against Property and Working Capital. */
export interface CollateralPropertyFields {
  collateralPropertyType: string;
  collateralPropertyTypeOther: string;
  collateralPropertyMarketValue: number;
  collateralPropertyAge: string;
  collateralPropertyState: string;
  collateralPropertyCity: string;
  collateralPropertyPincode: string;
}

export const initialCollateralPropertyFields = (): CollateralPropertyFields => ({
  collateralPropertyType: "",
  collateralPropertyTypeOther: "",
  collateralPropertyMarketValue: 0,
  collateralPropertyAge: "",
  collateralPropertyState: "",
  collateralPropertyCity: "",
  collateralPropertyPincode: "",
});

export const validateCollateralProperty = (
  draft: CollateralPropertyFields,
  errors: Partial<Record<string, string>>,
  { typeMessage = "Please select what you wish to take the loan against" }: { typeMessage?: string } = {},
): void => {
  if (!draft.collateralPropertyType) errors.collateralPropertyType = typeMessage;
  else if (draft.collateralPropertyType === OTHER_OPTION && !draft.collateralPropertyTypeOther.trim())
    errors.collateralPropertyTypeOther = "Please mention collateral property type";
  if (!draft.collateralPropertyMarketValue)
    errors.collateralPropertyMarketValue = "Collateral property market value is required";
  else if (draft.collateralPropertyMarketValue > 1000000000)
    errors.collateralPropertyMarketValue = "Market value cannot exceed ₹1,00,00,00,000";
  if (!draft.collateralPropertyAge.trim()) errors.collateralPropertyAge = "Collateral property age is required";
  else if (parseInt(draft.collateralPropertyAge) > 150)
    errors.collateralPropertyAge = "Property age cannot exceed 150 years";
  if (!draft.collateralPropertyState) errors.collateralPropertyState = "Collateral property state is required";
  if (!draft.collateralPropertyCity) errors.collateralPropertyCity = "Collateral property city is required";
  if (!draft.collateralPropertyPincode) errors.collateralPropertyPincode = "Collateral property pincode is required";
  else if (!/^[1-9]\d{5}$/.test(draft.collateralPropertyPincode))
    errors.collateralPropertyPincode = "Enter valid 6-digit pincode";
};

export const collateralPropertyPayload = (form: CollateralPropertyFields) => ({
  collateralPropertyType: form.collateralPropertyType,
  collateralPropertyTypeOther:
    form.collateralPropertyType === OTHER_OPTION ? form.collateralPropertyTypeOther.trim() || undefined : undefined,
  collateralPropertyMarketValue: form.collateralPropertyMarketValue,
  collateralPropertyAge: parseInt(form.collateralPropertyAge) || 0,
  collateralPropertyState: form.collateralPropertyState,
  collateralPropertyCity: form.collateralPropertyCity,
  collateralPropertyPincode: form.collateralPropertyPincode,
});
