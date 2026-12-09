import {
  FieldLabel,
  PincodeInputField,
  SelectField,
  TextField,
} from "../../../../components/form/FormControls";

export interface BuyingPropertyLocationFieldsProps {
  age: string;
  onAgeChange: (value: string) => void;
  ageError?: string;
  agePlaceholder: string;
  pincode: string;
  onPincodeChange: (value: string) => void;
  onPincodeResolved: (result: { pincode: string; state: string; city: string }) => void;
  pincodeError?: string;
  state: string;
  onStateChange: (value: string) => void;
  stateError?: string;
  stateOptions: readonly string[];
  city: string;
  onCityChange: (value: string) => void;
  cityOptions: readonly string[];
  cityError?: string;
}

/**
 * The age, pincode, state and city fields of the property being bought.
 * Shared by the Home Loan and Commercial Purchase forms; the surrounding
 * property-type and value fields stay in each form.
 */
const BuyingPropertyLocationFields = ({
  age,
  onAgeChange,
  ageError,
  agePlaceholder,
  pincode,
  onPincodeChange,
  onPincodeResolved,
  pincodeError,
  state,
  onStateChange,
  stateError,
  stateOptions,
  city,
  onCityChange,
  cityOptions,
  cityError,
}: BuyingPropertyLocationFieldsProps) => (
  <>
    <div id="buyingPropertyAge">
      <FieldLabel label="Buying Property Age" required />
      <TextField
        type="number"
        value={age}
        onChange={(value) => onAgeChange(value.replace(/\D/g, ""))}
        placeholder={agePlaceholder}
        err={ageError}
      />
    </div>
    <PincodeInputField
      id="buyingPropertyPincode"
      label="Buying Property Pincode"
      value={pincode}
      onChange={onPincodeChange}
      onResolved={onPincodeResolved}
      err={pincodeError}
    />
    <div id="buyingPropertyState">
      <FieldLabel label="Buying Property State" required />
      <SelectField
        value={state}
        onChange={onStateChange}
        options={stateOptions}
        placeholder="Select"
        err={stateError}
      />
    </div>
    <div id="buyingPropertyCity">
      <FieldLabel label="Buying Property City" required />
      <SelectField
        value={city}
        onChange={onCityChange}
        options={cityOptions}
        placeholder={state ? "Select city" : "Select state first"}
        disabled={!state}
        err={cityError}
      />
    </div>
  </>
);

export default BuyingPropertyLocationFields;
