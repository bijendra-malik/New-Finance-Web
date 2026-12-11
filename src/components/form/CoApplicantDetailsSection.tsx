import {
  AmountField,
  DateOfBirthPicker,
  FieldError,
  FieldLabel,
  FormCard,
  TextField,
} from "./FormControls";
import { FORM } from "../../constants/formStyles";
import { THEME as C } from "../../constants/theme";
import { formatPAN } from "../../utils/formatters";

export interface CoApplicantFormValues {
  coApplicantFullName: string;
  coApplicantMobile: string;
  coApplicantEmail: string;
  coApplicantDob: string;
  coApplicantPan: string;
  coApplicantIncome: string;
  coApplicantEmi: string;
}

type CoApplicantKey = keyof CoApplicantFormValues;

interface CoApplicantDetailsSectionProps {
  form: CoApplicantFormValues;
  set: (key: CoApplicantKey, value: string) => void;
  errors: Partial<Record<CoApplicantKey, string>>;
}

/** The co-applicant's own identity details. All fields are required. */
export const CoApplicantDetailsSection = ({ form, set, errors }: CoApplicantDetailsSectionProps) => (
  <FormCard
    title="Co-Applicant Details"
    subtitle="Required — enter the person who applies with you"
  >
    <div className={FORM.grid}>
      <div id="coApplicantFullName">
        <FieldLabel label="Co-Applicant Full Name" required />
        <TextField
          value={form.coApplicantFullName}
          onChange={(value) => set("coApplicantFullName", value.slice(0, 100))}
          maxLength={100}
          placeholder="As per Aadhaar / PAN"
          err={errors.coApplicantFullName}
        />
      </div>
      <div id="coApplicantMobile">
        <FieldLabel label="Co-Applicant Mobile Number" required />
        <div
          className="flex items-center overflow-hidden rounded-(--form-field-radius)"
          style={{
            border: `1.5px solid ${errors.coApplicantMobile ? FORM.error : FORM.fieldBorder}`,
            background: FORM.fieldBg,
          }}
        >
          <span
            className="shrink-0 border-r px-3 py-2.5 text-sm font-semibold"
            style={{ color: C.dark, borderColor: FORM.fieldBorder }}
          >
            🇮🇳 +91
          </span>
          <input
            type="tel"
            value={form.coApplicantMobile}
            maxLength={10}
            placeholder="10-Digit Number"
            onChange={(event) => set("coApplicantMobile", event.target.value.replace(/\D/g, ""))}
            className="w-full bg-transparent px-3 py-2.5 text-sm focus:outline-none"
          />
        </div>
        <FieldError msg={errors.coApplicantMobile} />
      </div>
      <div id="coApplicantEmail">
        <FieldLabel label="Co-Applicant Email Address" required />
        <TextField
          type="email"
          value={form.coApplicantEmail}
          onChange={(value) => set("coApplicantEmail", value)}
          placeholder="their@email.com"
          err={errors.coApplicantEmail}
        />
      </div>
      <div id="coApplicantDob">
        <FieldLabel label="Co-Applicant Date of Birth (as per PAN card)" required />
        <DateOfBirthPicker
          value={form.coApplicantDob}
          onChange={(value) => set("coApplicantDob", value)}
          err={errors.coApplicantDob}
        />
      </div>
      <div id="coApplicantPan">
        <FieldLabel label="Co-Applicant PAN Number" required />
        <TextField
          value={form.coApplicantPan}
          onChange={(value) => set("coApplicantPan", formatPAN(value))}
          placeholder="Individual PAN Card No. - ABCDE1234F"
          maxLength={10}
          err={errors.coApplicantPan}
          extraCls="uppercase tracking-widest placeholder:normal-case placeholder:tracking-normal"
        />
      </div>
      <div id="coApplicantIncome">
        <FieldLabel label="Co-Applicant Monthly Net Income" required />
        <AmountField
          value={form.coApplicantIncome}
          onChange={(value) => set("coApplicantIncome", value)}
          placeholder="Enter Amount In INR"
          err={errors.coApplicantIncome}
        />
      </div>
      <div id="coApplicantEmi">
        <FieldLabel label="Co-Applicant Total Existing Monthly EMI" required />
        <AmountField
          value={form.coApplicantEmi}
          onChange={(value) => set("coApplicantEmi", value)}
          placeholder="Enter 0 If No EMI"
          err={errors.coApplicantEmi}
        />
      </div>
    </div>
  </FormCard>
);

export default CoApplicantDetailsSection;
