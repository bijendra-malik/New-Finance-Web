import {
  EMAIL_CONTACT,
  EMAIL_LOANS,
  PHONE_LANDLINE,
  PHONE_MOBILE,
} from "./companyContact";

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
    blurb: "From the first form to your eligibility result.",
    items: [
      {
        q: "How do I apply for a loan?",
        a: "Open the product page and select Apply. Register a new account, or log in if your mobile number is already registered with us. Verify the OTP sent to your mobile, fill the application form and check the Final Review. Then enter your credit score once and submit. The screen shows your eligibility result, and our team contacts you after due diligence.",
      },
      {
        q: "Which loan products can I apply for?",
        a: "You can apply for 18 products: Personal Loan, Business Loan, Home Loan, Loan Against Property, Balance Transfer, Project Loan, Vehicle Loan, Education Loan, Credit Card, Commercial Purchase, Working Capital, Lease Rental Discounting, OD/CC Limit, Loan Against Share, Film Funding, Gold Loan, NPA (non-performing assets) and FDI. Each product has its own page, required documents checklist and eligibility criteria.",
      },
      {
        q: "Who is eligible to apply?",
        a: "You must be at least 18 years old with a valid PAN, mobile number and email address. Our Eligibility Calculator accepts applicants up to 65 years old. Each lender also applies its own income, credit score and product rules, so final eligibility is decided by the lender, not by Indexia Finance.",
      },
      {
        q: "Can I apply for more than one product at a time?",
        a: "Yes. Each product has its own application and needs its own credit score entry. You can have only one application for the same product at a time. If an earlier application for that product is still open or in a rest period, the screen shows when you can apply again.",
      },
      {
        q: "What happens after I submit my application?",
        a: "If your details pass the initial check, our team completes due diligence in 2 to 3 working days. Lenders may then review your application and contact you on your registered mobile number or email. Approval, loan amount, interest rate, tenure, fees and disbursal are decided by the lender. Keep your KYC and income documents ready for verification.",
      },
      {
        q: "Is the full application completed online?",
        a: "You can register, fill the form, verify OTPs and check your initial eligibility online. The website does not accept document uploads or e-signatures yet. Our team or the lender will tell you how to share documents for verification when they are needed.",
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
        a: "Most loans need PAN and Aadhaar or another identity proof, address proof, income proof such as salary slips or ITR, bank statements and employment or business proof. Secured loans also need papers for the property or asset. The exact list depends on the product and the lender.",
      },
      {
        q: "Where can I see the checklist for my product?",
        a: "Every product page has a Required Documents link. It opens a checklist page for that product. You can switch to another product from the Change product dropdown on the same page.",
      },
      {
        q: "Does the website accept document uploads?",
        a: "No. The website does not currently accept document uploads. Keep clear scanned copies or photos ready. If our team or the lender needs them, they will tell you how to send them. Originals may be requested for verification before disbursal.",
      },
      {
        q: "How is my personal data used?",
        a: `We use your details to verify you, check your initial eligibility, prepare your application, share it with matching banks and NBFCs, support you, prevent fraud and meet legal duties. We do not sell your data or share it with advertisers. To access, correct or erase your data, email ${EMAIL_CONTACT} with "Privacy request" in the subject line. Read our Privacy Policy for full details.`,
      },
    ],
  },
  {
    id: "interest-fees",
    title: "Interest, fees & EMI",
    blurb: "What you pay, and who decides it.",
    items: [
      {
        q: "Is using Indexia Finance free?",
        a: "Yes. Applying through Indexia Finance is free for customers. We may receive a commission from a lender or partner when an application is referred. Loan interest and other charges are set and collected by the lender.",
      },
      {
        q: "What is the processing fee?",
        a: "The lender sets the processing fee for your loan. It is shown in your sanction letter and Key Facts Statement before you accept the offer. Indexia Finance does not charge a loan processing fee to customers.",
      },
      {
        q: "Who decides my interest rate?",
        a: "The bank or NBFC sets your interest rate and other charges. These depend on the product, your credit profile, income and any security you offer. We show indicative starting rates on product cards and use sample rates in the EMI Calculator. The lender's sanction letter and Key Facts Statement are final.",
      },
      {
        q: "How is my EMI calculated?",
        a: "The EMI Calculator uses the reducing-balance method: EMI = [P × R × (1+R)^N] / [(1+R)^N − 1], where P is the loan amount, R is the monthly interest rate and N is the number of months. Pick a loan type, amount, rate and tenure to see your monthly EMI, total interest, total payment and year-by-year repayment schedule.",
      },
      {
        q: "Can I prepay or foreclose my loan early?",
        a: "It depends on the lender and the product terms. Many lenders allow part-prepayment or foreclosure, sometimes with a charge. Check your sanction letter and Key Facts Statement, or ask the lender before you pay.",
      },
      {
        q: "Does a longer tenure reduce my EMI?",
        a: "Yes, a longer tenure lowers your monthly EMI. It also increases the total interest you pay. Compare a few tenures in the EMI Calculator before you choose.",
      },
    ],
  },
  {
    id: "credit-score",
    title: "Credit score & eligibility",
    blurb: "How your score shapes the estimate.",
    items: [
      {
        q: "What is a CIBIL score?",
        a: "It is a three-digit number between 300 and 900 that summarises your credit history. A higher score can improve your chance of approval and better terms. As a guide, 750 and above is excellent, 650 to 749 is good and 550 to 649 is average. Each lender sets its own cut-off.",
      },
      {
        q: "Does checking my score lower it?",
        a: "No. Checking your own score or report is a soft enquiry and does not lower it. On Know Your Score, you can type a score to see its band for free, or choose a credit report from TransUnion (₹99) or CRIF (₹49) to see the selected bureau result on the page. If you apply with a lender, that lender may check your report with your consent."
      },
      {
        q: "How is my credit score used in my application?",
        a: "During an application, you enter the score from your latest credit report. You can enter it only once, and it cannot be changed after you submit. The eligibility check uses it with the other details you give. A lender may still get your full report and make its own decision.",
      },
      {
        q: "How much loan can I get?",
        a: "Use Check Loan Eligibility to get an instant estimate for your product. It asks for your loan details, date of birth, income, existing obligations, credit score and any security you offer. The result is an indicative estimate based on the details you enter. It is not a sanction. The lender decides the final amount and terms.",
      },
      {
        q: "What if my application is not eligible?",
        a: "The screen shows your result and, when the lender gives one, the date for a fresh application. You can try a different product that fits your profile. Clearing dues, keeping repayments on time and improving your score can help. Read How to Improve Your Credit Score for practical steps, or use Know Your Score to see the band for your score.",
      },
    ],
  },
  {
    id: "repayments",
    title: "Tracking, repayments & support",
    blurb: "After you submit — and who to call.",
    items: [
      {
        q: "How do I track my application?",
        a: "Select Check Application Status in the header. Choose Customer application and enter your Customer ID, PAN number and registered mobile number. Verify with the OTP sent to your mobile to see your status and all applications under your Customer ID. Signed-in customers can also open My Applications, or select Track my application after the eligibility result. If you do not know your Customer ID, contact our team with your registered mobile number and PAN.",
      },
      {
        q: "How do I repay my loan?",
        a: "The lender sets your repayment schedule and debit date. Repayment is usually by monthly EMI through an auto-debit or NACH mandate on your bank account. To change the debit date or account, contact your lender. Indexia Finance does not collect your EMIs.",
      },
      {
        q: "What happens if I miss an EMI?",
        a: "Contact your lender as soon as you know a payment will be late. The lender may charge a late fee or penalty and may report the late payment to credit bureaus, which can lower your score. Many lenders can help with a revised schedule if you speak to them early.",
      },
      {
        q: "How do I reach support?",
        a: `Call our loan help desk on ${PHONE_LANDLINE} or ${PHONE_MOBILE}, Monday to Saturday, 9:30 AM to 6:30 PM IST. Email ${EMAIL_LOANS} for loan questions or ${EMAIL_CONTACT} for general and franchise questions. You can also send an enquiry from the Contact Us page.`,
      },
      {
        q: "What if someone asks for my OTP or a payment to release my loan?",
        a: `Do not share your OTP or pay anyone to release a loan. Indexia Finance will never ask for an OTP or a payment to release a loan. If you get such a request, do not act on it. Report it to us at ${EMAIL_CONTACT} or on our phone lines.`,
      },
    ],
  },
  {
    id: "franchise",
    title: "Franchisee programme",
    blurb: "How the partner programme works, and how to apply.",
    items: [
      {
        q: "What is the Indexia Finance Franchisee programme?",
        a: "Franchisees submit loan applications for customers from their area through our partner portal. We send each case to suitable banks and NBFCs from our network. The lender decides approval and disbursal. Payouts are paid on eligible disbursed cases as per the plan terms.",
      },
      {
        q: "How do I apply to become a Franchisee?",
        a: "Open Be A Franchisee or select Be A Franchisee in the main menu. Choose a plan and fill the Franchisee Application form. Verify the OTP sent to your mobile. Our team reviews your details and issues your Franchisee code and portal access if your application is approved.",
      },
      {
        q: "What details do I need for the franchisee form?",
        a: "You give your full name (as on PAN), PAN, date of birth, mobile number, email, business name and type, GST number (if you have one), years in business and address. You also choose your state, city, pincode and a plan. After review, we may ask for agreement and verification documents.",
      },
      {
        q: "What are the franchise plans, fees and payouts?",
        a: "Plans run from 1 month to 3 years, and each plan shows its fee, validity and renewal terms. All fees are exclusive of GST. A Franchisee agreement fee of ₹30,000 + GST applies; it is non-refundable, valid for three years and adjustable against payout under the monthly plan as per the terms. Payout ceilings are up to 4.5% for unsecured cases and up to 2.5% for secured cases. The eligible payout is shared 80% to the Franchise Partner and 20% to Indexia Finance. Payouts are not guaranteed and are credited by the 10th of the month after successful disbursement.",
      },
      {
        q: "How do I check my franchisee application status?",
        a: "Open Check Application Status and choose the Franchisee application tab. Enter the mobile number and PAN number used in your application, then verify the OTP sent to that mobile. You will see your status, Franchisee ID (if issued) and dates.",
      },
      {
        q: "How do I log in to the Franchisee portal?",
        a: `Open Franchisee Login in the header. Enter your Franchisee ID and the PAN number used in your application (this is your password). Portal access opens once your application is approved. If your credentials need to be re-issued, email ${EMAIL_CONTACT}.`,
      },
    ],
  },
];
