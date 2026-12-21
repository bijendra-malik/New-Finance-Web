import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/AgainstProperty-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is LAP?", "It is a secured loan in which an eligible residential or commercial property is mortgaged to a bank or NBFC to obtain financing."],
  ["Can I get a loan against my residential property?", "Yes. Eligible homeowners may explore loans against residential houses, apartments and other acceptable residential properties, subject to lender policies."],
  ["Can I take a loan against commercial property?", "Yes. Eligible commercial properties such as shops, offices and other approved commercial premises may be considered as collateral."],
  ["How much can I borrow against my property?", "The eligible amount depends on the lender's property valuation, applicable loan-to-value limits, property type, location and your repayment capacity. There is no universal LTV that applies to every lender or property."],
  ["Can self-employed individuals apply?", "Yes. Self-employed applicants may be considered based on business income, financial statements, banking transactions, credit history and property eligibility."],
  ["Can salaried employees apply?", "Yes. Salaried applicants may apply subject to income, employment stability, existing liabilities, credit history and property-related requirements."],
  ["Can I use the funds for business purposes?", "Yes. Eligible borrowers may use the funds for permitted business requirements such as working capital, machinery purchases and business expansion, subject to lender policies and permitted end-use conditions."],
  ["Is it a secured or unsecured loan?", "It is generally a secured loan because the borrower mortgages an eligible property as collateral."],
  ["Can I transfer my existing LAP?", "Yes. Eligible borrowers may explore a balance transfer to another lender, subject to the new institution's assessment and approval."],
  ["Can I get a top-up on my existing LAP?", "Some lenders offer top-up facilities to eligible existing borrowers. The amount and terms depend on outstanding liabilities, property value and repayment capacity."],
  ["What documents are required?", "Common documents include PAN, acceptable KYC proof, income documents, bank statements, business records where applicable and property ownership documents."],
  ["Does a higher CIBIL score help?", "A healthy credit history may support the lender's assessment and may influence the interest rate and loan terms offered. Final eligibility depends on the complete applicant and property profile."],
  ["How long does processing take?", "Processing timelines vary between lenders and depend on financial verification, property valuation, legal checks, documentation and internal approval procedures."],
  ["Can I continue using my property after taking the loan?", "Generally, yes. The borrower may continue using the mortgaged property according to the loan agreement. The lender retains its security interest until the loan is repaid and the mortgage is released."],
  ["What happens if I do not repay?", "If repayment obligations are not met, the lender may enforce its security interest under the loan agreement and applicable law. This can lead to sale of the mortgaged property to recover dues."],
  ["Does Indexia Finance directly approve or disburse loans?", "No. Indexia Finance facilitates applications and helps applicants explore potential financing options. The respective bank or NBFC independently assesses the application and makes the final lending decision."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Loan Against Property in India",
    blocks: [
      { p: "Your property can be more than a valuable asset. It can also help you access funds for important personal and business requirements. A loan against property (LAP) allows eligible property owners to borrow money by offering their residential or commercial property as security to a bank or NBFC." },
      { p: "Whether you need funds for business expansion, working capital, education, medical expenses or other financial requirements, this facility can provide access to financing based on your property's eligible value and repayment capacity." },
      { p: "Indexia Finance helps individuals, property owners, entrepreneurs and businesses explore potential property-backed financing options through participating banks and NBFCs." },
      {
        toolCards: [
          {
            title: "Eligibility Calculator",
            description: "Check how much you may be eligible to borrow before you apply.",
            to: "/eligibility-calculator/loan-against-property",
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
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Loan Against Property?",
    blocks: [
      { p: "Also called a property mortgage loan, it is a secured loan in which an eligible residential or commercial property is offered as collateral to the lending institution." },
      { p: "The lender evaluates the property's market value, legal ownership, location and condition, along with the applicant's income and repayment capacity, before determining the eligible loan amount. The property remains mortgaged with the lender until the loan is repaid and the mortgage is released. In most cases, the borrower can continue using the property." },
      { p: "The loan can be considered for various financial requirements, including:" },
      {
        bullets: [
          "Business expansion and development.",
          "Working capital requirements.",
          "Purchasing machinery and equipment.",
          "Managing business liabilities.",
          "Education and higher studies.",
          "Medical and healthcare expenses.",
          "Wedding and family requirements.",
          "Debt consolidation, subject to lender policy.",
          "Other eligible personal and business requirements.",
        ],
      },
      { p: "The loan amount, interest rate, tenure and other conditions depend on the lender's assessment and applicable policies. Lenders do not permit use of funds for speculative, gambling or unlawful purposes. Confirm the permitted end-use in the sanction terms." },
    ],
  },
  {
    id: "services",
    heading: "How Indexia Finance Helps",
    blocks: [
      { p: "Finding a suitable facility requires understanding both the applicant's financial profile and the property being offered as security. Indexia Finance helps applicants explore potential financing options from participating banks and NBFCs." },
      { p: "Our services include:" },
      {
        serviceCards: [
          "Understanding your financial and property requirements.",
          "Reviewing indicative loan eligibility.",
          "Exploring residential and commercial property financing options.",
          "Providing information about available interest rates and charges.",
          "Assisting with financial and property documentation.",
          "Exploring business and personal financing requirements.",
          "Coordinating with lending partners during the application process.",
        ],
      },
      { p: "Indexia Finance facilitates applications and referrals. It is not a lender. The final credit assessment, sanction, interest rate and disbursement are determined by the respective bank or NBFC." },
    ],
  },
  {
    id: "residential",
    heading: "Loan Against Residential Property",
    blocks: [
      { p: "Eligible owners can mortgage a residential property to obtain financing. Depending on the lender's policies, acceptable properties may include:" },
      {
        bullets: [
          "Independent houses.",
          "Residential apartments and flats.",
          "Certain residential plots.",
          "Other acceptable residential properties.",
        ],
      },
      { p: "The lender evaluates property ownership, legal title, valuation, location and other relevant factors before determining eligibility. Co-owners may need to consent to the mortgage, and lenders may require them to join as co-applicants." },
      { link: { before: "Looking to buy or build a home instead? See our", label: "Home Loan", to: "/home-loan", after: "page." } },
    ],
  },
  {
    id: "commercial",
    heading: "Loan Against Commercial Property",
    blocks: [
      { p: "Eligible owners can use commercial real estate as security for borrowing. Potentially acceptable properties may include:" },
      {
        bullets: [
          "Commercial shops.",
          "Office spaces and commercial buildings.",
          "Showrooms and warehouses.",
          "Other eligible commercial premises.",
        ],
      },
      { p: "The lender may evaluate the property's usage, ownership, location, occupancy status, market value and legal documentation. Business owners, property investors and eligible enterprises may consider this option. The financing structure and repayment conditions depend on the lender and the property being offered as security." },
    ],
  },
  {
    id: "business",
    heading: "Financing for Business",
    blocks: [
      { p: "Business owners can access funds by using eligible residential or commercial property as security. Unlike some unsecured business loans, this facility is backed by real estate collateral and may offer different loan amounts, interest structures and repayment tenures." },
      { p: "It may suit eligible enterprises and business owners who require funds for commercial purposes and can offer acceptable property as security. Lenders may evaluate business turnover, profitability, banking transactions, existing loan obligations, business vintage, credit history, property valuation, legal title and repayment capacity." },
      { p: "Business owners may consider this financing option for business expansion, working capital, machinery purchases, new branches, supplier payments, refinancing eligible existing liabilities and infrastructure development." },
      { link: { before: "Explore business financing on our", label: "Business Loan", to: "/business-loan", after: "page." } },
    ],
  },
  {
    id: "working-capital",
    heading: "Working Capital and MSMEs",
    blocks: [
      { p: "Eligible businesses can use a property-backed facility to manage operational expenses. It may be considered for purchasing raw materials, managing inventory, paying suppliers, meeting temporary cash flow needs and supporting business expansion." },
      { p: "Eligible Micro, Small and Medium Enterprises may access secured financing. Lenders may consider Udyam Registration where applicable, business constitution, annual turnover, profitability, banking transactions, Income Tax Returns, existing financial obligations, property ownership and credit history." },
      { p: "Before selecting a facility, compare a term loan against property with other working capital products such as overdraft or cash credit facilities. MSME registration does not automatically guarantee loan approval. Choose a structure that matches your cash flow and repayment requirements." },
      { link: { before: "See our", label: "Working Capital Loan", to: "/working-capital", after: "page for operational funding." } },
      { link: { before: "For revolving business credit, see our", label: "OD/CC Limit", to: "/od-cc-limit", after: "page." } },
    ],
  },
  {
    id: "eligibility",
    heading: "Eligibility – Who Can Apply?",
    blocks: [
      { p: "Eligibility depends on the applicant's income, credit history, repayment capacity and the property being offered as collateral. Banks and NBFCs generally evaluate:" },
      {
        bullets: [
          "Applicant's age.",
          "Monthly income or business earnings.",
          "Employment or business continuity.",
          "Credit score and repayment history.",
          "Existing EMI obligations.",
          "Property ownership, market value, location and legal status.",
          "Proposed loan amount and tenure.",
        ],
      },
    ],
  },
  {
    id: "interest-rate",
    heading: "Interest Rate and Loan-to-Value (LTV)",
    blocks: [
      { p: "The interest rate represents the cost of borrowing against an eligible property. Rates vary between banks and NBFCs depending on the applicant's financial profile, property valuation, loan amount, repayment tenure and lending policies. There is no single rate that applies to every borrower." },
      { p: "LTV is the share of the property's accepted value that a lender may fund. RBI has not prescribed an LTV ceiling for loans against property. RBI's housing-loan LTV limits apply only to individual housing loans. Lenders set their own LAP limits and may set lower limits based on whether the property is residential or commercial, its location, valuation, legal status and the borrower's profile." },
      { p: "Factors that can affect the offer include credit score, income and cash flow, property value and legal status, requested LTV, employment profile, existing liabilities, tenure and property type. Before selecting a lender, compare annual interest rates, fixed or floating structures, processing fees, legal and technical valuation charges, documentation charges, prepayment and foreclosure conditions, and the total repayment amount." },
    ],
  },
  {
    id: "calculator",
    heading: "EMI Calculator",
    blocks: [
      { p: "Before borrowing against your property, estimate your monthly repayment. The EMI for a reducing-balance loan can be calculated using:" },
      { p: "EMI = P × R × (1 + R)^N / [(1 + R)^N − 1]" },
      { p: "Where P is the principal loan amount, R is the monthly interest rate and N is the total number of monthly instalments." },
      { p: "Calculation example only: a loan of ₹50,00,000 for 15 years at an assumed annual interest rate of 10% gives an estimated monthly EMI of ₹53,730, total repayment of ₹96,71,400 and total interest of ₹46,71,400. The 10% rate is used only to show the formula. It is not a current, typical or offered rate." },
      { p: "These figures are illustrative and rounded. They are not a rate offer for any lender. Actual EMI depends on the lender's interest calculation method, applicable rate and loan agreement." },
      { link: { before: "Use the Indexia Finance", label: "EMI Calculator", to: "/emi-calculator", after: "to compare different loan amounts, interest rates and repayment tenures before proceeding." } },
    ],
  },
  {
    id: "balance-transfer",
    heading: "Balance Transfer and Top Up",
    blocks: [
      { p: "Existing borrowers can transfer their outstanding loan from one lending institution to another. Borrowers may explore it to evaluate potentially more suitable interest rates, repayment conditions or servicing arrangements. The receiving lender independently assesses the application and approves or declines it." },
      { p: "Before transferring an existing loan, compare the current outstanding principal, existing and proposed interest rates, remaining tenure, new processing fees, legal and technical charges, foreclosure conditions and total expected interest savings. A transfer should be considered only when the overall financial benefit justifies the costs." },
      { p: "A top-up is an additional facility that may be offered to existing borrowers, subject to lender policy. The lender may consider the existing outstanding loan, repayment history, current property valuation, remaining collateral value, income and existing obligations." },
      { link: { before: "See our", label: "Balance Transfer", to: "/balance-transfer", after: "page for transfer options." } },
    ],
  },
  documentsSection({
    to: "/requireddocument/loan-against-property",
    label: "loan against property documents",
    covers: "KYC, income, business and property papers",
  }),
  {
    id: "process",
    heading: "Apply Online – Application Process",
    blocks: [
      { p: "Indexia Finance assists applicants in exploring potential options through participating banks and NBFCs. A typical application may involve:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
          ["Fill the Application Form", "Enter the loan amount, tenure, and collateral property market value, age and location. Add income details, existing loans, co-applicant details, personal details and residence details."],
          ["Tick the Terms Box", "In the form, tick the Terms of Use and Privacy Policy box. Then click Proceed."],
          ["Check Final Review", "In the Final Review window, check your details. Edit any unlocked section, complete the security check and click Confirm & Proceed."],
          ["Enter Your Credit Score", "Your details are saved for 24 hours and cannot be edited. Enter your credit score from 300 to 900. You can enter it only once."],
          ["Check Your Eligibility Result", "If eligible, our team completes due diligence in 2 to 3 working days and contacts you. If not, the screen shows your reapply date."],
          ["Track Your Application", "Click Track my application or open My Applications. Verify with the OTP sent to your mobile to see your status."],
        ],
      },
    ],
  },
  {
    id: "explore",
    heading: "Explore Your Options with Indexia Finance",
    blocks: [
      { p: "Whether you need financing against residential or commercial property for business use, working capital or a balance transfer, Indexia Finance can help you explore potential lending options." },
      { p: "Start by reviewing your eligibility, estimating your EMI and understanding the costs involved." },
      { link: { before: "Start your application or", label: "Check Your Eligibility", to: "/eligibility-calculator/loan-against-property", after: "today." } },
      { cta: { label: "Apply Now", note: "Begin your online application request today." } },
      { link: { before: "For funding against shares, see our", label: "Loan Against Shares", to: "/loan-against-shares", after: "page." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best loan against property near me",
    blocks: [
      { p: "Looking for the best loan against property near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
    ],
  },
  {
    id: "faq",
    heading: "Frequently Asked Questions",
    blocks: [{ bullets: faqs }],
  },
  {
    id: "important",
    heading: "Important Information",
    blocks: [
      { p: "Indexia Finance is a loan facilitation and referral platform, not a bank or NBFC. It helps applicants explore potential financing options through participating lending institutions. A loan against property is generally a secured loan backed by eligible property offered as collateral." },
      { p: "All applications are subject to lender-specific eligibility criteria, income verification, credit assessment, property valuation, legal verification and final approval. Interest rates, loan amounts, LTV ratios, processing charges, tenure and other terms are determined by the concerned bank or NBFC. Charges and applicable terms are disclosed in the sanction letter and Key Facts Statement." },
      { p: "Failure to repay the loan may result in enforcement of the lender's security interest under the loan agreement and applicable law, including sale of the mortgaged property. Applicants should carefully review the sanction letter, Key Facts Statement and loan agreement before accepting any offer." },
    ],
  },
]);

const LoanAgainstPropertyDetail = () => (
  <ShowDetailLayout
    loanName="Loan Against Property"
    heroTitle="Loan Against Property"
    heroSubtitle="Explore Financing Options Against Residential or Commercial Property"
    bannerTitle="Unlock Financing Opportunities With Your Property"
    seoTitle="Loan Against Property in India | LAP Rates & Eligibility"
    seoDescription="Compare best loan against property near me, residential and commercial property mortgage loans with low interest rates, easy eligibility and quick approval."
    breadcrumb="Loan Against Property"
    bannerBg={bannerBg}
    docsHref="/requireddocument/loan-against-property"
    applySlug="loan-against-property"
    seoPath="/loan-against-property/"
    sections={sections}
    faqs={faqs}
  />
);

export default LoanAgainstPropertyDetail;
