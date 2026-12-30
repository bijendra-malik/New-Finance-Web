import {
  EMAIL_CONTACT,
  EMAIL_LOANS,
  OFFICE_ADDRESS_LINES,
  OFFICE_DISPLAY_NAME,
  OFFICE_MAP_DIRECTIONS_URL,
  OFFICE_MAP_EMBED_URL,
  PHONE_LANDLINE,
  PHONE_LANDLINE_HREF,
  PHONE_MOBILE,
  PHONE_MOBILE_HREF,
} from "../../constants/companyContact";
import { LOAN_MENU } from "../../constants/routes";
import {
  LEAD_IDENTITY_FIELDS,
  type LeadFieldConfig,
} from "../../components/form/leadFormConfig";

export const PHONE_LINES = [
  { label: "Landline", number: PHONE_LANDLINE, href: PHONE_LANDLINE_HREF },
  { label: "Mobile", number: PHONE_MOBILE, href: PHONE_MOBILE_HREF },
];

export const EMAIL_LINES = [
  { label: "Loan queries", email: EMAIL_LOANS },
  { label: "General queries", email: EMAIL_CONTACT },
];

const CONTACT_TOPIC_OPTIONS = [...LOAN_MENU.map((item) => item.label), "Franchisee", "Advertising", "Other"];

export const CONTACT_FORM_FIELDS: LeadFieldConfig[] = [
  ...LEAD_IDENTITY_FIELDS,
  {
    name: "topic",
    label: "I'm Interested In",
    type: "select",
    required: true,
    placeholder: "Select A Topic",
    options: CONTACT_TOPIC_OPTIONS,
  },
  {
    name: "message",
    label: "Your Message",
    type: "textarea",
    required: true,
    half: false,
    minLength: 50,
    placeholder: "Briefly Describe Your Requirement (Minimum 50 Characters)",
  },
];

export const OFFICE = {
  name: OFFICE_DISPLAY_NAME,
  addressLines: [...OFFICE_ADDRESS_LINES],
  phone: { label: PHONE_LANDLINE, href: PHONE_LANDLINE_HREF },
  mapEmbedUrl: OFFICE_MAP_EMBED_URL,
  directionsUrl: OFFICE_MAP_DIRECTIONS_URL,
};
