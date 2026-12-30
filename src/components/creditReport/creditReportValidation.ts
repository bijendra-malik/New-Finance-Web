import { EMAIL_REGEX, MOBILE_REGEX } from "../../utils/validation";

export type ModalStep = "bureau" | "details";

export interface OrderFormValues {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  consent: boolean;
}

export const EMPTY_FORM: OrderFormValues = {
  firstName: "",
  lastName: "",
  mobile: "",
  email: "",
  consent: false,
};

export const validateForm = (values: OrderFormValues): Record<string, string> => {
  const errors: Record<string, string> = {};
  if (!values.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Enter your last name.";
  if (!MOBILE_REGEX.test(values.mobile.trim())) errors.mobile = "Enter a valid 10-digit mobile number.";
  if (!EMAIL_REGEX.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.consent) errors.consent = "Please accept the consent to proceed.";
  return errors;
};
