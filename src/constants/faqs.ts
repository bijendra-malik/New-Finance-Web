import { EMAIL_SUPPORT, PHONE_LANDLINE } from "./companyContact";

export interface Faq {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  blurb: string;
  items: Faq[];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "applying",
    title: "Applying for a loan",
    blurb: "From the first form to money in your account.",
    items: [
      {
        q: "How do I apply for a loan?",
        a: "Pick the product you need, fill the quick form, verify the OTP sent to your mobile, complete the eligibility check and upload your documents. Most applications are approved within 48 hours.",
      },
      {
        q: "Which loan products can I apply for?",
        a: "We facilitate 18 products, including personal, business, home, loan against property, balance transfer, vehicle, education, project, working capital, lease rental discounting, gold, loan against share, OD/CC limit, commercial purchase, film funding, credit cards, FDI and NPA resolution.",
      },
      {
        q: "Who is eligible to apply?",
        a: "Applicants must be Indian residents between 18 and 65 years of age with a steady income and a valid PAN. Each lender also applies its own income and credit-score criteria for the product you choose.",
      },
      {
        q: "Can I apply for more than one product at a time?",
        a: "Yes. Each application is filed separately for the product you choose, and each one needs its own OTP verification. A submitted application for the same product reopens only after the lender's cooling-off period.",
      },
      {
        q: "Is my application really completed online?",
        a: "Yes. Details, KYC, document upload and e-signature are all handled digitally. A lender may still call you to confirm a few details before sanction.",
      },
    ],
  },
  {
    id: "documents",
    title: "Documents & KYC",
    blurb: "What to keep ready, and why we ask for it.",
    items: [
      {
        q: "Which documents are required?",
        a: "Typically Aadhaar and PAN, an address proof, income proof (salary slips or ITR), six months of bank statements and an employment or business proof. Secured products ask for the related property or asset papers as well.",
      },
      {
        q: "Where can I see the list for my product?",
        a: "Every product has its own checklist on the List of Documents page, linked from the home page and from each product page. You can open it before you apply so nothing is missing later.",
      },
      {
        q: "Is a hard copy of any document needed?",
        a: "Not at the application stage. Clear scans or photographs are enough; the lender may ask for originals for verification before disbursal.",
      },
      {
        q: "How is my personal data used?",
        a: "Your details are used to assess the application and are shared only with the lender reviewing it. See our Privacy Policy for the full picture, including how to request correction or deletion.",
      },
    ],
  },
  {
    id: "interest-fees",
    title: "Interest, fees & EMI",
    blurb: "What you pay, and what you never pay.",
    items: [
      {
        q: "What is the processing fee?",
        a: "It ranges from 0.5% to 1.5% of the loan amount and is deducted from the approved amount. There are no hidden charges — the fee is disclosed before you accept the offer.",
      },
      {
        q: "Who decides my interest rate?",
        a: "The lending bank or NBFC sets the rate based on the product, your credit profile and the tenure you pick. We show indicative rates on each product page, but the sanction letter is final.",
      },
      {
        q: "How is my EMI calculated?",
        a: "EMI uses the standard reducing-balance method: EMI = [P × R × (1+R)^N] / [(1+R)^N − 1], where P is the principal, R the monthly rate and N the tenure in months. The EMI Calculator shows the full break-up.",
      },
      {
        q: "Can I prepay or foreclose the loan early?",
        a: "Most products allow part-prepayment or foreclosure. Charges, if any, depend on the lender and the product terms, and are listed in your sanction letter.",
      },
      {
        q: "Does a longer tenure reduce my EMI?",
        a: "It lowers the monthly instalment but raises the total interest paid. Compare a few tenures in the EMI Calculator before you choose.",
      },
    ],
  },
  {
    id: "credit-score",
    title: "Credit score & eligibility",
    blurb: "How lenders read your credit history.",
    items: [
      {
        q: "What is a CIBIL score?",
        a: "A three-digit number between 300 and 900 that summarises your creditworthiness. A higher score usually means better rates and faster approval; many lenders look for 700 or above.",
      },
      {
        q: "Does checking my score lower it?",
        a: "No. Checking your own score is a soft enquiry and has no impact on the number.",
      },
      {
        q: "How much loan can I get?",
        a: "It depends on your net Monthly Net Income, existing EMIs, credit score and the product. The Eligibility Calculator gives an instant estimate, but the lender's sanction is final.",
      },
      {
        q: "What if my application is not eligible?",
        a: "You can reapply from the date the lender reopens the product for you. Clearing existing dues, reducing obligations or applying with a co-applicant often changes the outcome.",
      },
    ],
  },
  {
    id: "repayments",
    title: "Repayments & support",
    blurb: "After disbursal — and who to call.",
    items: [
      {
        q: "How do I repay my loan?",
        a: "Repayment is by monthly EMI through an auto-debit mandate or standing instruction on the account you nominate. The lender's schedule shows the exact debit date.",
      },
      {
        q: "What happens if I miss an EMI?",
        a: "Late payment can attract a penalty and is reported to the credit bureaus, which affects your score. Contact the lender as soon as you know a debit will bounce; most will help you restructure.",
      },
      {
        q: "How do I track my application?",
        a: "Use Track Application from the footer or the My Applications page. Status moves through submitted, under review, approved and disbursed.",
      },
      {
        q: "How do I reach a human?",
        a: `Call our landline at ${PHONE_LANDLINE} or email ${EMAIL_SUPPORT}. Our specialists answer loan, repayment and account questions.`,
      },
    ],
  },
];
