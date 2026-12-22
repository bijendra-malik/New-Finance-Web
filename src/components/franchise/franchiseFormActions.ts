import type { FranchiseEntryPayload } from "../../api/franchise";
import { OTHER_OPTION } from "../../constants/masters";
import { buildMailtoUrl } from "../../utils/mailto";
import {
  COMPANY_NAME_REGEX,
  EMAIL_REGEX,
  GSTIN_REGEX,
  MOBILE_REGEX,
  PAN_REGEX,
  isAtLeastAge,
} from "../../utils/validation";
import { FRANCHISE_EMAIL } from "./franchiseData";
import type { FieldKey, FranchiseFormValues } from "./franchiseFormConfig";

/** Field errors for the franchise enquiry and franchisee application forms. */
export const buildFranchiseErrors = (
  vals: FranchiseFormValues,
  { isFranchisee, packageId }: { isFranchisee: boolean; packageId: string },
): Partial<Record<FieldKey, string>> => {
  const e: Partial<Record<FieldKey, string>> = {};

  if (!vals.fullName.trim()) e.fullName = "Name is required";

  if (!vals.mobile.trim()) e.mobile = "Mobile number is required";
  else if (!MOBILE_REGEX.test(vals.mobile)) e.mobile = "Enter a valid 10-digit mobile number";

  if (!vals.email.trim()) e.email = "Email address is required";
  else if (!EMAIL_REGEX.test(vals.email.trim())) e.email = "Enter a valid email address";

  if (!vals.dob) e.dob = "Date of birth is required";
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(vals.dob))
    e.dob = "Enter a valid date of birth (YYYY-MM-DD)";
  else if (!isAtLeastAge(vals.dob, 21))
    e.dob = "Applicant must be at least 21 years old to apply";

  if (!vals.pan.trim()) e.pan = "PAN number is required";
  else if (!PAN_REGEX.test(vals.pan.trim().toUpperCase()))
    e.pan = "Enter a valid PAN number (e.g. ABCDE1234F)";

  if (!vals.yearsInBusiness.trim()) e.yearsInBusiness = "Enter the years you have been in business";

  if (!vals.businessName.trim()) e.businessName = "Business name is required";
  else if (!COMPANY_NAME_REGEX.test(vals.businessName.trim()))
    e.businessName = "Enter a valid business name";

  if (!vals.businessType) e.businessType = "Select your business type";
  else if (vals.businessType === OTHER_OPTION && !vals.businessTypeOther.trim())
    e.businessTypeOther = "Mention your business type";

  if (!vals.address.trim()) e.address = "Enter the business office address";
  else if (vals.address.trim().length < 10)
    e.address = "Enter the full business office address";

  if (vals.gstNumber.trim() && !GSTIN_REGEX.test(vals.gstNumber.trim().toUpperCase()))
    e.gstNumber = "Enter a valid GST number (15-character GSTIN)";

  if (isFranchisee) {
    if (!vals.continent) e.continent = "Continent is required";
    if (!vals.country) e.country = "Country is required";
    if (!packageId) e.packageId = "Select the plan you are interested in";
  } else {
    if (!vals.state.trim()) e.state = "State is required";
    if (!vals.city.trim()) e.city = "City is required";
  }

  return e;
};

/** Mailto link used by the franchisor enquiry path. */
export const buildFranchiseEnquiryLink = (vals: FranchiseFormValues): string => {
  const rows = [
    { label: "Full Name", value: vals.fullName },
    { label: "Mobile Number", value: vals.mobile },
    { label: "Email Address", value: vals.email },
    { label: "Date of Birth", value: vals.dob },
    { label: "PAN Number", value: vals.pan },
    { label: "GST Number", value: vals.gstNumber },
    { label: "Years in Business", value: vals.yearsInBusiness },
    { label: "Business Name", value: vals.businessName },
    { label: "Business Type", value: vals.businessType === OTHER_OPTION ? vals.businessTypeOther : vals.businessType },
    { label: "Business Office Address", value: vals.address },
    { label: "Continent", value: vals.continent },
    { label: "Country", value: vals.country },
  ];
  return buildMailtoUrl(FRANCHISE_EMAIL, `Franchise Enquiry — ${vals.fullName}`, rows);
};

/** Request payload for the franchisee application endpoint. */
export const buildFranchisePayload = (
  vals: FranchiseFormValues,
  packageId: string,
): FranchiseEntryPayload => ({
  name: vals.fullName.trim(),
  email: vals.email.trim(),
  mobile: vals.mobile.replace(/\D/g, "").slice(-10),
  panNumber: vals.pan.trim().toUpperCase(),
  dob: vals.dob,
  continent: vals.continent,
  country: vals.country,
  state: vals.state.trim(),
  city: vals.city.trim(),
  pincode: vals.pincode.trim(),
  planCode: packageId,
  businessName: vals.businessName.trim(),
  businessType:
    vals.businessType === OTHER_OPTION ? vals.businessTypeOther.trim() : vals.businessType,
  gstNumber: vals.gstNumber.trim().toUpperCase(),
  address: vals.address.trim(),
  yearsInBusiness: vals.yearsInBusiness.trim(),
});
