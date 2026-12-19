import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/business-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is a business loan?", "It is a financial facility offered by banks and NBFCs to eligible businesses for working capital, operational expenses, machinery purchases, expansion and other business requirements."],
  ["Who can apply?", "Eligible proprietors, partnership firms, companies, LLPs, self-employed individuals and MSMEs may apply, depending on the lender's requirements and the selected financing product."],
  ["Can I get a loan without collateral?", "Yes, eligible applicants may explore unsecured options. Certain MSME lending provisions also provide collateral-free credit subject to applicable RBI directions and lender requirements."],
  ["How much can I get?", "The eligible loan amount depends on business turnover, profitability, cash flow, credit history, existing liabilities, collateral availability and the lender's policies."],
  ["Can a new business apply?", "Some lenders and schemes consider newer businesses, while others require a minimum operating history. Eligibility depends on the selected product and lender."],
  ["Is a CIBIL score mandatory?", "Lenders commonly evaluate credit history and repayment records. The specific credit assessment requirements differ between institutions and loan products."],
  ["Can I apply with a low credit score?", "Some lenders may consider applications with different credit profiles. However, a low score or past defaults can affect eligibility, interest rates and the sanctioned amount."],
  ["What documents are required?", "Common documents include PAN, acceptable KYC proof, business registration details, bank statements, ITR, financial statements and GST records, where applicable. Additional documents depend on the lender."],
  ["What is the difference between a secured and unsecured loan?", "A secured loan involves providing acceptable collateral, whereas an unsecured loan generally does not require collateral. Their interest rates, limits and conditions may differ."],
  ["Can traders and shop owners apply for MSME loans?", "Eligible traders and shop owners can explore MSME financing. Retail and wholesale trade are recognised for specified MSME registration and priority-sector lending purposes, subject to applicable conditions."],
  ["How long does approval take?", "The processing time varies by lender and depends on document verification, financial assessment, credit checks and internal approval procedures."],
  ["Can I apply online?", "Yes. Many banks and NBFCs provide digital application facilities. Applicants can submit their details and supporting documents online, subject to the lender's process."],
  ["What is the difference between a term loan and a working capital loan?", "A term loan may be used for different financing requirements, including expansion and equipment purchases. A working capital loan is specifically intended to support short-term operational cash flow requirements."],
  ["What is the repayment tenure?", "The repayment tenure depends on the loan product, lender, loan amount and financial profile. Short-term and longer-term facilities may have different repayment structures."],
  ["Does Indexia Finance directly sanction loans?", "No. Indexia Finance facilitates loan applications and connects applicants with participating banks and NBFCs. The respective lending institution independently evaluates the application and makes the final decision."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Business Loan in India",
    blocks: [
      { p: "Every business needs financial resources to operate, manage expenses and explore new growth opportunities. Whether you are running a small shop, managing a manufacturing unit, operating a trading business or expanding an established enterprise, the right financing facility can help you meet your financial requirements." },
      { p: "Indexia Finance helps business owners, entrepreneurs, traders, manufacturers and self-employed individuals explore potential financing options from participating banks and NBFCs." },
      { p: "From MSME finance to working capital and expansion funding, our platform helps you understand available lending options based on your business profile, financial records and funding requirements." },
      { p: "Looking for business funding in India? Start by exploring your eligibility and understanding the financing options available for your business." },
      { link: { before: "Check indicative eligibility with our", label: "Eligibility Calculator", to: "/eligibility-calculator/business-loan", after: "before you apply." } },
      { link: { before: "Estimate repayments with our", label: "EMI Calculator", to: "/emi-calculator", after: "to compare loan amounts and tenures." } },
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Business Loan?",
    blocks: [
      { p: "It is a financial facility offered by banks and Non-Banking Financial Companies (NBFCs) to meet the funding requirements of businesses and eligible self-employed individuals." },
      { p: "Unlike personal borrowing, business financing is generally evaluated using business income, turnover, profitability, banking transactions, existing liabilities and the purpose of funding." },
      { p: "The facility can help businesses arrange funds for:" },
      {
        bullets: [
          "Managing day-to-day operational expenses.",
          "Purchasing raw materials and inventory.",
          "Expanding existing business operations.",
          "Purchasing machinery and equipment.",
          "Opening new branches or business locations.",
          "Managing supplier and vendor payments.",
          "Meeting seasonal cash flow requirements.",
          "Renovating or upgrading business premises.",
          "Supporting eligible commercial activities.",
        ],
      },
      { p: "The type of loan, amount, interest rate, tenure and security requirements depend on the lender and the applicant's financial profile." },
    ],
  },
  {
    id: "services",
    heading: "Services by Indexia Finance",
    blocks: [
      { p: "Finding suitable financing for a business can involve comparing multiple lenders, understanding eligibility requirements and preparing financial documents." },
      { p: "Indexia Finance provides business finance assistance to help applicants explore potential lending options through participating banks and NBFCs." },
      { p: "Our services include:" },
      {
        bullets: [
          "Understanding your business funding requirements.",
          "Reviewing business turnover and financial information.",
          "Assessing indicative borrowing eligibility.",
          "Exploring suitable secured and unsecured financing options.",
          "Providing information about applicable interest rates and charges.",
          "Assisting with application documentation.",
          "Coordinating with relevant lending partners during the application process.",
        ],
      },
      { p: "Whether you need small business finance, MSME funding or a commercial facility, Indexia Finance helps you explore available options based on your requirements." },
      { p: "Indexia Finance facilitates loan applications and referrals. The concerned bank or NBFC independently evaluates each application and makes the final lending decision." },
    ],
  },
  {
    id: "types",
    heading: "Types of Financing Facilities",
    blocks: [
      { p: "Different businesses have different financial requirements. Choosing the appropriate financing facility depends on the purpose, amount, repayment capacity and nature of the business." },
    ],
  },
  {
    id: "unsecured",
    heading: "Unsecured and Collateral-Free Loans",
    blocks: [
      { p: "An unsecured loan generally does not require the borrower to pledge property or other assets as collateral." },
      { p: "It may suit eligible businesses that need funds for inventory, operational expenses, marketing, supplier payments or business development." },
      { p: "Lenders may evaluate:" },
      {
        bullets: [
          "Business turnover and profitability.",
          "Banking transactions.",
          "Business vintage.",
          "Credit score and repayment history.",
          "Existing loan obligations.",
          "Financial statements and ITR records.",
        ],
      },
      { p: "Collateral-free finance may also be available through applicable MSME schemes. For eligible Micro and Small Enterprises, banks are subject to RBI's collateral-free lending directions. Under the February 2026 amendment, banks must not accept collateral security for MSE loans up to ₹20 lakh, effective for loans sanctioned or renewed from 1 April 2026, subject to the conditions in those directions." },
      { p: "Not every facility is automatically collateral-free. Check the eligibility and scheme conditions with the lender." },
    ],
  },
  {
    id: "secured",
    heading: "Secured Loans",
    blocks: [
      { p: "A secured loan requires the borrower to provide eligible collateral or security, depending on the facility and lender's policies." },
      { p: "Possible collateral may include:" },
      {
        bullets: [
          "Commercial or residential property.",
          "Eligible land and buildings.",
          "Other accepted assets.",
          "Receivables or other security structures, where permitted.",
        ],
      },
      { p: "The lender evaluates the asset, ownership, valuation and repayment capacity before deciding the terms." },
    ],
  },
  {
    id: "working-capital",
    heading: "Working Capital Loan",
    blocks: [
      { p: "A working capital loan helps businesses manage short-term operational requirements and maintain regular business activities." },
      { p: "It can be used for:" },
      {
        bullets: [
          "Purchasing inventory and raw materials.",
          "Paying suppliers and vendors.",
          "Managing receivables and payment cycles.",
          "Meeting salary and operating expenses.",
          "Managing seasonal fluctuations in demand.",
        ],
      },
      { p: "Working capital requirements are assessed based on the business cycle, turnover, operational expenses and financial position." },
    ],
  },
  {
    id: "expansion",
    heading: "Expansion Loan",
    blocks: [
      { p: "A business expansion loan may help established businesses finance growth-related activities, including:" },
      {
        bullets: [
          "Opening additional branches.",
          "Expanding production capacity.",
          "Purchasing machinery.",
          "Increasing inventory.",
          "Entering new markets.",
          "Upgrading business infrastructure.",
        ],
      },
      { p: "The lender may evaluate projected cash flows, business performance, profitability and the proposed use of funds." },
    ],
  },
  {
    id: "commercial",
    heading: "Commercial Finance",
    blocks: [
      { p: "Commercial finance can support eligible commercial requirements, including infrastructure improvements, equipment purchases, commercial property-related requirements and other business investments." },
      { p: "The loan structure, collateral requirements and repayment conditions depend on the purpose and lending institution." },
    ],
  },
  {
    id: "short-term",
    heading: "Short-Term Loans",
    blocks: [
      { p: "Short-term facilities are designed for eligible businesses requiring funds for relatively short repayment periods." },
      { p: "They may be considered for temporary working capital requirements, inventory purchases, seasonal business expenses or urgent operational needs." },
      { p: "Before selecting a short-term facility, compare its repayment schedule, interest cost and other charges with the expected cash flow of your business." },
    ],
  },
  {
    id: "msme",
    heading: "MSME Loans for Micro, Small and Medium Enterprises",
    blocks: [
      { p: "An MSME Loan is a financing facility offered to eligible micro, small and medium enterprises to support their operational, financial and expansion requirements." },
      { p: "An MSME loan may be used for working capital, machinery, equipment, inventory, business expansion and other eligible business activities." },
      { p: "MSME financing can be available through different products offered by banks, NBFCs and applicable government-supported schemes." },
    ],
  },
  {
    id: "msme-eligibility",
    heading: "MSME Loan Eligibility",
    blocks: [
      { p: "The eligibility of an MSME loan application may depend on:" },
      {
        bullets: [
          "Udyam Registration, where applicable.",
          "Nature of business activity.",
          "Business vintage and continuity.",
          "Annual turnover.",
          "Profitability and financial performance.",
          "Banking transactions.",
          "Existing financial liabilities.",
          "Credit history.",
          "Proposed loan amount and purpose.",
        ],
      },
      { p: "MSME classification, scheme eligibility and lender-specific credit requirements should be evaluated separately." },
    ],
  },
  {
    id: "eligibility",
    heading: "Who Can Apply?",
    blocks: [
      { p: "Eligibility varies across banks, NBFCs and financing products. Lenders assess the applicant's business profile and financial position before deciding whether to extend credit." },
      { p: "Common eligibility considerations include:" },
      {
        bullets: [
          "Applicant's age and legal capacity.",
          "Business constitution and ownership.",
          "Business operating history.",
          "Annual turnover and profitability.",
          "Banking and cash flow records.",
          "Income Tax Returns.",
          "Existing loans and repayment obligations.",
          "Credit score and repayment history.",
          "Business purpose and requested loan amount.",
        ],
      },
    ],
  },
  {
    id: "small-business",
    heading: "For Small Businesses",
    blocks: [
      { p: "Small business owners can use this facility to help manage everyday operations, purchase inventory, upgrade equipment or finance expansion plans." },
      { p: "Small businesses may include local shops, service providers, distributors, wholesalers, retailers and other eligible enterprises." },
      { p: "Lenders may evaluate business turnover, income, banking transactions and financial stability before offering a suitable financing facility." },
    ],
  },
  {
    id: "traders",
    heading: "For Traders",
    blocks: [
      { p: "Traders, wholesalers and distributors can use this facility to manage inventory purchases, supplier payments and operational cash flow." },
      { p: "Lenders may evaluate sales and purchase records, GST returns, bank statements, turnover and existing liabilities." },
    ],
  },
  {
    id: "manufacturers",
    heading: "For Manufacturers",
    blocks: [
      { p: "Manufacturers can use this facility to finance raw materials, machinery, equipment, production capacity and operational requirements." },
      { p: "Lenders may assess production capacity, business turnover, financial statements, existing machinery and proposed investment." },
    ],
  },
  {
    id: "self-employed",
    heading: "For Self-Employed Applicants",
    blocks: [
      { p: "Self-employed applicants may be considered based on business income, financial records, professional activity and repayment capacity." },
      { p: "Self-employed applicants may include:" },
      {
        bullets: [
          "Independent business owners.",
          "Proprietors.",
          "Consultants and freelancers operating eligible businesses.",
          "Professionals.",
          "Partnership firms.",
          "Other eligible self-employed entities.",
        ],
      },
    ],
  },
  {
    id: "firms",
    heading: "Proprietorship and Partnership Firms",
    blocks: [
      { p: "Proprietorship firms may be assessed using the proprietor's KYC, business proof, income tax records, banking transactions and business financial statements. The lender may also check the proprietor's credit history and existing commitments." },
      { p: "Partnership firms may need to provide the partnership deed, firm PAN, financial statements, business registration documents and KYC of the relevant partners. The lender may assess turnover, profitability, partner details, existing obligations and repayment capacity." },
    ],
  },
  {
    id: "interest-rate",
    heading: "What Determines the Interest Rate?",
    blocks: [
      { p: "The interest rate represents the cost of borrowing funds from a bank or NBFC." },
      { p: "Interest rates vary depending on the loan type, lender, applicant's credit profile, business financial performance and whether collateral is offered." },
      { p: "Factors affecting the interest rate:" },
      {
        steps: [
          ["Credit Score", "The credit history of the business and relevant applicants may influence the lender's risk assessment."],
          ["Business Turnover", "Consistent revenue and healthy business performance may support the credit evaluation."],
          ["Profitability", "Business earnings and cash flow help lenders assess repayment capacity."],
          ["Business Vintage", "The operating history of the enterprise may influence eligibility."],
          ["Existing Liabilities", "Current loans and repayment obligations affect financial assessment."],
          ["Collateral", "Secured and unsecured facilities may have different pricing structures."],
          ["Loan Tenure", "The selected repayment period may affect the overall borrowing cost."],
        ],
      },
    ],
  },
  {
    id: "choose",
    heading: "How to Choose a Financing Facility",
    blocks: [
      { p: "Understanding how to choose a financing facility is essential before accepting any financing offer." },
      { p: "Consider these factors:" },
      {
        steps: [
          ["Identify the Purpose", "Know the actual purpose of borrowing."],
          ["Estimate the Funds", "Estimate the funds required by your business."],
          ["Review Cash Flow", "Review your monthly cash flow and repayment capacity."],
          ["Compare Options", "Compare secured and unsecured financing options."],
          ["Check Costs", "Evaluate interest rates and processing charges."],
          ["Check Tenure", "Check the repayment tenure and EMI structure."],
          ["Review Security", "Review collateral and guarantee requirements."],
          ["Understand Conditions", "Understand the lender's documentation and approval conditions."],
          ["Read the Agreement", "Read the loan agreement and Key Facts Statement, where applicable."],
        ],
      },
      { p: "The most suitable financing option is one that addresses your business requirement without placing unnecessary pressure on your cash flow." },
    ],
  },
  documentsSection({
    id: "requirements",
    to: "/requireddocument/business-loan",
    label: "business loan documents",
    covers: "KYC, income, business registration and financial papers",
  }),
  {
    id: "emi",
    heading: "EMI Calculator",
    blocks: [
      { p: "Before choosing a financing facility, calculate the estimated monthly repayment using an EMI calculator." },
      { p: "The calculator helps you understand how the loan amount, interest rate and repayment tenure affect your monthly EMI." },
      { p: "How EMI Is Calculated:" },
      { p: "The EMI for a reducing-balance loan can be estimated using:" },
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
      { p: "Suppose your business requires a loan of ₹10,00,000." },
      {
        bullets: [
          "Loan Amount: ₹10,00,000.",
          "Illustrative Annual Interest Rate: 12%.",
          "Repayment Tenure: 5 years.",
          "Estimated Monthly EMI: ₹22,244.",
          "Estimated Total Repayment: ₹13,34,640.",
          "Estimated Total Interest: ₹3,34,640.",
        ],
      },
      { p: "These figures are illustrative and rounded. Actual repayments depend on the lender's interest calculation method, loan structure, applicable charges and final terms." },
      { link: { before: "Use the Indexia Finance", label: "EMI Calculator", to: "/emi-calculator", after: "to explore different loan amounts, interest rates and repayment periods before making a borrowing decision." } },
    ],
  },
  {
    id: "online-apply",
    heading: "How to Apply Online",
    blocks: [
      { p: "If you are planning to apply online, preparing your business and financial details in advance can make the application process easier." },
      { p: "No online application can guarantee instant approval or disbursement. Processing time depends on the lender." },
      { p: "With Indexia Finance, applicants can explore the following process:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your full name, date of birth, PAN, email, mobile number, continent and country. Verify your email and mobile number with the one-time passwords (OTPs) sent to them, complete the security check and click Continue. If your mobile number is already registered with us, the pop-up switches to LogIn automatically."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number to open the application form. You can resend the OTP if you did not get it."],
          ["Fill the Business Loan Application Form", "Enter your required loan amount and tenure. Add your employment type, company full name, company type, date of business establishment, GST number, company PAN, business state, city and pincode, business place status and transaction bank name or names. Add last year turnover and net income, and turnover and net income from two years ago. Then add your residence details and existing EMIs, loan amount, banks and loan types."],
          ["Review Your Details", "Click Proceed to open the Final Review window. Check every detail, edit any section that is not locked, accept the Terms of Use and Privacy Policy and complete the security check. Then click Confirm & Proceed."],
          ["Enter Your Credit Score", "The application details are saved for 24 hours. Enter your credit score (between 300 and 900) to complete the form. You can enter the score only once, so check it carefully. Do not close the window while we check your eligibility."],
          ["Check Your Eligibility Result", "After analysis, you see if you are eligible. If you are eligible, our team completes the due-diligence process in 2 to 3 working days. Our team contacts you on your registered mobile number or email. If you are not eligible, the screen tells you when you can apply again."],
          ["Track Your Application", "Go to My Applications and verify with an OTP sent to your registered mobile number. You can see your live application status, the timeline and the details you submitted. Keep your KYC, business, financial and bank statements ready for verification."],
        ],
      },
    ],
  },
  {
    id: "bad-credit",
    heading: "Can I Apply With Bad Credit?",
    blocks: [
      { p: "Businesses with an unfavourable credit history may find it more difficult to obtain financing. However, eligibility depends on the lender, the nature of the credit issue and the overall financial position of the business." },
      { p: "When exploring bad credit business financing, consider the following:" },
      {
        bullets: [
          "Review your business and personal credit reports.",
          "Identify overdue payments or outstanding liabilities.",
          "Check for inaccuracies in credit bureau records.",
          "Prepare updated financial statements and bank records.",
          "Demonstrate business cash flow and repayment capacity.",
          "Explore suitable financing products based on your profile.",
        ],
      },
      { p: "A poor credit score may result in higher borrowing costs, stricter eligibility conditions, a lower sanctioned amount or rejection." },
      { p: "No lender can be assumed to approve an application simply because it is submitted through an online platform." },
    ],
  },
  {
    id: "emergency",
    heading: "Business Funding for Urgent Needs",
    blocks: [
      { p: "Emergency financing may help eligible enterprises address unexpected financial requirements that could affect their regular operations." },
      { p: "These requirements may include:" },
      {
        bullets: [
          "Urgent inventory purchases.",
          "Unexpected equipment repairs.",
          "Supplier payment obligations.",
          "Temporary working capital shortages.",
          "Unexpected operational expenses.",
        ],
      },
      { p: "Before selecting a facility, evaluate the urgency of the requirement, expected business cash flow and ability to meet repayment obligations." },
      { p: "Choose a financing option that addresses the immediate need without creating an unsustainable repayment burden." },
    ],
  },
  {
    id: "near-me",
    heading: "Best business loan near me",
    blocks: [
      { p: "Looking for the best business loan near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
    ],
  },
  {
    id: "faq",
    heading: "Frequently Asked Questions",
    blocks: [{ bullets: faqs }],
  },
  {
    id: "explore",
    heading: "Explore Financing Options with Indexia Finance",
    blocks: [
      { p: "Your business deserves financing decisions based on its actual requirements, financial position and future plans." },
      { p: "Whether you need working capital, an MSME loan, a small business facility or funds for expansion, Indexia Finance can help you explore potential lending options." },
      { p: "Apply Online – Start Exploring Your Options Today." },
      { link: { before: "Start your application or", label: "Check Your Eligibility", to: "/eligibility-calculator/business-loan", after: "today." } },
      { cta: { label: "Apply Now", note: "Begin your online application today." } },
    ],
  },
  {
    id: "important",
    heading: "Important Information",
    blocks: [
      { p: "Indexia Finance is a loan facilitation and referral platform, not a bank or NBFC. It helps applicants explore potential financing options through participating lending institutions. Loan approval, sanctioned amount, interest rate, collateral requirements, processing charges and disbursement are determined solely by the concerned bank or NBFC. All applications are subject to lender-specific eligibility criteria, verification, credit assessment and final approval. Applicants should carefully review the applicable Key Facts Statement, fee schedule and loan agreement before accepting any loan offer." },
    ],
  },
]);

const BusinessLoanDetail = () => (
  <ShowDetailLayout
    loanName="Business Loan"
    heroTitle="Business Loan"
    heroSubtitle="Explore Business Financing Options for Your Growth"
    bannerTitle="Find the Right Funding for Your Business"
    seoTitle="Business Loan in India | MSME & Business Finance"
    seoDescription="Unsecured best business loan near me in India with low interest rates, instant online approval, MSME loans, easy eligibility, low EMI and no collateral."
    breadcrumb="Business Loan"
    bannerBg={bannerBg}
    docsHref="/requireddocument/business-loan"
    applySlug="business-loan"
    seoPath="/business-loan/"
    sections={sections}
    faqs={faqs}
  />
);

export default BusinessLoanDetail;
