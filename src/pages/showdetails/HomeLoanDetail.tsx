import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/Home-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["Who is eligible to apply?", "Salaried employees and self-employed individuals may apply, subject to the lender's age, income, credit history, property and repayment requirements."],
  ["How much can I get on my salary?", "The eligible amount depends on your net monthly income, existing EMIs, credit profile, repayment tenure, interest rate and the lender's eligibility calculations."],
  ["Can self-employed individuals apply?", "Yes. Eligible self-employed individuals may apply by providing income tax returns, business financial statements, bank statements and other required documents."],
  ["Can I apply online?", "Yes. Many banks and NBFCs offer digital application facilities. You can initiate an application online and complete the lender's required verification and documentation procedures."],
  ["Can I transfer my existing loan to another bank?", "Yes. A balance transfer may be available to eligible borrowers, subject to the new lender's credit assessment, property verification and approval."],
  ["What is a top-up?", "A top-up loan is an additional borrowing facility that may be offered to existing borrowers, subject to the lender's eligibility conditions."],
  ["Can I get a loan for a flat purchase?", "Yes. Eligible applicants can explore financing for residential flats, subject to property valuation, legal verification and lender requirements."],
  ["What is the minimum down payment?", "The down payment depends on the property's value, loan amount and applicable RBI loan-to-value limits. Borrowers should also budget for expenses such as stamp duty and registration charges, which may not be included in the financed amount."],
  ["Does a higher CIBIL score improve eligibility?", "A healthy credit history may support the lender's assessment and could improve the terms available to an eligible applicant. However, approval and pricing depend on the complete financial and property profile."],
  ["How long does processing take?", "The processing timeline varies between lenders and depends on document verification, property valuation, legal checks, credit assessment and completion of other formalities."],
  ["Can I add a co-applicant?", "Yes. Eligible family members may be included as co-applicants, subject to the lender's relationship and income assessment requirements."],
  ["Does Indexia Finance directly approve loans?", "No. Indexia Finance helps applicants explore potential loan options and provides application assistance. The final decision is made by the concerned bank or NBFC."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Home Loan in India",
    blocks: [
      { p: "Buying a home is an important financial decision that requires careful planning, suitable financing and long-term financial commitment. Whether you are purchasing your first home, buying a residential flat, constructing a house or looking to transfer an existing loan, choosing the right financing option can make a significant difference." },
      { p: "Indexia Finance helps individuals explore suitable options through participating banks and NBFCs. From understanding your borrowing eligibility to reviewing available interest rates and completing documentation, our team provides assistance throughout the application journey." },
      { p: "Whether you are a salaried employee, self-employed professional or first-time homebuyer, explore home financing options that align with your income, property requirements and repayment capacity." },
      { p: "Start exploring your options with Indexia Finance." },
      { link: { before: "Check indicative eligibility with our", label: "Eligibility Calculator", to: "/eligibility-calculator/home-loan", after: "before you apply." } },
      { link: { before: "Estimate repayments with our", label: "EMI Calculator", to: "/emi-calculator", after: "to compare loan amounts and tenures." } },
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Home Loan?",
    blocks: [
      { p: "It is a secured financial facility offered by banks and NBFCs to eligible individuals for purchasing, constructing or improving residential property." },
      { p: "The property being financed generally serves as security for the loan, subject to the lender's terms and applicable legal requirements." },
      { p: "It can be used for different residential property requirements, including:" },
      {
        bullets: [
          "Purchasing a new or ready-to-move-in house.",
          "Buying an apartment or residential flat.",
          "Purchasing an eligible resale property.",
          "Constructing a house on an owned plot.",
          "Financing eligible home renovation or improvement.",
          "Extending an existing residential property.",
          "Transferring an existing loan to another lender.",
          "Obtaining an eligible top-up loan.",
        ],
      },
      { p: "The loan amount, interest rate, repayment tenure and margin requirements depend on the property, applicant's financial profile and the lending institution's policies." },
    ],
  },
  {
    id: "services",
    heading: "How Indexia Finance Helps",
    blocks: [
      { p: "Finding a suitable lender involves evaluating multiple factors, including your income, existing financial obligations, property value, credit history and lender requirements." },
      { p: "Indexia Finance provides application assistance to help applicants explore potential lending options from participating banks and NBFCs." },
      { p: "Our assistance includes:" },
      {
        bullets: [
          "Understanding your property purchase and financing requirements.",
          "Reviewing your income and existing EMI commitments.",
          "Assessing indicative eligibility.",
          "Exploring available lender options.",
          "Providing information about interest rates and applicable charges.",
          "Assisting with documentation.",
          "Coordinating with the concerned lending institution during the application process.",
        ],
      },
      { p: "Whether you are purchasing a new property or transferring an existing loan, Indexia Finance helps you understand the available options before proceeding." },
    ],
  },
  {
    id: "interest-rate",
    heading: "Understanding the Interest Rate",
    blocks: [
      { p: "The interest rate is an important factor when evaluating the total cost of purchasing a property through financing." },
      { p: "Interest rates vary between banks and NBFCs depending on the applicant's financial profile, credit history, loan amount, property valuation and applicable lending policies." },
      { p: "Factors Affecting the Interest Rate:" },
      {
        steps: [
          ["Credit Score", "Your credit history and repayment behaviour may influence the interest rate offered."],
          ["Monthly Income", "Income and financial stability help lenders assess repayment capacity."],
          ["Employment Profile", "Employment continuity and professional stability may influence eligibility."],
          ["Loan Amount", "The requested amount and loan-to-value ratio may affect the lending terms."],
          ["Loan Tenure", "The selected repayment period influences the EMI and total interest payable."],
          ["Property Details", "Property valuation, location, legal status and construction stage may influence the lender's assessment."],
          ["Interest Rate Type", "Fixed and floating rate structures have different repayment implications."],
        ],
      },
    ],
  },
  {
    id: "low-interest",
    heading: "Comparing Interest Rates",
    blocks: [
      { p: "Compare offers from different lending institutions before selecting a facility." },
      { p: "Consider:" },
      {
        bullets: [
          "Comparing annual interest rates.",
          "Reviewing processing fees and other charges.",
          "Understanding fixed and floating interest structures.",
          "Checking prepayment and foreclosure conditions.",
          "Evaluating the total repayment amount.",
          "Reviewing the lender's Key Facts Statement and loan agreement.",
        ],
      },
      { p: "The lowest advertised interest rate may not necessarily be available to every applicant. The final rate is determined by the lending institution after evaluating the application." },
    ],
  },
  {
    id: "eligibility",
    heading: "Who Can Apply?",
    blocks: [
      { p: "Eligibility depends on the applicant's income, employment, age, credit history, existing obligations and property-related factors." },
      { p: "Banks and NBFCs generally evaluate:" },
      {
        bullets: [
          "Applicant's age.",
          "Monthly income or business earnings.",
          "Employment or professional stability.",
          "Credit score and repayment history.",
          "Existing loans and EMI obligations.",
          "Proposed loan amount.",
          "Selected repayment tenure.",
          "Property value and legal documentation.",
          "Down payment or margin contribution.",
        ],
      },
      { p: "Co-applicants may be considered to improve the overall repayment profile and borrowing eligibility, subject to lender rules and acceptable relationships." },
    ],
  },
  {
    id: "salaried",
    heading: "For Salaried Employees",
    blocks: [
      { p: "This option is available to eligible individuals receiving regular income from private organisations, government departments and other recognised employers." },
      { p: "Lenders may evaluate:" },
      {
        bullets: [
          "Monthly take-home salary.",
          "Employment continuity.",
          "Current employer profile.",
          "Salary account transactions.",
          "Existing EMIs.",
          "Credit history.",
          "Proposed property value and loan amount.",
        ],
      },
      { p: "A consistent income and manageable financial obligations may support the eligibility assessment." },
    ],
  },
  {
    id: "self-employed",
    heading: "For Self-Employed Applicants",
    blocks: [
      { p: "Self-employed individuals may be considered based on business income, professional earnings and financial records." },
      { p: "Eligible applicants may include proprietors, business owners, consultants, freelancers and other self-employed professionals." },
      { p: "Commonly evaluated information includes:" },
      {
        bullets: [
          "Income Tax Returns.",
          "Bank statements.",
          "Profit and Loss statements.",
          "Balance Sheets.",
          "Business continuity.",
          "Existing financial liabilities.",
          "Credit history.",
        ],
      },
      { p: "The lender may request additional financial or business documents depending on the applicant's profile." },
    ],
  },
  {
    id: "first-time",
    heading: "For First-Time Buyers",
    blocks: [
      { p: "Buying your first home involves several financial decisions, from selecting the property to arranging the down payment and choosing a suitable loan tenure." },
      { p: "First-time buyers can get help to finance the purchase of their first residential property." },
      { p: "Before applying, consider:" },
      {
        bullets: [
          "Your available down payment.",
          "Monthly income and existing EMIs.",
          "Property location and valuation.",
          "Applicable stamp duty and registration costs.",
          "Loan processing fees.",
          "Interest rate and repayment tenure.",
          "Legal verification of the property.",
        ],
      },
      { p: "First-time homebuyers should also check whether they qualify for any currently available government housing schemes. Scheme eligibility and benefits depend on the prevailing guidelines." },
    ],
  },
  {
    id: "property-purchase",
    heading: "Buying a House or Flat",
    blocks: [
      { p: "A home loan can help eligible applicants finance the purchase of a house, apartment or flat. The borrower pays the remaining amount as a down payment." },
      { p: "Lenders may assess:" },
      {
        bullets: [
          "Property market value and sale consideration.",
          "Applicant's repayment capacity.",
          "Legal ownership and title documents.",
          "Property approval and construction status.",
          "Approved building plans and project approvals, where applicable.",
          "Builder or seller documentation.",
          "Loan-to-value requirements.",
        ],
      },
      { p: "For under-construction properties, the lender may release the loan in stages according to construction progress and the agreed terms." },
      { p: "The final loan amount depends on the lender's valuation, applicable LTV limits and the applicant's eligibility." },
    ],
  },
  {
    id: "types",
    heading: "Types of Financing",
    blocks: [
      { p: "Different options are designed to meet different residential financing requirements." },
    ],
  },
  {
    id: "home-purchase",
    heading: "Home Purchase Loan",
    blocks: [
      { p: "A home purchase loan helps eligible individuals finance the purchase of a new or resale residential property." },
    ],
  },
  {
    id: "home-construction",
    heading: "Home Construction Loan",
    blocks: [
      { p: "A home construction loan is designed for eligible applicants planning to construct a residential house on land they own." },
      { p: "The disbursement may take place in stages based on construction progress and lender conditions." },
    ],
  },
  {
    id: "home-improvement",
    heading: "Home Improvement and Extension Loan",
    blocks: [
      { p: "A home improvement loan can help finance eligible renovation, repair, electrical, plumbing, painting and other residential improvement work." },
      { p: "A home extension loan may be used for adding rooms, floors or other eligible extensions to an existing residential property." },
    ],
  },
  {
    id: "balance-transfer",
    heading: "Balance Transfer",
    blocks: [
      { p: "A balance transfer allows borrowers to move their outstanding loan from one lender to another, subject to the new lender's eligibility and approval requirements." },
      { p: "Borrowers may explore balance transfer options to:" },
      {
        bullets: [
          "Compare potentially lower interest rates.",
          "Review repayment conditions.",
          "Evaluate a different loan tenure.",
          "Explore improved servicing options.",
          "Assess eligible top-up financing.",
        ],
      },
      { p: "Before transferring, compare the total interest savings with processing fees, legal charges and other applicable costs." },
      { link: { before: "Learn more on our", label: "Balance Transfer", to: "/balance-transfer", after: "page." } },
    ],
  },
  {
    id: "top-up",
    heading: "Top-Up Loan",
    blocks: [
      { p: "A top-up is an additional borrowing facility that may be offered to existing borrowers, subject to lender eligibility and assessment." },
      { p: "It can help meet eligible additional financial requirements without necessarily applying for an entirely separate loan product." },
      { p: "The amount, interest rate, repayment tenure and usage conditions depend on the lender's policies." },
    ],
  },
  {
    id: "emi",
    heading: "EMI Calculator",
    blocks: [
      { p: "Before committing to a long-term loan, estimate your monthly repayment using our EMI Calculator." },
      { p: "The calculator helps you understand how the principal amount, annual interest rate and repayment tenure affect your EMI." },
      { p: "How Is the EMI Calculated?" },
      { p: "The EMI for a standard reducing-balance loan is calculated using:" },
      { p: "EMI = P × R × (1 + R)^N / [(1 + R)^N − 1]" },
      { p: "Where:" },
      {
        bullets: [
          "P = Principal loan amount.",
          "R = Monthly interest rate.",
          "N = Total number of monthly instalments.",
        ],
      },
      { p: "Example of EMI Calculation:" },
      { p: "Suppose you plan to borrow ₹40,00,000 at an illustrative annual interest rate of 8.5% for 20 years." },
      {
        bullets: [
          "Loan Amount: ₹40,00,000.",
          "Annual Interest Rate: 8.5%.",
          "Repayment Tenure: 240 months.",
          "Estimated Monthly EMI: ₹34,713.",
          "Estimated Total Repayment: ₹83,31,120.",
          "Estimated Total Interest: ₹43,31,120.",
        ],
      },
      { p: "Figures are illustrative and rounded. Actual EMI amounts depend on the final interest rate, loan structure and lender's repayment terms." },
      { link: { before: "Use the Indexia Finance", label: "EMI Calculator", to: "/emi-calculator", after: "to compare different loan amounts and tenures before making a borrowing decision." } },
    ],
  },
  {
    id: "how-to-apply",
    heading: "How to Apply Online",
    blocks: [
      { p: "If you are planning an online application, understanding the process beforehand can make the experience easier." },
      { p: "Some lenders offer faster digital processing, but instant approval or disbursement is not guaranteed." },
      { p: "With Indexia Finance, applicants can explore the following process:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your full name, date of birth, PAN, email, mobile number, continent and country. Verify your email and mobile number with the one-time passwords (OTPs) sent to them, complete the security check and click Continue. If your mobile number is already registered with us, the pop-up switches to LogIn automatically."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number to open the application form. You can resend the OTP if you did not get it."],
          ["Fill the Home Loan Application Form", "Enter your required loan amount and tenure. Add the buying property type, age, pincode, state and city. Then add your employment and income details: company name, company type, monthly net salary and salary bank, or business or professional turnover, net income, business location and transaction banks. Add your co-applicant details, residence details and existing EMIs, loan amount, banks and loan types."],
          ["Review Your Details", "Click Proceed to open the Final Review window. Check every detail, edit any section that is not locked, accept the Terms of Use and Privacy Policy and complete the security check. Then click Confirm & Proceed."],
          ["Enter Your Credit Score", "The application details are saved for 24 hours. Enter your credit score (between 300 and 900) to complete the form. You can enter the score only once, so check it carefully. Do not close the window while we check your eligibility."],
          ["Check Your Eligibility Result", "After analysis, you see if you are eligible. If you are eligible, our team completes the due-diligence process in 2 to 3 working days. Our team contacts you on your registered mobile number or email. If you are not eligible, the screen tells you when you can apply again."],
          ["Track Your Application", "Go to My Applications and verify with an OTP sent to your registered mobile number. You can see your live application status, the timeline and the details you submitted. Keep your KYC, income, employment and property documents ready for verification."],
        ],
      },
    ],
  },
  {
    id: "approval",
    heading: "What Determines Loan Approval?",
    blocks: [
      { p: "Approval depends on the lender's assessment of both the applicant and the property." },
      { p: "The major evaluation areas generally include:" },
      {
        bullets: [
          "Credit history and repayment behaviour.",
          "Income and financial stability.",
          "Existing EMI obligations.",
          "Employment or business continuity.",
          "Property valuation.",
          "Legal title and ownership.",
          "Approved building plans and applicable permissions.",
          "Loan-to-value ratio.",
          "Applicant's contribution towards the property.",
        ],
      },
      { p: "The lender may request additional documents or clarification during the verification process." },
      { p: "Submission of an application does not guarantee approval or a specific sanctioned amount." },
    ],
  },
  documentsSection({
    to: "/requireddocument/home-loan",
    label: "home loan documents",
    covers: "KYC, income and property papers",
  }),
  {
    id: "dsa",
    heading: "DSA, Agent and Broker Roles",
    blocks: [
      { p: "A DSA (Direct Selling Agent) generally acts as an intermediary who sources potential loan applicants for banks or NBFCs under an authorised arrangement." },
      { p: "An agent or broker may assist applicants in exploring lending options, understanding documentation requirements and coordinating the application process." },
      { p: "Indexia Finance operates as a loan facilitation and referral platform, helping applicants connect with participating lending institutions." },
      { p: "The actual lender is responsible for credit assessment, loan approval, interest rate determination, sanction and disbursement. Any DSA or intermediary role should be understood according to the specific lender's authorisation and contractual arrangement." },
    ],
  },
  {
    id: "choose",
    heading: "How to Choose the Right Loan",
    blocks: [
      { p: "Choosing a loan requires more than comparing advertised rates." },
      { p: "Evaluate the following before making your decision:" },
      {
        steps: [
          ["Compare Interest Rates", "Compare interest rates across eligible lenders."],
          ["Check Rate Type", "Understand fixed and floating rate options."],
          ["Check Charges", "Check processing and administrative charges."],
          ["Check Tenure", "Evaluate the available repayment tenure."],
          ["Check Prepayment", "Review the lender's prepayment conditions."],
          ["Compare Total Interest", "Compare the total interest payable."],
          ["Check Property Rules", "Understand property valuation and legal requirements."],
          ["Review Service", "Review customer servicing and application procedures."],
          ["Read the Documents", "Read the sanction letter and loan agreement carefully."],
        ],
      },
      { p: "The right loan is one that fits your financial capacity, property requirements and long-term repayment plans." },
    ],
  },
  {
    id: "near-me",
    heading: "Best home loan near me",
    blocks: [
      { p: "Looking for the best home loan near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
    ],
  },
  {
    id: "faq",
    heading: "Frequently Asked Questions",
    blocks: [{ bullets: faqs }],
  },
  {
    id: "explore",
    heading: "Explore Your Options with Indexia Finance",
    blocks: [
      { p: "Review your income, property requirements and long-term financial commitments before you choose a home loan." },
      { p: "Whether you are buying your first home, purchasing a residential flat, exploring a balance transfer or considering a top-up, Indexia Finance can help you explore available options through participating lending institutions." },
      { link: { before: "Start your application or", label: "Check Your Eligibility", to: "/eligibility-calculator/home-loan", after: "today." } },
      { cta: { label: "Apply Now", note: "Begin your online application request today." } },
    ],
  },
  {
    id: "important",
    heading: "Important Information",
    blocks: [
      { p: "Indexia Finance is a loan facilitation and referral platform, not a bank or NBFC. It assists applicants in exploring potential financing options through participating lending institutions. All applications are subject to lender-specific eligibility criteria, credit assessment, income verification, property valuation, legal verification and final approval. Interest rates, sanctioned amounts, processing fees, tenure and other loan terms are determined by the respective bank or NBFC. Applicants should carefully review the applicable Key Facts Statement, sanction letter and loan agreement before accepting a loan offer." },
    ],
  },
]);

const HomeLoanDetail = () => (
  <ShowDetailLayout
    loanName="Home Loan"
    heroTitle="Home Loan"
    heroSubtitle="Explore Home Financing Options to Buy or Build Your Property"
    bannerTitle="Take the Next Step Towards Owning Your Home"
    seoTitle="Home Loan in India | Interest Rates & Eligibility"
    seoDescription="Affordable best home loan near me in India with low interest rates, easy eligibility, EMI calculator, quick approval and hassle-free online application."
    breadcrumb="Home Loan"
    bannerBg={bannerBg}
    docsHref="/requireddocument/home-loan"
    applySlug="home-loan"
    seoPath="/home-loan/"
    sections={sections}
    faqs={faqs}
  />
);

export default HomeLoanDetail;
