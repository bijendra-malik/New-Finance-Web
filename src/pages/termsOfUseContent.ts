import {
  COMPANY_LEGAL_NAME,
  EMAIL_CONTACT,
  EMAIL_LOANS,
  OFFICE_ADDRESS,
  PHONE_LANDLINE,
  PHONE_MOBILE,
} from "../constants/companyContact";

export const LAST_UPDATED = "3 November 2026";

export const CONTACT_INFO: [string, string][] = [
  ["Company", COMPANY_LEGAL_NAME],
  ["Office", OFFICE_ADDRESS],
  ["Phone", `${PHONE_LANDLINE} (landline) · ${PHONE_MOBILE} (mobile)`],
  ["Email", `${EMAIL_CONTACT} · ${EMAIL_LOANS}`],
  [
    "Privacy and grievance requests",
    `${EMAIL_CONTACT} — please put “Privacy request” or “Grievance” in the subject line`,
  ],
];

export interface InfoGroup {
  title: string;
  note?: string;
  items: string[];
}

export const INFO_GROUPS: InfoGroup[] = [
  {
    title: "Identity and contact details",
    items: [
      "Full name and date of birth",
      "Mobile number and email address",
      "PAN (and, for business applications, the company PAN)",
      "Current residential address — state, city and pincode — and the status of your residence",
    ],
  },
  {
    title: "Account and verification",
    items: [
      "The mobile number you register or sign in with, and the one-time passwords (OTPs) sent to verify it",
      "Your customer ID and account status",
      "Your sign-in session and the account details we show you on this device",
    ],
  },
  {
    title: "Employment, business and income",
    items: [
      "Employment type, employer or business name, and company or business type",
      "Monthly net salary and whether it is received in cash or into a bank account, with the bank name",
      "Profession, turnover and net income for the current and previous years, and the date the business was established",
      "GSTIN, nature of business, industry and sub-industry, and the banks you transact with",
      "Business address, business premises status, and the number of years you have been in business",
    ],
  },
  {
    title: "Existing borrowings",
    items: [
      "Total monthly EMI and total outstanding loan amount",
      "Names of your existing lenders and the types of loans you already hold",
    ],
  },
  {
    title: "Loan-specific details",
    note: "Only the fields relevant to the product you choose are requested.",
    items: [
      "Loan amount required and the tenure you want",
      "Property type, age and location — for home, loan against property, commercial purchase, lease rental discounting and OD/CC applications",
      "Vehicle type, transmission, manufacturer, model, fuel type and whether the vehicle is new or used",
      "Course, institution, study country and parent or co-applicant details for education loans",
      "Gold, security, share portfolio and pledge details for gold and loan-against-shares applications",
      "Project, film, FDI, NPA and credit-card information where that product applies",
    ],
  },
  {
    title: "Eligibility and credit information",
    items: [
      "The credit score you enter for your application (it can be entered once and cannot be changed after submission)",
      "The eligibility outcome, the date of your application, and any waiting period before you can apply again",
    ],
  },
  {
    title: "Application and status records",
    items: [
      "Application reference number, product, amount and the details you filed",
      "Current status, stage, timeline, lender decision and any notes we share with you",
    ],
  },
  {
    title: "Franchise and partner applications",
    items: [
      "Name, mobile number, email, date of birth, PAN and GSTIN",
      "Business name and type, years in business, address and location (continent, country, state, city, pincode)",
      "The plan you select, and — if you are onboarded — the agreement, onboarding and payout records you give us",
    ],
  },
  {
    title: "Enquiries and correspondence",
    items: [
      "The name, mobile number, email, topic and message you submit through our enquiry form",
      "Emails, call notes and other correspondence with our support team",
    ],
  },
  {
    title: "Technical and usage information",
    note: "Collected automatically when your browser requests a page.",
    items: [
      "IP address, browser and device type, the pages requested, timestamps and error logs",
      "We use this to keep the site secure, diagnose faults and understand which pages are used. We do not use it to build advertising profiles.",
    ],
  },
];

export const USE_POINTS = [
  "Create and verify your account, send OTPs and keep you signed in securely.",
  "Prepare, save, review and submit your loan application, including prefilling details you have already given us.",
  "Run the initial eligibility assessment and match your application with banks and NBFCs whose product criteria fit your profile.",
  "Share your application with the lender or lenders so they can assess it and contact you about the next steps.",
  "Let you track your application and see its status, stage and timeline.",
  "Process franchise and partner applications, onboard partners, calculate payouts and manage the partner relationship.",
  "Respond to enquiries, provide support and resolve complaints.",
  "Verify identity, prevent fraud and misuse, secure the site and enforce these terms.",
  "Meet legal, regulatory, tax, audit, KYC and anti-money-laundering obligations that apply to us or to the lenders we work with, and establish, exercise or defend legal claims.",
  "Improve our forms, products and website, using aggregated or de-identified information wherever possible.",
  "Send you service messages about your application and, where you have opted in or the law permits, information about products and offers.",
];

export const RIGHTS_POINTS = [
  "Access a summary of the personal data we hold about you and how we process it.",
  "Ask us to correct, complete or update information that is inaccurate or out of date.",
  "Ask us to erase personal data that we no longer need, subject to records we must keep by law.",
  "Withdraw a consent you have given at any time. Withdrawal does not affect processing already carried out, and may mean we can no longer continue an application.",
  "Raise a grievance about how we have handled your data and receive a response.",
  "Nominate another person to exercise your rights in the event of your death or incapacity.",
];
