import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/working-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is working capital finance?", "It is a business financing facility used to meet short-term operational requirements such as inventory purchases, supplier payments, salaries and other eligible business expenses."],
  ["How can I apply for a loan online?", "You can submit your business details and funding requirements through Indexia Finance. Potential lending partners may be identified based on your profile and their lending criteria."],
  ["Who can apply for finance?", "Eligible proprietorships, partnership firms, LLPs, private limited companies, public limited companies, MSMEs, traders, manufacturers and other businesses may explore finance."],
  ["Can a small business get a loan?", "Small businesses may explore funding facilities depending on their operating history, turnover, financial position, credit profile and lender eligibility criteria."],
  ["Can an MSME apply for a loan?", "Yes. Eligible MSMEs may explore Cash Credit, Overdraft, term loans, invoice discounting and other suitable facilities."],
  ["Can a new business get finance?", "Certain lenders may consider new businesses based on promoter experience, capital contribution, business model, projected cash flows and available security. Approval is not guaranteed."],
  ["What is the difference between a Cash Credit and an Overdraft facility?", "Cash Credit is generally structured around an approved funding limit and eligible business current assets. An Overdraft allows withdrawals up to an approved limit under the facility's terms. The exact structure and security requirements vary by lender."],
  ["What is a term loan?", "A term loan is a structured credit facility with an agreed repayment schedule used to meet a defined short-term business funding requirement."],
  ["Can I get a loan against property?", "Some lenders offer secured funding facilities against eligible property. The property must satisfy the lender's legal, valuation and security requirements."],
  ["Can I get funding against stock or inventory?", "Eligible businesses may obtain finance against stock and inventory through facilities such as Cash Credit, subject to lender assessment, stock valuation and security conditions."],
  ["Can I get a loan against receivables?", "Businesses may explore invoice discounting, bill discounting or other receivables financing arrangements against eligible invoices and trade receivables."],
  ["Can traders and wholesalers apply for loans?", "Yes. Eligible traders, wholesalers and distributors may explore financing for inventory purchases, supplier payments and operating requirements."],
  ["Can manufacturers get finance?", "Manufacturers may explore funding facilities for raw materials, stock-in-process, finished goods, supplier payments and other eligible operational requirements."],
  ["Can finance be used for employee salaries?", "Certain funding facilities may be used for eligible salary and operational expenses, subject to the sanctioned purpose and lender conditions."],
  ["What documents are required for a loan?", "Typical documents include KYC, business registration, financial statements, income tax returns, GST records where applicable, bank statements and business-related financial information. Additional security documents may be required."],
  ["How much loan can I get?", "The amount depends on business turnover, operating cycle, inventory, receivables, current liabilities, financial performance and lender-specific appraisal methods."],
  ["What is the interest rate on a loan?", "Interest rates vary by lender, facility type, business profile, credit history, security and applicable pricing policy."],
  ["Is collateral required?", "Some facilities may be secured against inventory, receivables, property or other acceptable security. Certain products may be available without traditional collateral, subject to eligibility and lender policy."],
  ["Can I get a loan with flexible repayment?", "Repayment and drawing conditions depend on the facility. Cash Credit and Overdraft facilities generally provide revolving usage subject to sanctioned limits and renewal conditions, while term loans have agreed repayment schedules."],
  ["Does Indexia Finance provide loans directly?", "No. Indexia Finance facilitates loan enquiries and connects applicants with potential banks and NBFCs. The selected lender makes the final decision on approval, limit, pricing and disbursement."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Working Capital Loan in India",
    blocks: [
      { p: "Every business needs sufficient funds to manage its day-to-day operations. From purchasing raw materials and maintaining inventory to paying suppliers, managing salaries and meeting operational expenses, funding plays an important role in keeping a business running smoothly." },
      { p: "A working capital loan helps businesses manage short-term financial requirements arising from their operating cycle. Whether you operate a small business, manufacturing unit, trading firm, wholesale business or established company, suitable finance can help address temporary cash flow gaps and support business continuity. A working capital facility can bridge the gap between sales and payments." },
      { p: "Indexia Finance facilitates loan enquiries by connecting businesses with potential banks and Non-Banking Financial Companies (NBFCs). Explore financing options based on your business profile, funding requirement and lender eligibility criteria." },
      { cta: { label: "Apply Now", note: "Share your business details to explore funding options." } },
    ],
  },
  {
    id: "what-is",
    heading: "What Is Working Capital Finance?",
    blocks: [
      { p: "Working capital finance refers to credit facilities used by businesses to manage their everyday operational expenses and short-term financial requirements." },
      { p: "Working capital represents the funds required to manage current assets and current liabilities during normal business operations." },
      { p: "For example, a manufacturer may need to purchase raw materials before receiving payment from customers. Similarly, a trader may need funds to purchase inventory while waiting for outstanding invoices to be settled." },
      { p: "Operating cycle:" },
      {
        steps: [
          ["Purchase Stock", "Buy raw materials or inventory for business operations."],
          ["Sell Products", "Convert stock into sales or completed orders."],
          ["Collect Payment", "Receive payment from customers after the credit period."],
        ],
      },
      { p: "Working capital finance may help businesses manage:" },
      {
        bullets: [
          "Raw material and inventory purchases.",
          "Supplier and vendor payments.",
          "Salaries and employee expenses.",
          "Rent, utilities and other operational costs.",
          "Outstanding customer receivables.",
          "Seasonal business requirements.",
          "Short-term cash flow gaps.",
          "Business orders and supply commitments.",
        ],
      },
      { p: "The suitable financing structure depends on the business's operating cycle, financial position, turnover, credit history and lender policies." },
    ],
  },
  {
    id: "types",
    heading: "Types of Working Capital Finance",
    blocks: [
      { p: "Working capital requirements differ from one business to another. Banks and NBFCs offer different facilities depending on the nature and duration of the requirement." },
      {
        cards: [
          ["Cash Credit (CC)", "A revolving limit for stock, raw materials and eligible receivables. Interest is charged on the amount used."],
          ["Overdraft (OD)", "Short-term liquidity support up to an approved limit, used for temporary cash flow needs."],
          ["Working Capital Term Loan", "A fixed funding amount with an agreed repayment schedule for a defined business need."],
          ["Invoice Discounting", "Funding against eligible unpaid invoices and receivables."],
          ["Bill Discounting", "Funds against eligible bills or trade instruments before their maturity date."],
          ["Inventory and Stock Finance", "Funding against eligible stock or inventory, subject to the lender's assessment."],
          ["Supply Chain Finance", "Support for eligible buyer-supplier transactions, based on approved invoices or purchase orders."],
        ],
      },
      { p: "The lender assesses the business cycle, financial position and security before approving a facility." },
    ],
  },
  {
    id: "businesses",
    heading: "Working Capital for Different Businesses",
    blocks: [
      { p: "Working capital needs differ by industry and business model. Funding is assessed on the operating cycle, cash flow and repayment capacity." },
      {
        cards: [
          ["Small Businesses", "Manage daily expenses, inventory, supplier payments and seasonal demand."],
          ["MSMEs", "Fund raw materials, stock, receivables and short-term order fulfilment."],
          ["Manufacturers", "Fund raw materials, production, stock-in-process and finished goods."],
          ["Traders", "Manage wholesale purchases, stock and supplier payment deadlines."],
          ["Wholesalers and Distributors", "Bridge the gap between supplier payments and customer collections."],
          ["Retailers", "Maintain product availability and manage seasonal demand."],
        ],
      },
      { p: "New and growing businesses may also apply, subject to their operating history and the lender's policy. MSME registration does not guarantee a credit limit or interest rate." },
    ],
  },
  {
    id: "constitution",
    heading: "Working Capital Finance Based on Business Constitution",
    blocks: [
      { p: "Eligible businesses may explore finance based on their legal constitution and financial profile." },
      { p: "Proprietorship firm: sole proprietors may explore funding facilities for eligible business expenses, inventory purchases, supplier payments and operating requirements. This is also called a loan for a proprietorship firm. Owners can also apply as self-employed applicants." },
      { p: "Partnership firm: partnership businesses may explore working capital options based on business performance, partner profiles, financial statements and lender policies." },
      { p: "Limited Liability Partnership (LLP): LLPs may apply for suitable funding facilities based on their operating history, financial performance, borrowing authority and lender eligibility." },
      { p: "Private limited company: a private limited company can explore cash credit, overdraft, term loans, invoice financing and other eligible business credit facilities." },
      { p: "Public limited company: established companies may require finance for inventory, trade receivables, supplier payments and large-scale operating cycles. Financing may be structured according to the company's banking arrangements and credit requirements." },
      { p: "Existing businesses and companies can also explore options based on the firm's operating history and financial profile." },
    ],
  },
  {
    id: "against-property",
    heading: "Working Capital Loan Against Property",
    blocks: [
      { p: "Some businesses may explore secured finance by offering eligible property as collateral. A loan against property may be considered when the borrower requires funding for business operations and can provide acceptable security." },
      { p: "Lenders may evaluate:" },
      {
        bullets: [
          "Ownership and legal status of the property.",
          "Property location and market value.",
          "Existing mortgage or outstanding loans.",
          "Business financial performance.",
          "Working capital requirement.",
          "Borrower's credit history.",
          "Repayment capacity and lender-specific conditions.",
        ],
      },
      { p: "A loan against property and a working capital facility are not the same product. Property may serve as security for an eligible business credit facility, but the loan structure and permitted end use must be confirmed with the lender." },
      { link: { before: "See our", label: "Loan Against Property", to: "/loan-against-property", after: "page for property-backed funding." } },
    ],
  },
  {
    id: "receivables",
    heading: "Working Capital Loan Against Receivables",
    blocks: [
      { p: "Businesses that sell products or services on credit may have substantial funds tied up in unpaid invoices." },
      { p: "Receivables financing may help eligible businesses access funds against approved invoices or trade receivables. A loan against receivables can be explored through invoice discounting, bill discounting or similar arrangements." },
      { p: "The financing institution may examine:" },
      {
        bullets: [
          "Outstanding invoice value.",
          "Buyer or debtor creditworthiness.",
          "Invoice authenticity.",
          "Payment terms and due dates.",
          "Historical collection record.",
          "Dispute or deduction history.",
          "Applicable assignment or security arrangements.",
        ],
      },
      { p: "The amount available for financing depends on the eligibility of the receivables and the lender's assessment." },
    ],
  },
  {
    id: "inventory",
    heading: "Working Capital Loan for Inventory Purchase",
    blocks: [
      { p: "Inventory is an important part of the operating cycle for manufacturers, retailers, traders and distributors." },
      { p: "Working capital finance may be explored for:" },
      {
        bullets: [
          "Raw material purchases.",
          "Components and spare parts.",
          "Stock-in-process.",
          "Finished goods.",
          "Seasonal inventory.",
          "Wholesale and retail stock replenishment.",
        ],
      },
      { p: "Depending on the facility, lenders may require stock statements, inventory records, insurance, inspection or a charge over eligible current assets. A loan against stock is another name for this facility." },
    ],
  },
  {
    id: "salaries",
    heading: "Working Capital for Salaries and Operational Expenses",
    blocks: [
      { p: "Businesses may experience temporary cash flow gaps while meeting regular operating expenses." },
      { p: "Depending on the lender's product and permitted end use, a facility for salary and operational expenses may be considered for eligible costs such as:" },
      {
        bullets: [
          "Employee salaries and wages.",
          "Rent and utilities.",
          "Supplier and vendor payments.",
          "Transportation and logistics.",
          "Packaging and distribution.",
          "Routine operational expenses.",
        ],
      },
      { p: "The borrower must use the funds in accordance with the sanctioned facility's terms and conditions. A facility with flexible repayment may suit businesses whose cash cycle changes during the year." },
    ],
  },
  {
    id: "eligibility",
    heading: "Eligibility Criteria",
    blocks: [
      { p: "Working capital loan eligibility depends on the business's operating performance, financial position, credit history and actual funding requirements." },
      { p: "Banks and NBFCs may consider the following factors." },
      { p: "Business Eligibility:" },
      {
        bullets: [
          "Proprietorship firms.",
          "Partnership firms.",
          "Limited Liability Partnerships.",
          "Private limited companies.",
          "Public limited companies.",
          "Eligible MSMEs.",
          "Traders, wholesalers and distributors.",
          "Manufacturing and service businesses.",
        ],
      },
      { p: "Financial Eligibility:" },
      {
        bullets: [
          "Business turnover and revenue trends.",
          "Profitability and operating margins.",
          "Existing borrowing and outstanding liabilities.",
          "Bank account transactions.",
          "GST returns and tax filings, where applicable.",
          "Financial statements and income tax returns.",
          "Credit history and repayment record.",
        ],
      },
      { p: "Funding Requirement:" },
      {
        bullets: [
          "Nature of the business activity.",
          "Inventory holding period.",
          "Customer credit period.",
          "Supplier payment cycle.",
          "Seasonal fluctuations.",
          "Existing funding limits.",
          "Projected sales and operating requirements.",
          "Actual cash flow gap.",
        ],
      },
      { p: "A lender may also examine the borrower's current assets, current liabilities, drawing power, collateral and other financial parameters." },
      { p: "Meeting the indicative criteria does not guarantee loan approval or a specific funding limit." },
      { link: { before: "Check indicative eligibility with our", label: "Funding Eligibility Calculator", to: "/eligibility-calculator/working-capital", after: "before you apply." } },
      { cta: { label: "Apply Now", note: "Share your business profile to start your funding enquiry." } },
    ],
  },
  {
    id: "interest-rate",
    heading: "Interest Rate on Working Capital Loans",
    blocks: [
      { p: "Working capital loan interest rates vary according to the lender, type of facility and applicant's financial profile." },
      { p: "The applicable rate may depend on:" },
      {
        bullets: [
          "Business turnover and profitability.",
          "Credit history and repayment record.",
          "Existing borrowing and liabilities.",
          "Nature of the business.",
          "Loan or credit limit requested.",
          "Security and collateral offered.",
          "Facility type, such as CC, OD or WCTL.",
          "Business cash flow and operating cycle.",
          "Lender's internal pricing policy.",
        ],
      },
      { p: "Interest calculation may also differ between facilities. For example, interest on a Cash Credit or Overdraft facility is generally linked to the amount utilised, subject to the sanctioned terms. A term loan follows its agreed repayment and interest structure." },
      { p: "Applicants should compare the interest rate, processing fees, renewal charges, drawing conditions, security requirements and other applicable costs before accepting an offer." },
      { p: "Indexia Finance facilitates enquiries for available finance options. The final interest rate and terms are determined by the respective bank or NBFC." },
    ],
  },
  {
    id: "loan-amount",
    heading: "How Much Working Capital Can You Get?",
    blocks: [
      { p: "The funding limit is determined after assessing the business's genuine short-term funding requirements and repayment capacity." },
      { p: "The lender may examine:" },
      {
        bullets: [
          "Estimated annual turnover.",
          "Monthly sales and operating expenses.",
          "Inventory requirements.",
          "Outstanding trade receivables.",
          "Supplier credit and other current liabilities.",
          "Business operating cycle.",
          "Existing funding facilities.",
          "Promoter contribution and financial position.",
        ],
      },
      { p: "Understanding the Funding Requirement:" },
      { p: "A simplified way to understand the net funding position is:" },
      { p: "Net Funding = Current Assets − Current Liabilities" },
      { p: "Current assets may include eligible inventory, trade receivables and cash or bank balances. Current liabilities may include trade payables and other short-term obligations." },
      { p: "This calculation helps understand the business's short-term financial position. It is not, by itself, a formula for the sanctioned loan amount." },
      { p: "Banks may use turnover-based assessment, cash budget methods, projected financial statements, operating cycle analysis or other appraisal approaches depending on the borrower and facility." },
    ],
  },
  documentsSection({
    to: "/requireddocument/working-capital",
    label: "working capital documents",
    covers: "KYC, business and financial papers",
  }),
  {
    id: "process",
    heading: "How to Apply Online",
    blocks: [
      { p: "You can apply online through Indexia Finance to explore potential working capital options." },
      { p: "Some lenders offer faster digital processing, but instant approval or disbursement is not guaranteed." },
      { p: "With Indexia Finance, applicants can explore the following process:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your full name, date of birth, PAN, email, mobile number, continent and country. Verify your email and mobile number with the one-time passwords (OTPs) sent to them, complete the security check and click Continue. If your mobile number is already registered with us, the pop-up switches to Log In automatically."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number to open the application form. You can resend the OTP if you did not get it."],
          ["Fill the Working Capital Application Form", "Enter your required loan amount and tenure. Add your collateral property market value, age, pincode, state and city. Then add your employment and income details: company name, company type, monthly net salary and salary bank, or business turnover, net income, business location and transaction banks. Add your co-applicant details, residence details and existing EMIs, loan amount, banks and loan types."],
          ["Review Your Details", "Click Proceed to open the Final Review window. Check every detail, edit any section that is not locked, accept the Terms of Use and Privacy Policy and complete the security check. Then click Confirm & Proceed."],
          ["Enter Your Credit Score", "The application details are saved for 24 hours. Enter your credit score (between 300 and 900) to complete the form. You can enter the score only once, so check it carefully. Do not close the window while we check your eligibility."],
          ["Check Your Eligibility Result", "After analysis, you see if you are eligible. If you are eligible, our team completes the due-diligence process in 2 to 3 working days. Our team contacts you on your registered mobile number or email. If you are not eligible, the screen tells you when you can apply again."],
          ["Track Your Application", "Go to My Applications and verify with an OTP sent to your registered mobile number. You can see your live application status, the timeline and the details you submitted. Keep your KYC, business, financial and collateral property documents ready for verification."],
        ],
      },
    ],
  },
  {
    id: "assistance",
    heading: "How Indexia Finance Helps",
    blocks: [
      { p: "Choosing a suitable funding facility requires understanding the business's cash flow, operating cycle and funding requirements." },
      { p: "Indexia Finance facilitates loan enquiries by connecting eligible applicants with potential banks and NBFCs. Our team explains offers and helps you understand the options." },
      { p: "Our assistance may include:" },
      {
        bullets: [
          "Understanding your business and funding requirements.",
          "Exploring suitable funding facility categories.",
          "Facilitating connections with potential lending partners.",
          "Helping you understand the documentation process.",
          "Coordinating application-related communication.",
          "Assisting you in exploring available financing options.",
        ],
      },
      { p: "Where applicable, our team coordinates as an agent or DSA, subject to the relevant lender agreement and authorisation." },
      { p: "Indexia Finance is a loan facilitation platform and does not independently sanction or disburse loans. All credit decisions, interest rates, limits, security requirements, eligibility assessments and disbursement conditions are determined by the respective lender." },
      { link: { before: "For other business funding needs, see our", label: "Business Loan", to: "/business-loan", after: "page." } },
      { link: { before: "For a defined capital project, see our", label: "Project Loan", to: "/project-loan", after: "page." } },
      { link: { before: "For funding against rental income, see our", label: "Lease Rental Discounting", to: "/lease-rental", after: "page." } },
      { cta: { label: "Apply Now", note: "Start your online enquiry today." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best working capital loan near me",
    blocks: [
      { p: "Looking for the best working capital loan near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
    ],
  },
  {
    id: "faq",
    heading: "Frequently Asked Questions",
    blocks: [{ bullets: faqs }],
  },
  {
    id: "disclaimer",
    heading: "Disclaimer",
    blocks: [
      { p: "Indexia Finance is a loan facilitation platform and is not a bank or NBFC. Working capital finance availability, eligibility, interest rates, loan limits, tenure, security requirements, processing charges, approval and disbursement are subject to the respective lender's policies, due diligence and final decision. Submission of an enquiry does not guarantee loan approval or funding." },
    ],
  },
]);

const WorkingCapitalDetail = () => (
  <ShowDetailLayout
    loanName="Working Capital Loan"
    heroTitle="Working Capital Loan"
    heroSubtitle="Explore Financing to Manage Your Business Operations and Cash Flow"
    bannerTitle="Keep Your Business Operations Running Smoothly"
    seoTitle="Working Capital Loan in India | MSME Business Finance"
    seoDescription="Online best working capital loan near me for small businesses, MSMEs, companies, traders, manufacturers, retailers and self-employed business owners."
    breadcrumb="Working Capital Loan"
    bannerBg={bannerBg}
    docsHref="/requireddocument/working-capital"
    applySlug="working-capital"
    seoPath="/working-capital/"
    sections={sections}
    faqs={faqs}
  />
);

export default WorkingCapitalDetail;
