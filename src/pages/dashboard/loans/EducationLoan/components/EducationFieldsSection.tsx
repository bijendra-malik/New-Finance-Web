import { OTHER_OPTION, type Masters } from "../../../../../constants/masters";
import {
  FieldLabel,
  SelectField,
  SelectWithOther,
  TextField,
} from "../../../../../components/form/FormControls";
import { amountInWords } from "../../../../../utils/formatters";
import type { EducationLoanFormData, EducationLoanFormErrors } from "./educationLoanFields";

interface EducationFieldsSectionProps {
  form: EducationLoanFormData;
  errors: EducationLoanFormErrors;
  set: (key: string, value: string | number | string[]) => void;
  masters: Masters;
}

/** Course and study details shown after the loan amount and tenure fields. */
const EducationFieldsSection = ({ form, errors, set, masters }: EducationFieldsSectionProps) => (
  <>
    <SelectWithOther
      id="educationCountry"
      label="Country for Education"
      required
      value={form.educationCountry}
      onChange={(value) => {
        set("educationCountry", value);
        if (value !== OTHER_OPTION) set("educationCountryOther", "");
      }}
      options={masters.educationCountries}
      err={errors.educationCountry}
      otherId="educationCountryOther"
      otherLabel="Mention Country"
      otherValue={form.educationCountryOther}
      onOtherChange={(value) => set("educationCountryOther", value)}
      otherPlaceholder="Enter country"
      otherErr={errors.educationCountryOther}
    />
    <SelectWithOther
      id="fieldOfStudy"
      label="Field of Study"
      required
      value={form.fieldOfStudy}
      onChange={(value) => {
        set("fieldOfStudy", value);
        if (value !== OTHER_OPTION) set("fieldOfStudyOther", "");
      }}
      options={masters.fieldOfStudy}
      err={errors.fieldOfStudy}
      otherId="fieldOfStudyOther"
      otherLabel="Mention Field of Study"
      otherValue={form.fieldOfStudyOther}
      onOtherChange={(value) => set("fieldOfStudyOther", value)}
      otherPlaceholder="Enter field of study"
      otherErr={errors.fieldOfStudyOther}
    />
    <div id="courseName">
      <FieldLabel label="Course Name" required />
      <TextField
        value={form.courseName}
        onChange={(value) => set("courseName", value)}
        placeholder="e.g. B.Tech Computer Science"
        err={errors.courseName}
      />
    </div>
    <div id="university">
      <FieldLabel label="University" required />
      <TextField
        value={form.university}
        onChange={(value) => set("university", value)}
        placeholder="Enter University Name"
        err={errors.university}
      />
    </div>
    <div id="instituteName">
      <FieldLabel label="Institute Name" required />
      <TextField
        value={form.instituteName}
        onChange={(value) => set("instituteName", value)}
        placeholder="Enter Institute Name"
        err={errors.instituteName}
      />
    </div>
    <div id="enrollmentStatus">
      <FieldLabel label="Enrollment Status" required />
      <SelectField
        value={form.enrollmentStatus}
        onChange={(value) => {
          set("enrollmentStatus", value);
          if (value !== OTHER_OPTION) set("enrollmentStatusOther", "");
        }}
        options={masters.enrollmentStatuses}
        placeholder="Select"
        err={errors.enrollmentStatus}
      />
      {form.enrollmentStatus === OTHER_OPTION && (
        <div className="mt-3" id="enrollmentStatusOther">
          <FieldLabel label="Mention Enrollment Status" required />
          <TextField
            value={form.enrollmentStatusOther}
            onChange={(value) => set("enrollmentStatusOther", value)}
            placeholder="Enter Enrollment Status"
            err={errors.enrollmentStatusOther}
          />
        </div>
      )}
    </div>
    <div id="courseDuration">
      <FieldLabel label="Course Duration" required />
      <TextField
        type="number"
        value={form.courseDuration}
        onChange={(value) => set("courseDuration", value.replace(/\D/g, ""))}
        placeholder="In Years"
        err={errors.courseDuration}
      />
    </div>
    <div id="educationCost">
      <FieldLabel label="Education Cost" required />
      <TextField
        type="number"
        value={form.educationCost}
        onChange={(value) => set("educationCost", value.replace(/[^0-9.]/g, ""))}
        placeholder="Fees/Cost Of Entire Course In Lakhs"
        err={errors.educationCost}
      />
      {!errors.educationCost && Number(form.educationCost) > 0 && (
        <p className="mt-1 text-[11px] leading-4 text-slate-400">
          {amountInWords(Number(form.educationCost) * 100000)}
        </p>
      )}
    </div>
  </>
);

export default EducationFieldsSection;
