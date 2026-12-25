// Shared field-configuration shape, field presets and validators for LeadForm.
import { EMAIL_REGEX, MOBILE_REGEX } from "../../utils/validation";

export interface LeadFieldConfig {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "select" | "textarea";
  placeholder?: string;
  options?: readonly string[];
  required?: boolean;
  minLength?: number;
  half?: boolean;
}

export const LEAD_IDENTITY_FIELDS: readonly LeadFieldConfig[] = [
  { name: "name", label: "Full Name", required: true, placeholder: "Your Full Name" },
  { name: "phone", label: "Mobile Number", type: "tel", required: true, placeholder: "10-Digit Mobile Number" },
  { name: "email", label: "Email Address", type: "email", required: true, placeholder: "your@email.com" },
];

export const validateTel = (v: string): string | undefined =>
  v && !MOBILE_REGEX.test(v) ? "Enter a valid 10-digit number" : undefined;

export const validateEmail = (v: string): string | undefined =>
  v && !EMAIL_REGEX.test(v) ? "Enter a valid email" : undefined;

export const validateLeadValues = (
  fields: readonly LeadFieldConfig[],
  values: Record<string, string>,
): Record<string, string> => {
  const errors: Record<string, string> = {};

  for (const f of fields) {
    const value = values[f.name];

    if (f.required && !value?.trim()) {
      errors[f.name] = `${f.label} is required`;
      continue;
    }
    if (f.type === "tel" && value) {
      const tel = validateTel(value);
      if (tel) errors[f.name] = tel;
      continue;
    }
    if (f.type === "email" && value) {
      const email = validateEmail(value);
      if (email) errors[f.name] = email;
      continue;
    }

    const length = value?.trim().length ?? 0;
    if (f.minLength && length > 0 && length < f.minLength) {
      errors[f.name] = `${f.label} must be at least ${f.minLength} characters`;
    }
  }

  return errors;
};
