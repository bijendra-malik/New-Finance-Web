/**
 * Static shape of the franchise application form: the field values it collects,
 * the Franchisee step order, and the API↔form field mapping.
 *
 * Kept out of the component so the form itself reads as behaviour rather than
 * a wall of literal definitions.
 */

export interface FranchiseFormValues {
  continent: string;
  country: string;
  dob: string;
  fullName: string;
  pan: string;
  mobile: string;
  email: string;
  state: string;
  city: string;
  pincode: string;
  businessName: string;
  businessType: string;
  businessTypeOther: string;
  gstNumber: string;
  yearsInBusiness: string;
  address: string;
  packageId: string;
}

export const EMPTY: FranchiseFormValues = {
  fullName: "", pan: "", mobile: "", email: "", state: "", city: "",
  pincode: "", businessName: "", businessType: "", businessTypeOther: "",
  gstNumber: "", yearsInBusiness: "", address: "", packageId: "",
  continent: "",
  country: "",
  dob: ""
};

export type FieldKey = keyof FranchiseFormValues;
type Variant = "franchisee" | "franchisor";

/** Shared styling for a text input, tinted red when the field has an error. */
export const inputClass = (hasError: boolean) =>
  [
    "w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition duration-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500",
    hasError
      ? "border-red-300 bg-red-50/60 focus:border-red-400 focus:ring-red-100"
      : "border-slate-200 hover:border-slate-300 focus:border-(--brand-teal) focus:ring-(--brand-teal-33)",
  ].join(" ");

export type FranchiseFormPresentation = "stacked" | "horizontal" | "stepped";

interface FranchiseeStep {
  id: string;
  label: string;
  hint: string;
  fields: FieldKey[];
}

export const FRANCHISEE_STEPS: FranchiseeStep[] = [
  { id: "personal", label: "Personal", hint: "Name, Contact And PAN", fields: ["fullName", "mobile", "email", "dob", "pan"] },
  {
    id: "business",
    label: "Business",
    hint: "Business And GST Details",
    fields: ["gstNumber", "yearsInBusiness", "businessName", "businessType", "businessTypeOther", "address"],
  },
  { id: "location", label: "Location", hint: "Where You Operate", fields: ["continent", "country", "pincode", "state", "city"] },
  { id: "plan", label: "Plan", hint: "Choose Your Package", fields: ["packageId"] },
];

export const FRANCHISEE_FIELD_ORDER: FieldKey[] = [
  "fullName", "mobile", "email", "dob", "pan", "gstNumber", "yearsInBusiness",
  "businessName", "businessType", "businessTypeOther", "address", "continent", "country",
  "pincode", "state", "city", "packageId",
];

export const API_FIELD_TO_FORM: Readonly<Record<string, FieldKey>> = {
  name: "fullName",
  mobile: "mobile",
  email: "email",
  dob: "dob",
  panNumber: "pan",
  planCode: "packageId",
};

export interface VerifiedLocation {
  pincode: string;
  state: string;
  city: string;
}

export const PINCODE_DEBOUNCE_MS = 500;

export interface FranchiseFormProps {
  variant: Variant;
  packageId?: string;
  onPackageChange?: (planId: string) => void;
  presentation?: FranchiseFormPresentation;
}