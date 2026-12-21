import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/BlanceTransper-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is a loan balance transfer?", "It is the process of shifting the outstanding amount of an existing loan from one lender to another, subject to the new lender's approval and terms."],
  ["Can I transfer my existing home loan to another bank?", "Yes. Eligible borrowers can apply to transfer an existing home loan to another bank or financial institution. The receiving lender evaluates the applicant, property and outstanding loan before making a decision."],
  ["Can I transfer my personal loan to another lender?", "Yes. Some banks and NBFCs offer loan transfer facilities. Approval depends on the outstanding loan amount, repayment history, income, credit profile and lender policies."],
  ["Is a balance transfer beneficial?", "It may be beneficial when the new loan offer reduces the overall borrowing cost or provides more suitable repayment terms. Compare the total savings against processing fees and other applicable charges."],
  ["Does a balance transfer reduce my EMI?", "It may reduce your EMI if the new interest rate is lower or the repayment tenure is extended. However, extending the tenure can increase the total interest payable. Savings are not guaranteed."],
  ["Can I transfer a loan with an existing outstanding balance?", "Yes. A transfer generally applies to the eligible outstanding principal amount of an existing loan, subject to the receiving lender's requirements."],
  ["Does my CIBIL score affect eligibility?", "Yes. Lenders may review your credit score, repayment history and existing credit obligations when evaluating the application. Requirements differ between lenders."],
  ["Can I apply online?", "You can initiate an enquiry online and share your loan details. The receiving lender may require additional documents, verification and formalities before approving the transfer."],
  ["What documents are needed to transfer a home loan?", "Common requirements include KYC documents, income proof, existing loan statements, repayment records, foreclosure details and property-related documents. The final checklist depends on the receiving lender."],
  ["What documents are needed to transfer a personal loan?", "Common requirements include PAN, accepted identity and address proof, salary or business income documents, bank statements and existing loan repayment records."],
  ["Can self-employed individuals apply?", "Yes. Self-employed applicants may apply if they meet the receiving lender's income, business continuity, credit history and documentation requirements."],
  ["Can I transfer a loan if I have missed EMIs?", "Missed or delayed EMIs may affect your credit profile and eligibility. The receiving lender will evaluate your repayment history and current financial position before deciding."],
  ["Can I get a top-up loan with a balance transfer?", "Some lenders offer a top-up facility to eligible borrowers. It is subject to a separate assessment, lender policy and approval."],
  ["Are there charges for transferring a loan?", "There may be processing fees, foreclosure or prepayment charges, legal and technical fees for secured loans, and other applicable costs. Check the terms of both lenders before proceeding."],
  ["How long does the transfer take?", "The timeline depends on the receiving lender's verification, documentation, property checks where applicable, and settlement process. There is no universal approval or completion timeline."],
  ["Does Indexia Finance approve or disburse loans?", "No. Indexia Finance facilitates loan enquiries and applications with banks and NBFCs. The receiving lender independently evaluates the application and makes the final decision on approval, interest rate, loan terms and disbursement."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Transfer Your Loan in India",
    blocks: [
      { p: "Already repaying a loan? You may be able to transfer your outstanding balance to another bank or financial institution offering terms that suit you better." },
      { p: "The process allows eligible borrowers to move an existing loan from one lender to another. Depending on the loan type, outstanding balance, repayment history and lender policies, it may help reduce the overall interest cost or make repayments more manageable. It does not guarantee savings or approval." },
      { p: "Indexia Finance helps borrowers explore options to transfer home loans and personal loans from banks and NBFCs. Submit your requirements to understand available options and applicable eligibility conditions." },
      {
        toolCards: [
          {
            title: "Eligibility Calculator",
            description: "Check how much you may be eligible to borrow before you apply.",
            to: "/eligibility-calculator",
            icon: "eligibility",
          },
          {
            title: "EMI Calculator",
            description: "Estimate monthly repayments and plan a comfortable tenure.",
            to: "/emi-calculator",
            icon: "emi",
          },
        ],
      },
      { cta: { label: "Apply Online", note: "Share your existing loan details to explore available options." } },
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Loan Transfer?",
    blocks: [
      { p: "It is the process of shifting the outstanding amount of an existing loan from one financial institution to another. The new lender evaluates the borrower's profile, outstanding loan amount, repayment history, income and other eligibility factors." },
      { p: "If the application is approved, the new lender settles the eligible outstanding amount with the existing lender, and the borrower begins repayment under the new loan agreement." },
      { p: "Borrowers generally consider a transfer when they want to:" },
      {
        bullets: [
          "Explore a lower interest rate.",
          "Reduce the total interest payable.",
          "Review their remaining loan tenure.",
          "Get more suitable repayment terms.",
          "Explore additional loan facilities, if eligible.",
          "Improve the overall cost of their existing borrowing.",
        ],
      },
      { p: "A transfer does not automatically guarantee savings. Compare the interest rate, processing fees, foreclosure or prepayment charges, remaining tenure and other costs before making a decision." },
    ],
  },
  {
    id: "home-loan-transfer",
    heading: "Transferring a Home Loan",
    blocks: [
      { p: "An existing home loan borrower can shift the outstanding amount to another bank or financial institution. Consider transferring to explore a more competitive interest rate, revised repayment terms or other lender-specific facilities. Compare the new rate with your current rate before you decide." },
      { p: "It may suit salaried or self-employed individuals repaying an active home loan, borrowers with a consistent repayment history and property owners whose loan meets the receiving lender's conditions." },
      { p: "Factors lenders may evaluate:" },
      {
        bullets: [
          "Outstanding home loan balance.",
          "Current property valuation and legal status.",
          "Existing loan repayment history.",
          "Applicant's income and repayment capacity.",
          "Remaining loan tenure.",
          "Credit history and applicable eligibility criteria.",
        ],
      },
      { p: "You can start your online request through Indexia Finance, and our team will guide you through the documents and next steps." },
      { link: { before: "See our", label: "Home Loan", to: "/home-loan", after: "page for new home loan options." } },
    ],
  },
  {
    id: "personal-loan-transfer",
    heading: "Transferring a Personal Loan",
    blocks: [
      { p: "Borrowers can move an existing personal loan to another lender, subject to eligibility and lender policies. Consider it when you find an offer with more suitable interest rates or repayment terms. Check the new interest rate and eligibility before you apply." },
      { p: "It may suit salaried or self-employed applicants with an active personal loan, a satisfactory repayment track record and income meeting the receiving lender's requirements." },
      { p: "Factors lenders may evaluate include the outstanding amount, existing interest rate, number of EMIs already paid, remaining tenure, monthly income, existing obligations, credit score and repayment history." },
      { p: "Complete your online request with Indexia Finance to explore suitable lender options." },
      { link: { before: "See our", label: "Personal Loan", to: "/personal-loan", after: "page for new personal loan options." } },
    ],
  },
  {
    id: "other-options",
    heading: "Other Loan Transfer Options",
    blocks: [
      { p: "Depending on lender availability and the borrower's profile, balance transfer facilities may also be available for certain secured or business-related loans, including eligible loan against property or business loan accounts. Availability, eligibility and documentation depend on the receiving lender." },
      { p: "A loan takeover works in the same way as an existing loan transfer. Contact Indexia Finance to discuss your existing loan category and the options that may be relevant to your requirements." },
      { link: { before: "For transfers of property-backed loans, see our", label: "Loan Against Property", to: "/loan-against-property", after: "page." } },
      { link: { before: "For business funding, see our", label: "Business Loan", to: "/business-loan", after: "page." } },
    ],
  },
  {
    id: "why-transfer",
    heading: "Why Consider a Balance Transfer?",
    blocks: [
      { p: "Transferring an existing loan may offer financial benefits, but the decision should be based on the complete cost of borrowing rather than the interest rate alone." },
      { p: "Potentially Lower Interest Cost: A lower interest rate may reduce the interest payable on the outstanding principal. The actual savings depend on the outstanding balance, remaining tenure and applicable charges." },
      { p: "Revised Repayment Terms: Depending on the offer, you may be able to choose a tenure that suits your financial situation better. A longer tenure may reduce the EMI but can increase the total interest payable." },
      { p: "Improved Loan Management: A transfer may provide access to different repayment facilities or servicing options offered by the new lender." },
      { p: "Additional Funding Options: Some lenders may offer a top-up facility to eligible borrowers, subject to separate evaluation and approval. A top-up is not an automatic part of every transfer." },
    ],
  },
  {
    id: "interest-rate",
    heading: "Interest Rate and Charges",
    blocks: [
      { p: "The interest rate offered by the new lender on the eligible outstanding amount may differ depending on the loan category, applicant profile, credit history, income, repayment record, outstanding balance and lender policies." },
      { p: "Before applying, compare the existing loan interest rate, proposed rate, remaining loan tenure, outstanding principal, processing fees and other charges, foreclosure or prepayment charges, and the total repayment under the new offer. Do not select an offer based only on its advertised interest rate." },
    ],
  },
  {
    id: "eligibility",
    heading: "Eligibility Criteria",
    blocks: [
      { p: "Eligibility requirements vary between banks and NBFCs. The receiving lender generally assesses age, income, employment stability or business continuity, credit history, outstanding balance, repayment record, existing EMI obligations, remaining tenure and availability of documents." },
      { p: "Salaried applicants may be evaluated on monthly income and salary stability, employer and employment history, existing EMI obligations, credit score, repayment track record, outstanding loan amount and remaining tenure." },
      { p: "Self-employed applicants may be evaluated on business continuity, annual income and profitability, Income Tax Returns, Profit and Loss statements and balance sheets where applicable, banking transactions, existing obligations, credit history and repayment capacity." },
      { p: "Meeting general eligibility conditions does not guarantee approval. The final decision rests with the receiving bank or NBFC." },
    ],
  },
  {
    id: "savings",
    heading: "How to Estimate Savings from a Transfer",
    blocks: [
      { p: "Before transferring your loan, compare the remaining cost of your existing loan with the total cost of the proposed new loan. Check the outstanding principal, existing rate, remaining tenure, proposed rate, processing fees, foreclosure charges and other applicable costs." },
      { p: "Example: if your new interest rate is lower than your current rate and all other terms stay the same, the EMI and total interest may be lower. Use the actual rates in your existing loan statement and the new lender's written offer to compare. Do not treat any advertised or sample rate as a typical offer. Actual savings must be calculated after including processing fees and all other charges." },
      { p: "A transfer may be financially useful only when the overall savings justify the cost and effort involved. No single calculator covers every charge, so use our EMI Calculator for the EMI and add the transfer costs yourself." },
      { link: { before: "Open our", label: "EMI Calculator", to: "/emi-calculator", after: "to compare the old and new EMI." } },
    ],
  },
  {
    id: "charges",
    heading: "Charges to Check",
    blocks: [
      { p: "A transfer may involve additional costs. Review these costs before accepting a new offer:" },
      {
        bullets: [
          "Processing fees charged by the new lender.",
          "Foreclosure or prepayment charges from the existing lender, where applicable.",
          "Legal and technical valuation charges for secured loans, if applicable.",
          "Documentation and administrative charges.",
          "Stamp duty or mortgage-related costs, where applicable.",
          "Applicable taxes and other lender-specific charges.",
        ],
      },
      { p: "Check the existing loan agreement and the receiving lender's offer documents for the applicable charges. Under the RBI (Pre-payment Charges on Loans) Directions, 2025, covered lenders cannot charge prepayment or foreclosure fees on floating-rate loans sanctioned or renewed on or after 1 January 2026 when the borrower is an individual and the loan is not for business. This applies to part and full prepayment and there is no minimum lock-in period. For floating-rate business loans to individuals and micro or small enterprises, commercial banks (except small finance banks, regional rural banks and local area banks), Tier 4 urban co-operative banks, upper-layer NBFCs and All India Financial Institutions cannot charge these fees. Some smaller lenders cannot charge when the sanctioned amount or limit is up to ₹50 lakh. Fixed-rate loans follow the lender's policy. For older loans, check the agreement and the RBI directions that apply to your lender. Confirm the applicable terms with your existing lender before you proceed." },
    ],
  },
  {
    id: "process",
    heading: "Loan Transfer Process",
    blocks: [
      { p: "Applying for a balance transfer involves a few important steps." },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
          ["Fill the Application Form", "In Transfer Requirements, select the type of balance transfer and enter the loan amount, balance transfer tenure, current property value (if secured) and top-up amount (if any). Add income details, co-applicant details, existing loans, personal details and residence details."],
          ["Tick the Terms Box", "In the form, tick the Terms of Use and Privacy Policy box. Then click Proceed."],
          ["Check Final Review", "In the Final Review window, check your details. Edit any unlocked section, complete the security check and click Confirm & Proceed."],
          ["Enter Your Credit Score", "Your details are saved for 24 hours and cannot be edited. Enter your credit score from 300 to 900. You can enter it only once."],
          ["Check Your Eligibility Result", "If eligible, our team completes due diligence in 2 to 3 working days and contacts you. If not, the screen shows your reapply date."],
          ["Track Your Application", "Click Track my application or open My Applications. Verify with the OTP sent to your mobile to see your status."],
        ],
      },
    ],
  },
  documentsSection({
    to: "/requireddocument/balance-transfer",
    label: "balance transfer documents",
    covers: "KYC, income and existing loan papers",
  }),
  {
    id: "compare",
    heading: "Home Loan vs Personal Loan Transfer",
    blocks: [
      {
        bullets: [
          ["Loan Type", "Home loan transfer relates to a secured loan. Personal loan transfer relates to an unsecured loan."],
          ["Security", "For a home loan, the property generally remains mortgaged. A personal loan normally needs no property collateral."],
          ["Main Evaluation", "Home loan lenders check income, property, repayment history and credit profile. Personal loan lenders check income, repayment capacity and credit profile."],
          ["Documentation", "Home loan transfer needs income, existing loan and property documents. Personal loan transfer needs income, KYC and existing loan documents."],
          ["Transfer Process", "Home loan transfer includes property and mortgage-related formalities. Personal loan transfer generally involves loan account and borrower verification."],
        ],
      },
      { p: "The process, charges and eligibility conditions differ by lender." },
      { p: "A new credit enquiry may appear in your credit report. Check your credit score and report before applying." },
    ],
  },
  {
    id: "apply",
    heading: "Apply Online",
    blocks: [
      { p: "Considering transferring your existing home loan or personal loan? Share your loan details with Indexia Finance to explore available options. Review the applicable interest rates, charges, repayment terms and eligibility requirements before proceeding." },
      { cta: { label: "Apply Now", note: "Share your existing loan details to start your enquiry." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best loan balance transfer near me",
    blocks: [
      { p: "Looking for the best loan balance transfer near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
    ],
  },
  {
    id: "faq",
    heading: "Frequently Asked Questions",
    blocks: [{ bullets: faqs }],
  },
  {
    id: "disclaimer",
    heading: "Important Disclaimer",
    blocks: [
      { p: "Loan transfer facilities are subject to the receiving bank's or NBFC's eligibility criteria, verification, internal policies and approval. Interest rates, charges, tenure and repayment terms may vary. A transfer does not guarantee lower EMIs or savings. Borrowers should compare the total cost of the existing and proposed loans and check all applicable charges before proceeding." },
    ],
  },
]);

const BalanceTransferDetail = () => (
  <ShowDetailLayout
    loanName="Loan Balance Transfer"
    heroTitle="Loan Balance Transfer"
    heroSubtitle="Transfer Your Existing Loan to Explore Better Terms"
    bannerTitle="Explore Better Repayment Options for Your Existing Loan"
    seoTitle="Loan Balance Transfer in India | Interest & EMI Savings"
    seoDescription="Explore home and personal loan balance transfer options in India. Compare interest rates, check eligibility and understand potential EMI savings with Indexia Finance."
    breadcrumb="Balance Transfer"
    bannerBg={bannerBg}
    docsHref="/requireddocument/balance-transfer"
    applySlug="balance-transfer"
    seoPath="/balance-transfer/"
    sections={sections}
    faqs={faqs}
    schemaBreadcrumbName="Loan Balance Transfer"
  />
);

export default BalanceTransferDetail;
