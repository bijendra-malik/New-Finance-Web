import { useMemo } from "react";
import { THEME as C } from "../../../../../constants/theme";
import { FORM } from "../../../../../constants/formStyles";
import { OTHER_OPTION, type Masters } from "../../../../../constants/masters";
import {
  DateOfBirthPicker,
  FieldError,
  FieldLabel,
  FormCard,
  PincodeInputField,
  SelectField,
  SelectWithOther,
  TextField,
} from "../../../../../components/form/FormControls";
import { formatPAN } from "../../../../../utils/formatters";
import type { EducationLoanFormData, EducationLoanFormErrors } from "./educationLoanFields";

interface ParentDetailsSectionProps {
  form: EducationLoanFormData;
  errors: EducationLoanFormErrors;
  set: (key: string, value: string | number | string[]) => void;
  masters: Masters;
  loadCities: (state: string) => string[];
  onPincodeResolved: (result: { pincode: string; state: string; city: string }) => void;
}

/** Co-applicant (parent) details card shared by the Education Loan form. */
const ParentDetailsSection = ({
  form,
  errors,
  set,
  masters,
  loadCities,
  onPincodeResolved,
}: ParentDetailsSectionProps) => {
  const parentCityOptions = useMemo(() => loadCities(form.parentState), [form.parentState, loadCities]);

  return (
    <FormCard title="Personal Details (Parent)" subtitle="Co-Applicant Details as per Official Documents">
      <div className={FORM.grid}>
        <SelectWithOther
          id="parentRelationship"
          label="Relationship with the Applicant"
          required
          value={form.parentRelationship}
          onChange={(value) => {
            set("parentRelationship", value);
            if (value !== OTHER_OPTION) set("parentRelationshipOther", "");
          }}
          options={masters.parentRelationships}
          err={errors.parentRelationship}
          otherId="parentRelationshipOther"
          otherLabel="Mention Relationship"
          otherValue={form.parentRelationshipOther}
          onOtherChange={(value) => set("parentRelationshipOther", value)}
          otherPlaceholder="Enter relationship"
          otherErr={errors.parentRelationshipOther}
        />
        <div id="parentFullName">
          <FieldLabel label="Full Name" required />
          <TextField
            value={form.parentFullName}
            onChange={(value) => set("parentFullName", value)}
            placeholder="As Per PAN Card"
            err={errors.parentFullName}
          />
        </div>
        <div id="parentMobile">
          <FieldLabel label="Mobile Number" required />
          <div
            className="flex items-center rounded-xl overflow-hidden"
            style={{
              border: `1.5px solid ${errors.parentMobile ? FORM.error : FORM.fieldBorder}`,
              background: FORM.fieldBg,
            }}
          >
            <span
              className="px-3 py-2.5 text-sm font-semibold shrink-0 border-r"
              style={{ color: C.dark, borderColor: FORM.fieldBorder }}
            >
              🇮🇳 +91
            </span>
            <input
              type="tel"
              value={form.parentMobile}
              maxLength={10}
              placeholder="10-Digit Number"
              onChange={(event) => set("parentMobile", event.target.value.replace(/\D/g, ""))}
              className="w-full px-3 py-2.5 text-sm bg-transparent focus:outline-none"
            />
          </div>
          <FieldError msg={errors.parentMobile} />
        </div>
        <div id="parentEmail">
          <FieldLabel label="Email Address" required />
          <TextField
            type="email"
            value={form.parentEmail}
            onChange={(value) => set("parentEmail", value)}
            placeholder="your@email.com"
            err={errors.parentEmail}
          />
        </div>
        <div id="parentDob">
          <FieldLabel label="Date of Birth (as per PAN card)" required />
          <DateOfBirthPicker
            value={form.parentDob}
            onChange={(value) => set("parentDob", value)}
            err={errors.parentDob}
          />
        </div>
        <div id="parentPanNumber">
          <FieldLabel label="PAN Card Number" required />
          <TextField
            value={form.parentPanNumber}
            onChange={(value) => set("parentPanNumber", formatPAN(value))}
            placeholder="ABCDE1234F"
            maxLength={10}
            err={errors.parentPanNumber}
            extraCls="uppercase tracking-widest"
          />
        </div>
        <PincodeInputField
          id="parentPincode"
          label="Current Residence Pincode"
          value={form.parentPincode}
          onChange={(value) => set("parentPincode", value)}
          onResolved={onPincodeResolved}
          err={errors.parentPincode}
        />
        <div id="parentState">
          <FieldLabel label="Current Residence State" required />
          <SelectField
            value={form.parentState}
            onChange={(value) => {
              set("parentState", value);
              set("parentCity", "");
              loadCities(value);
            }}
            options={masters.states}
            placeholder="Select"
            err={errors.parentState}
          />
        </div>
        <div id="parentCity">
          <FieldLabel label="Current Residence City" required />
          <SelectField
            value={form.parentCity}
            onChange={(value) => set("parentCity", value)}
            options={parentCityOptions}
            placeholder={form.parentState ? "Select city" : "Select state first"}
            disabled={!form.parentState}
            err={errors.parentCity}
          />
        </div>
        <SelectWithOther
          id="parentResidenceStatus"
          label="Status of Current Residence"
          required
          value={form.parentResidenceStatus}
          onChange={(value) => {
            set("parentResidenceStatus", value);
            if (value !== OTHER_OPTION) set("parentResidenceStatusOther", "");
          }}
          options={masters.residenceStatuses}
          err={errors.parentResidenceStatus}
          otherId="parentResidenceStatusOther"
          otherLabel="Mention Status of Residence"
          otherValue={form.parentResidenceStatusOther}
          onOtherChange={(value) => set("parentResidenceStatusOther", value)}
          otherPlaceholder="Enter residence status type"
          otherErr={errors.parentResidenceStatusOther}
        />
      </div>
    </FormCard>
  );
};

export default ParentDetailsSection;
