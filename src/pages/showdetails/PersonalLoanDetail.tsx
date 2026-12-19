import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/personal-banner.webp";
import healthcareImage from "../../assets/personalLoan/healthcare.png";
import functionsImage from "../../assets/personalLoan/functions.png";
import educationImage from "../../assets/personalLoan/education.png";
import householdImage from "../../assets/personalLoan/household.png";
import travelImage from "../../assets/personalLoan/travel.png";
import existingDebtsImage from "../../assets/personalLoan/existing-debts.png";

const faqs: readonly (readonly [string, string])[] = [
  ["What is the minimum salary required to apply?", "The minimum salary requirement varies between banks and NBFCs. Lenders may consider monthly income, employment profile, existing EMIs and credit history while assessing eligibility."],
  ["Can I apply online for an instant loan?", "You can initiate an online application through available digital channels. However, approval and disbursement depend on the lender's verification and assessment process."],
  ["Can I apply with a low CIBIL score?", "Some lenders may consider applications with different credit profiles. However, a lower credit score may result in stricter eligibility requirements, a higher interest rate, a reduced loan amount or rejection."],
  ["Can private-sector employees apply?", "Yes. Eligible private-sector employees can explore lending options. Lenders may consider their salary, employer profile, work experience, credit history and repayment capacity."],
  ["Can government employees apply?", "Government employees may apply, subject to the eligibility requirements of the respective bank or NBFC."],
  ["Can self-employed individuals apply?", "Yes. Self-employed individuals may be considered based on their income, business continuity, banking transactions, financial records and repayment capacity."],
  ["What documents are required for a personal loan?", "Commonly requested documents include PAN, Aadhaar or other acceptable KYC documents, address proof, bank statements and income proof. Additional documentation may be required depending on employment status and lender policy."],
  ["How much can I borrow on my salary?", "The eligible loan amount depends on your monthly income, existing EMIs, credit history, repayment tenure and the lender's internal eligibility calculations."],
  ["How long does approval take?", "Processing timelines vary between lenders. The time required depends on document completeness, verification, credit assessment and internal approval procedures."],
  ["Can I repay the loan before the tenure ends?", "Early repayment or foreclosure may be permitted depending on the loan agreement and applicable lender policy. Check the applicable conditions and charges before proceeding."],
  ["What is the difference between a flat and reducing interest rate?", "Under a flat interest method, interest is calculated on the original principal for the agreed period. Under a reducing-balance method, interest is calculated on the outstanding principal, which decreases as repayments are made."],
  ["Does applying through Indexia Finance guarantee loan approval?", "No. Indexia Finance helps applicants explore lending options and provides application assistance. The final decision regarding eligibility, sanction, interest rate and disbursement is made solely by the concerned bank or NBFC."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Personal Loan in India",
    blocks: [
      { p: "Looking for a convenient way to manage planned purchases or unexpected financial requirements? A personal loan can help you arrange funds without pledging property or other assets as collateral. Whether you need financial support for medical bills, education, home improvements, travel, weddings or other personal requirements, exploring the right borrowing option is an important first step." },
      { p: "Indexia Finance helps individuals explore suitable personal loan options from banks and NBFCs based on their income, employment profile, credit history and repayment capacity. With our loan assistance service, you can understand available lending options, review applicable terms and receive assistance throughout the application process." },
      { p: "Explore your options and take the first step towards your financial requirements with Indexia Finance." },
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
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Personal Loan?",
    blocks: [
      { p: "It is an unsecured credit facility offered by Banks and Non-Banking Financial Companies (NBFCs). Unlike secured loans, it generally does not require the borrower to provide property, gold or other assets as collateral." },
      { p: "The loan can be used to meet various financial requirements, including:" },
      {
        imageCards: [
          { title: "Medical emergencies and healthcare expenses.", image: healthcareImage },
          { title: "Wedding and other family functions.", image: functionsImage },
          { title: "Higher education and professional courses.", image: educationImage },
          { title: "Home renovation and household purchases.", image: householdImage },
          { title: "Travel and planned personal expenses.", image: travelImage },
          { title: "Consolidation of eligible existing debts.", image: existingDebtsImage },
        ],
      },
      { p: "The loan amount, interest rate, repayment tenure and eligibility conditions depend on the respective lender's policies and the applicant's financial profile." },
    ],
  },
  {
    id: "services",
    heading: "How Indexia Finance Helps",
    blocks: [
      { p: "Finding a suitable lender can involve comparing multiple financial institutions and understanding different lending requirements. Indexia Finance provides application assistance to help applicants explore available options without having to navigate the entire process alone." },
      { p: "Our services include:" },
      {
        serviceCards: [
          "Understanding your borrowing requirements.",
          "Reviewing your income and existing financial obligations.",
          "Exploring suitable bank and NBFC lending options.",
          "Providing information about applicable interest rates and charges.",
          "Assisting with application documentation.",
          "Coordinating the application process with relevant lending partners.",
        ],
      },
      { p: "Indexia Finance is not a lender. It helps connect applicants with potential lending institutions. Loan approval, interest rates, sanctioned amounts and disbursement are determined solely by the respective bank or NBFC." },
    ],
  },
  {
    id: "interest-rate",
    heading: "Interest Rate and Charges",
    blocks: [
      { p: "The interest rate is one of the most important factors to consider before borrowing. Different lenders may offer different rates depending on their lending policies and the applicant's financial profile." },
      { p: "When comparing interest rates, consider more than just the advertised rate. Your credit history, monthly income, employment stability, existing EMIs, loan amount and repayment tenure may influence the final offer." },
      { p: "Factors That Affect the Interest Rate:" },
      {
        steps: [
          ["Credit Score", "Your CIBIL score and credit history help lenders assess your repayment behaviour."],
          ["Monthly Income", "Higher and consistent income may improve your ability to qualify for certain loan offers."],
          ["Employment Profile", "Your employer, job stability and employment category may influence lender assessment."],
          ["Existing EMIs", "Current financial obligations affect your repayment capacity."],
          ["Loan Amount", "The requested amount and its relationship with your income may influence the lending decision."],
          ["Repayment Tenure", "The selected tenure affects the EMI and total interest payable."],
        ],
      },
    ],
  },
  {
    id: "eligibility",
    heading: "Who Can Apply?",
    blocks: [
      { p: "Eligibility depends on the lender's assessment of the applicant's income, employment, credit history and repayment capacity." },
      { p: "Banks and NBFCs generally evaluate the following factors:" },
      {
        bullets: [
          "Applicant's age.",
          "Monthly income or business earnings.",
          "Employment or professional stability.",
          "Residential and employment details.",
          "Existing loan obligations and EMIs.",
          "Credit score and repayment history.",
          "Bank account transactions.",
          "Requested loan amount and tenure.",
        ],
      },
      { p: "Eligibility criteria differ across lending institutions. Meeting the basic requirements does not guarantee loan approval." },
    ],
  },
  {
    id: "salaried",
    heading: "For Salaried Employees",
    blocks: [
      { p: "This option is for eligible salaried individuals, including employees of private companies, government departments, public-sector organisations and other recognised employers." },
      { p: "Lenders may evaluate monthly take-home salary, employer profile, employment continuity, salary account transactions, existing EMIs and credit history." },
      { p: "Government employment does not guarantee approval or a lower rate. Applicants with lower incomes may get a smaller loan amount or may not meet some lenders' minimum income rules. Check your repayment capacity before applying." },
    ],
  },
  {
    id: "self-employed",
    heading: "For Self-Employed Applicants",
    blocks: [
      { p: "Self-employed applicants may be considered based on their business income, financial records, banking transactions and repayment capacity." },
      { p: "Self-employed individuals, consultants, freelancers, proprietors and business owners may be required to provide:" },
      {
        bullets: [
          "Income Tax Returns (ITR).",
          "Bank statements.",
          "Business registration or proof of business existence, where applicable.",
          "Profit and Loss statements, where required.",
          "Other financial documents requested by the lender.",
        ],
      },
      { p: "The documentation and income assessment process may differ from that applicable to salaried applicants." },
    ],
  },
  {
    id: "eligibility-online",
    heading: "Check Eligibility Online",
    blocks: [
      { p: "Before submitting a loan application, it is useful to understand how much you may be able to borrow." },
      { p: "With the online eligibility check, you can review the factors that lenders generally consider when assessing an applicant." },
      { p: "Your estimated eligibility may depend on:" },
      {
        bullets: [
          "Monthly net income.",
          "Existing monthly EMI obligations.",
          "Applicable Fixed Obligation to Income Ratio (FOIR).",
          "Credit history.",
          "Employment or business profile.",
          "Proposed repayment tenure.",
        ],
      },
      { link: { before: "Use the Indexia Finance", label: "eligibility calculator", to: "/eligibility-calculator", after: "to get an indicative understanding of your borrowing capacity." } },
      { p: "Important: Calculator results are estimates and should not be treated as a loan sanction or final eligibility confirmation. The lending institution makes the final decision." },
    ],
  },
  {
    id: "emi-calculator",
    heading: "EMI Calculator",
    blocks: [
      { p: "An EMI calculator helps you estimate the monthly instalment and total repayment for a proposed loan." },
      { p: "The calculator uses the loan amount, annual interest rate and repayment tenure." },
      {
        formula: {
          label: "Reducing-balance EMI formula",
          expr: "EMI = P × R × (1 + R)^N / [(1 + R)^N − 1]",
          vars: [
            ["P", "Principal loan amount"],
            ["R", "Monthly interest rate"],
            ["N", "Total number of monthly instalments"],
          ],
        },
      },
      {
        statCards: {
          title: "Example: ₹5,00,000 at 12% for 3 years",
          items: [
            { label: "Monthly EMI", value: "₹16,607" },
            { label: "Total repayment", value: "₹5,97,852" },
            { label: "Total interest", value: "₹97,852" },
          ],
          note: "These figures are illustrative and rounded.",
        },
      },
      { p: "Actual EMI and repayment amounts depend on the lender's calculation method, applicable rate and loan terms." },
      { link: { before: "Open our", label: "EMI Calculator", to: "/emi-calculator", after: "to compare different loan amounts, interest rates and tenures." } },
    ],
  },
  {
    id: "interest-calculation",
    heading: "How Interest Is Calculated",
    blocks: [
      { p: "Interest calculation helps you understand the borrowing cost over the selected repayment period." },
      { p: "For a reducing-balance loan, interest is calculated on the outstanding principal rather than the original loan amount throughout the tenure." },
      { p: "The monthly EMI generally includes both principal repayment and interest. As the outstanding principal reduces, the interest component also decreases." },
      { p: "Use the EMI calculator to compare different loan amounts, interest rates and tenures before selecting a suitable repayment plan." },
    ],
  },
  {
    id: "how-to-apply",
    heading: "How to Apply Online",
    blocks: [
      { p: "The online application process generally involves checking your eligibility, submitting an application and completing the lender's verification requirements." },
      { p: "Some lenders offer faster digital processing, but instant approval or disbursement is not guaranteed." },
      { p: "With Indexia Finance, applicants can explore the following process:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your full name, date of birth, PAN, email, mobile number, continent and country. Verify your email and mobile number with the one-time passwords (OTPs) sent to them, complete the security check and click Continue. If your mobile number is already registered with us, the pop-up switches to LogIn automatically."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number to open the application form. You can resend the OTP if you did not get it."],
          ["Fill the Application Form", "Enter your loan amount, repayment tenure, employment type, income details, residence details and existing loan details. You can also add your existing banks and loan types."],
          ["Review Your Details", "Click Proceed to open the Final Review window. Check every detail, edit any section that is not locked, accept the Terms of Use and Privacy Policy and complete the security check. Then click Confirm & Proceed."],
          ["Enter Your Credit Score", "The application details are saved for 24 hours. Enter your credit score (between 300 and 900) to complete the form. You can enter the score only once, so check it carefully. Do not close the window while we check your eligibility."],
          ["Check Your Eligibility Result", "After analysis, you see if you are eligible. If you are eligible, our team completes the due-diligence process in 2 to 3 working days. Our team contacts you on your registered mobile number or email. If you are not eligible, the screen tells you when you can apply again."],
          ["Track Your Application", "Go to My Applications and verify with an OTP sent to your registered mobile number. You can see your live application status, the timeline and the details you submitted. Keep your KYC and income documents ready for verification."],
        ],
      },
    ],
  },
  {
    id: "approval",
    heading: "Approval Process",
    blocks: [
      { p: "Understanding the approval process can help you prepare for the different stages of borrowing." },
      { p: "The process generally includes:" },
      {
        bullets: [
          "Application submission.",
          "Identity and address verification.",
          "Income and employment assessment.",
          "Credit bureau checks.",
          "Evaluation of existing financial obligations.",
          "Internal credit assessment by the lender.",
          "Approval or rejection decision.",
          "Loan agreement and disbursement formalities.",
        ],
      },
      { p: "The lender may request additional documents or information during the assessment. Approval timelines vary depending on the lender and the applicant's profile." },
    ],
  },
  documentsSection({
    to: "/requireddocument/personal-loan",
    label: "personal loan documents",
    covers: "KYC, income and bank statements",
  }),
  {
    id: "charges",
    heading: "Fees and Other Charges",
    blocks: [
      { p: "Before choosing a loan, understand the processing fee and other charges associated with borrowing." },
      { p: "The applicable charges may include:" },
      {
        bullets: [
          ["Processing Fee", "A fee charged for processing the application."],
          ["Documentation Charges", "Charges, if applicable, for documentation and related formalities."],
          ["Prepayment Charges", "Fees that may apply when repaying the loan before the scheduled tenure, subject to lender policy and applicable regulations."],
          ["Foreclosure Charges", "Charges, if applicable, for closing the loan before its scheduled maturity."],
          ["Late Payment Charges", "Charges for delayed EMI payments."],
          ["Other Applicable Charges", "Additional costs specified in the lender's schedule of charges."],
        ],
      },
      { p: "These charges vary between banks and NBFCs. Always review the Key Facts Statement (KFS), applicable fee schedule and loan agreement before accepting a loan offer." },
    ],
  },
  {
    id: "repayment",
    heading: "Repayment Options",
    blocks: [
      { p: "Choosing the right repayment structure is important for maintaining financial stability throughout the loan tenure." },
      { p: "Repayment options may include:" },
      {
        bullets: [
          ["Monthly EMI", "Repayment through fixed scheduled instalments."],
          ["Part-Prepayment", "Payment of an additional amount towards the outstanding principal, where permitted."],
          ["Full Foreclosure", "Closing the outstanding loan before the scheduled maturity, subject to applicable terms."],
          ["Auto-Debit or NACH", "Automated monthly EMI deductions from the designated bank account."],
        ],
      },
      { p: "The availability of repayment options and applicable charges depend on the lender's policies and loan agreement." },
      { p: "Before choosing a repayment tenure, evaluate your monthly income, existing commitments and expected expenses." },
    ],
  },
  {
    id: "get-loan",
    heading: "How to Choose a Suitable Loan",
    blocks: [
      { p: "Before you apply for a loan, the most important step is to understand your financial position." },
      { p: "Consider the following:" },
      {
        steps: [
          ["Assess Your Need", "Check your actual borrowing requirement."],
          ["Review Your Income", "Look at your income and existing EMI commitments."],
          ["Check Your Credit History", "Look for errors or overdue payments."],
          ["Compare Costs", "Compare interest rates and total borrowing costs."],
          ["Read the Fee List", "Understand processing fees and other charges."],
          ["Choose a Tenure", "Pick a repayment tenure that you can manage."],
          ["Prepare Documents", "Keep the required documents ready."],
          ["Review the Offer", "Read the lender's offer and loan agreement carefully before you accept."],
        ],
      },
      { p: "Avoid submitting multiple applications without reviewing eligibility requirements. Multiple credit enquiries may affect your credit profile depending on the circumstances." },
    ],
  },
  {
    id: "near-me",
    heading: "Best Personal Loan Near Me",
    blocks: [
      { p: "Looking for the best personal loan near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
    ],
  },
  {
    id: "faq",
    heading: "Frequently Asked Questions",
    blocks: [{ bullets: faqs }],
  },
  {
    id: "apply",
    heading: "Apply with Indexia Finance",
    blocks: [
      { p: "Your financial requirements deserve a borrowing solution that considers your income, repayment capacity and financial goals." },
      { p: "Start by reviewing your eligibility, estimating your EMI and exploring available options through Indexia Finance." },
      { link: { before: "Start your application or", label: "Check Your Eligibility", to: "/eligibility-calculator", after: "today." } },
      { cta: { label: "Apply Now", note: "Begin your online loan application today." } },
    ],
  },
  {
    id: "important",
    heading: "Important Information",
    blocks: [
      { p: "Indexia Finance facilitates access to potential loan options through participating banks and NBFCs. It does not guarantee loan approval, a specific interest rate, loan amount or disbursement timeline. All applications are subject to the respective lender's eligibility criteria, verification, credit assessment, policies and final approval. Interest rates, fees, charges and repayment terms are determined by the lending institution. Applicants should review the Key Facts Statement and loan agreement before accepting any offer." },
    ],
  },
]);

const PersonalLoanDetail = () => (
  <ShowDetailLayout
    loanName="Personal Loan"
    heroTitle="Personal Loan"
    heroSubtitle="Explore Unsecured Personal Loan Options in India"
    bannerTitle="Find Personal Financing Options That Suit Your Needs"
    seoTitle="Personal Loan in India | Interest Rates & Eligibility"
    seoDescription="Instant best personal loan near me in India with low interest rates, instant online approval, easy eligibility, EMI calculator and quick online application."
    breadcrumb="Personal Loan"
    bannerBg={bannerBg}
    docsHref="/requireddocument/personal-loan"
    applySlug="personal-loan"
    seoPath="/personal-loan/"
    sections={sections}
    faqs={faqs}
  />
);

export default PersonalLoanDetail;
