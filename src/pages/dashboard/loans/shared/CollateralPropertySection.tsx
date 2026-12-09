import { useMemo } from "react";
import { OTHER_OPTION, type Masters } from "../../../../constants/masters";
import type { PincodeSectionName } from "../../../../hooks/usePincodeSections";
import { AmountField, FieldLabel, PincodeInputField, SelectField, SelectWithOther, TextField } from "../../../../components/form/FormControls";
import type { CollateralPropertyFields } from "./collateralProperty";

type FieldValue = string | number | string[];

interface CollateralPropertySectionProps {
  form: CollateralPropertyFields;
  errors: Partial<Record<string, string>>;
  set: (key: string, value: FieldValue) => void;
  masters: Masters;
  loadCities: (state: string) => string[];
  onPincodeResolved: (section: PincodeSectionName, result: { pincode: string; state: string; city: string }) => void;
  label?: string;
}

export const CollateralPropertySection = ({
  form,
  errors,
  set,
  masters,
  loadCities,
  onPincodeResolved,
  label = "Wish To Take Loan Against (Collateral property)",
}: CollateralPropertySectionProps) => {
  const cityOptions = useMemo(
    () => loadCities(form.collateralPropertyState),
    [form.collateralPropertyState, loadCities],
  );

  return (
    <>
      <SelectWithOther
        id="collateralPropertyType"
        label={label}
        required
        value={form.collateralPropertyType}
        onChange={(value) => {
          set("collateralPropertyType", value);
          if (value !== OTHER_OPTION) set("collateralPropertyTypeOther", "");
        }}
        options={masters.collateralPropertyTypes}
        err={errors.collateralPropertyType}
        otherId="collateralPropertyTypeOther"
        otherLabel="Mention Collateral Property Type"
        otherValue={form.collateralPropertyTypeOther}
        onOtherChange={(value) => set("collateralPropertyTypeOther", value)}
        otherPlaceholder="Enter property type"
        otherErr={errors.collateralPropertyTypeOther}
      />
      <div id="collateralPropertyMarketValue">
        <FieldLabel label="Collateral Property Market Value (Approx)" required />
        <AmountField
          value={form.collateralPropertyMarketValue === 0 ? "" : String(form.collateralPropertyMarketValue)}
          onChange={(value) => set("collateralPropertyMarketValue", parseInt(value) || 0)}
          placeholder="Enter Amount In INR"
          err={errors.collateralPropertyMarketValue}
        />
      </div>
      <div id="collateralPropertyAge">
        <FieldLabel label="Collateral Property Age (in years)" required />
        <TextField
          type="number"
          value={form.collateralPropertyAge}
          onChange={(value) => set("collateralPropertyAge", value.replace(/\D/g, ""))}
          placeholder="In Years"
          err={errors.collateralPropertyAge}
        />
      </div>
      <PincodeInputField
        id="collateralPropertyPincode"
        label="Collateral Property Pincode"
        value={form.collateralPropertyPincode}
        onChange={(value) => set("collateralPropertyPincode", value)}
        onResolved={(result) => onPincodeResolved("collateralProperty", result)}
        err={errors.collateralPropertyPincode}
      />
      <div id="collateralPropertyState">
        <FieldLabel label="Collateral Property State" required />
        <SelectField
          value={form.collateralPropertyState}
          onChange={(value) => {
            set("collateralPropertyState", value);
            set("collateralPropertyCity", "");
            loadCities(value);
          }}
          options={masters.states}
          placeholder="Select"
          err={errors.collateralPropertyState}
        />
      </div>
      <div id="collateralPropertyCity">
        <FieldLabel label="Collateral Property City" required />
        <SelectField
          value={form.collateralPropertyCity}
          onChange={(value) => set("collateralPropertyCity", value)}
          options={cityOptions}
          placeholder={form.collateralPropertyState ? "Select city" : "Select state first"}
          disabled={!form.collateralPropertyState}
          err={errors.collateralPropertyCity}
        />
      </div>
    </>
  );
};
