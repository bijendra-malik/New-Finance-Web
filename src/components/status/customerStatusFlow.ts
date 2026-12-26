import { MOBILE_REGEX, PAN_REGEX } from "../../utils/validation";
import type { StatusOtpErrors } from "./useStatusOtpFlow";

export const CUSTOMER_STATUS_SEND_ERROR =
  "We could not send the OTP. Check the customer ID, PAN and mobile number, then try again.";
export const CUSTOMER_STATUS_VERIFY_ERROR = "We could not verify that OTP. Request a new one and try again.";

interface CustomerStatusDetails {
  customerId: string;
  panNumber: string;
  mobile: string;
}

/** Validation shared by the public status lookup and the signed-in status check. */
export const validateCustomerStatusDetails = ({
  customerId,
  panNumber,
  mobile,
}: CustomerStatusDetails): StatusOtpErrors => {
  const next: StatusOtpErrors = {};
  // No format check on the customer ID: the ID scheme is not final yet.
  if (!customerId.trim().toUpperCase()) next.customerId = "Enter your customer ID";
  if (!PAN_REGEX.test(panNumber.trim().toUpperCase())) next.panNumber = "Enter a valid PAN number";
  if (!MOBILE_REGEX.test(mobile)) next.mobile = "Enter your registered 10-digit mobile number";
  return next;
};
