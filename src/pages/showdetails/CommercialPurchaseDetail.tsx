import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/commercial-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is a commercial property purchase loan?", "It is a financing facility used to purchase eligible commercial properties such as offices, shops, showrooms, warehouses and other business premises."],
  ["Who can apply for a commercial property purchase loan?", "Depending on lender policies, salaried individuals, self-employed professionals, business owners, proprietorship firms, partnerships, LLPs and companies may apply."],
  ["Can a salaried person purchase commercial property through a loan?", "Some lenders offer commercial property purchase financing to eligible salaried applicants. Approval depends on income, repayment capacity, credit profile, property eligibility and lender policy."],
  ["Can I get a loan to purchase an office space?", "Eligible applicants may explore commercial property financing for purchasing office spaces, subject to the property's legal status, permitted usage and lender requirements."],
  ["Can I get a commercial property loan for purchasing a shop?", "Yes, eligible retail shops and commercial units may be considered by lenders. The property and applicant must meet the lender's requirements."],
  ["Can a business purchase a warehouse through a commercial property loan?", "Businesses may explore financing for purchasing eligible warehouses and commercial storage properties. The lender may assess the property's classification, valuation and intended use."],
  ["How much loan can I get for commercial property purchase?", "The eligible amount depends on the property's accepted valuation, applicable LTV, applicant's repayment capacity and lender's credit policy. There is no single loan amount applicable to all applicants."],
  ["What is LTV in commercial property financing?", "Loan-to-Value (LTV) is the ratio of the loan amount to the value of the property accepted by the lender. It helps determine the maximum property financing amount under the applicable lending policy."],
  ["What is the interest rate on a commercial property purchase loan?", "Interest rates vary according to the lender, applicant profile, property, loan amount, tenure and risk assessment. Applicants should obtain a current offer from the respective lender."],
  ["Is a down payment required for commercial property purchase?", "The applicant generally needs to contribute the portion of the purchase cost not covered by the lender. The required contribution depends on the applicable LTV and lender's funding policy."],
  ["Is collateral required for a commercial property purchase loan?", "The property being purchased may itself serve as security under the loan arrangement. Additional security or guarantees may be required depending on the lender and transaction."],
  ["What documents are required for a commercial property loan?", "Common documents include applicant KYC, income or business financial records, bank statements, property title documents, sale agreement and relevant approvals. The final checklist depends on the lender."],
  ["Can I purchase commercial property for rental income?", "Some lenders may consider eligible commercial property purchases intended for rental income. They may evaluate expected rental income, property valuation, lease arrangements and the applicant's repayment capacity."],
  ["Is a commercial property purchase loan the same as a loan against property?", "No. A commercial property purchase loan finances the acquisition of a property. A loan against property uses an already-owned property as security to raise funds."],
  ["Does Indexia Finance directly provide commercial property loans?", "No. Indexia Finance facilitates enquiries and connects applicants with potential banks and NBFCs. The respective lending institution makes the final decision regarding eligibility, sanction and disbursement."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Commercial Property Purchase Loan in India",
    blocks: [
      { p: "Looking to purchase an office, retail shop, showroom, warehouse or other commercial property? A commercial property purchase loan can help eligible individuals and businesses finance the acquisition of premises for business operations, investment or rental income." },
      { p: "Whether you are planning to establish a new business location, expand your existing operations or acquire commercial real estate, choosing an appropriate financing option is an important part of the purchase process." },
      { p: "Indexia Finance facilitates commercial property purchase loan enquiries by connecting applicants with potential banks and NBFCs. Explore commercial property loan options in India based on your property, financial profile and funding requirements." },
      { p: "Loan eligibility, interest rates, loan amount, tenure and approval are determined by the respective lending institution." },
      { link: { before: "Check indicative eligibility with our", label: "Commercial Purchase Eligibility Calculator", to: "/eligibility-calculator/commercial-purchase", after: "before you apply." } },
      { cta: { label: "Apply Now", note: "Share your property details to explore financing options." } },
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Commercial Property Purchase Loan?",
    blocks: [
      { p: "A commercial property purchase loan is a financing facility used to acquire property intended primarily for commercial or business purposes. It is also known as a commercial property loan, commercial property finance or commercial real estate loan." },
      { p: "Depending on lender policies, eligible applicants may explore financing for purchasing:" },
      {
        bullets: [
          "Commercial office spaces.",
          "Retail shops and showrooms.",
          "Business premises.",
          "Commercial buildings.",
          "Warehouses and storage facilities.",
          "Industrial units and eligible commercial premises.",
          "Other eligible income-generating commercial properties.",
        ],
      },
      { p: "The lender generally evaluates the applicant's repayment capacity, property value, legal ownership, property usage, location and other relevant factors before deciding the financing terms." },
      { p: "A commercial property purchase loan is different from a loan against property. In a purchase loan, financing is sought to acquire a property. In a loan against property, an existing property is offered as security to obtain funds." },
      { link: { before: "If you already own a property, see our", label: "Loan Against Property", to: "/loan-against-property", after: "page." } },
    ],
  },
  {
    id: "types",
    heading: "Types of Commercial Properties You Can Finance",
    blocks: [
      { p: "Lenders assess the property type, permitted use, location, valuation and legal documents before approving finance." },
      {
        cards: [
          ["Office Purchase Loan", "Finance corporate offices, business centres and office units."],
          ["Shop Purchase Loan", "Finance retail shops, market spaces and commercial outlets."],
          ["Showroom Purchase Loan", "Finance eligible showroom properties for retail presence."],
          ["Warehouse Purchase Loan", "Finance warehouses and storage facilities for logistics and business."],
          ["Industrial Unit Purchase Loan", "Finance eligible industrial units, factories and business premises."],
        ],
      },
      { p: "Lenders may also consider other income-generating commercial properties. The property must meet the lender's approved use, approval and valuation rules." },
    ],
  },
  {
    id: "business-expansion",
    heading: "Commercial Property Loan for Business Expansion",
    blocks: [
      { p: "Purchasing commercial property can be part of a company's long-term business expansion strategy. Instead of continuing to lease premises, an eligible business may consider acquiring its own commercial space." },
      { p: "A commercial property loan for business may be explored for:" },
      {
        bullets: [
          "Establishing a new office or branch.",
          "Purchasing premises for business operations.",
          "Expanding retail or showroom locations.",
          "Acquiring warehouses for storage and distribution.",
          "Purchasing eligible industrial units.",
          "Consolidating business operations at a new location.",
        ],
      },
      { p: "Before applying, businesses should evaluate the property cost, available funds, expected operating expenses, repayment obligations and potential impact on working capital." },
      { p: "Lender schemes may offer higher loan eligibility for salaried and self-employed applicants. A flexible loan tenure lets you repay through simple EMIs, subject to lender policy." },
      { link: { before: "For business funding needs, see our", label: "Business Loan", to: "/business-loan", after: "and" } },
      { link: { before: "", label: "Working Capital", to: "/working-capital", after: "pages." } },
      { link: { before: "Building a new property? See our", label: "Project Loan", to: "/project-loan", after: "page." } },
    ],
  },
  {
    id: "interest-rate",
    heading: "Interest Rates on Commercial Property Loans",
    blocks: [
      { p: "Commercial property loan interest rates vary across banks and NBFCs. The applicable rate depends on the applicant's profile, property characteristics, loan structure and lender's internal credit policy." },
      { p: "Factors that may influence the interest rate include:" },
      {
        bullets: [
          "Applicant's income and repayment capacity.",
          "Business financial performance.",
          "Credit history and repayment record.",
          "Existing loans and financial obligations.",
          "Property location and market valuation.",
          "Property type and permitted usage.",
          "Loan amount and repayment tenure.",
          "Loan-to-Value (LTV) ratio.",
          "Security and documentation requirements.",
        ],
      },
      { p: "Applicants should compare the interest rate along with processing fees, legal and valuation charges, prepayment conditions, repayment schedules and other applicable costs." },
      { p: "Indexia Finance facilitates enquiries for available commercial property financing options. The final interest rate and loan terms are determined by the selected lender." },
    ],
  },
  {
    id: "eligibility",
    heading: "Eligibility Criteria",
    blocks: [
      { p: "Commercial property loan eligibility depends on the applicant's financial position, property details and lender-specific requirements." },
      { p: "Applicant Eligibility:" },
      { p: "Depending on the lender's product policy, applicants may include:" },
      {
        bullets: [
          "Salaried individuals.",
          "Self-employed professionals.",
          "Self-employed business owners.",
          "Proprietorship firms.",
          "Partnership firms.",
          "Limited Liability Partnerships (LLPs).",
          "Private limited companies.",
          "Other eligible business entities.",
        ],
      },
      { p: "Financial Eligibility:" },
      { p: "Lenders may evaluate:" },
      {
        bullets: [
          "Regular income and repayment capacity.",
          "Business turnover and profitability, where applicable.",
          "Income Tax Returns.",
          "Bank account statements.",
          "Existing loan obligations.",
          "Credit history and repayment behaviour.",
          "Financial stability and continuity of business or employment.",
        ],
      },
      { p: "Property Eligibility:" },
      { p: "The proposed property may be assessed based on:" },
      {
        bullets: [
          "Property location and market value.",
          "Legal ownership and title documents.",
          "Commercial usage and property classification.",
          "Approved building plans and applicable permissions.",
          "Construction and occupancy status, where relevant.",
          "Property valuation and marketability.",
          "Legal and technical due diligence.",
        ],
      },
      { p: "Some lenders may also consider eligible applicants under a No Income Document Programme or Surrogate Income Programme, subject to the lender's policy. Meeting general eligibility conditions does not guarantee approval. The final decision rests with the lending institution." },
      { link: { before: "Try our", label: "Commercial Purchase Eligibility Calculator", to: "/eligibility-calculator/commercial-purchase", after: "for an indicative view." } },
      { cta: { label: "Apply Now", note: "Share your profile and property details to start your enquiry." } },
    ],
  },
  {
    id: "loan-amount",
    heading: "How Much Can You Borrow?",
    blocks: [
      { p: "The eligible loan amount depends on the property's accepted valuation, the lender's applicable Loan-to-Value (LTV) limit and the applicant's repayment capacity." },
      { p: "Lenders may consider both the property value and the applicant's financial profile when determining the maximum eligible financing amount." },
      { p: "For an indicative understanding, consider this illustrative example:" },
      {
        bullets: [
          ["Commercial Property Value", "₹1 crore."],
          ["Assumed LTV", "70%."],
          ["Indicative Loan Amount", "₹70 lakh."],
          ["Applicant's Contribution", "₹30 lakh towards the property price."],
        ],
      },
      { p: "This example is for illustration only. It does not represent a standard lender limit or an assured loan offer. Actual LTV, eligible property value, margin contribution and additional expenses depend on lender policy and property assessment." },
      { p: "Stamp duty, registration charges, taxes, brokerage and other transaction costs may need to be funded separately, depending on the lender's terms." },
    ],
  },
  documentsSection({
    to: "/requireddocument/commercial-purchase",
    label: "commercial property loan documents",
    covers: "KYC, income, business and property papers",
  }),
  {
    id: "process",
    heading: "How to Apply Online",
    blocks: [
      { p: "Indexia Finance helps applicants explore commercial property financing options through an online application process." },
      { p: "Some lenders offer faster digital processing, but instant approval or disbursement is not guaranteed." },
      { p: "With Indexia Finance, applicants can explore the following process:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your full name, date of birth, PAN, email, mobile number, continent and country. Verify your email and mobile number with the one-time passwords (OTPs) sent to them, complete the security check and click Continue. If your mobile number is already registered with us, the pop-up switches to Log In automatically."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number to open the application form. You can resend the OTP if you did not get it."],
          ["Fill the Commercial Purchase Application Form", "Enter your required loan amount and tenure. Add the buying property type, market value, age, pincode, state and city. Then add your employment and income details: company name, company type, monthly net salary and salary bank, or business or professional turnover, net income, business location and transaction banks. Add your co-applicant details, residence details and existing EMIs, loan amount, banks and loan types."],
          ["Review Your Details", "Click Proceed to open the Final Review window. Check every detail, edit any section that is not locked, accept the Terms of Use and Privacy Policy and complete the security check. Then click Confirm & Proceed."],
          ["Enter Your Credit Score", "The application details are saved for 24 hours. Enter your credit score (between 300 and 900) to complete the form. You can enter the score only once, so check it carefully. Do not close the window while we check your eligibility."],
          ["Check Your Eligibility Result", "After analysis, you see if you are eligible. If you are eligible, our team completes the due-diligence process in 2 to 3 working days. Our team contacts you on your registered mobile number or email. If you are not eligible, the screen tells you when you can apply again."],
          ["Track Your Application", "Go to My Applications and verify with an OTP sent to your registered mobile number. You can see your live application status, the timeline and the details you submitted. Keep your KYC, income, business and property documents ready for verification."],
        ],
      },
    ],
  },
  {
    id: "near-me",
    heading: "Best commercial property purchase loan near me",
    blocks: [
      { p: "Looking for a commercial property purchase loan near you? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity. The final decision rests with the lender." },
    ],
  },
  {
    id: "faq",
    heading: "Frequently Asked Questions About Commercial Property Purchase Loans",
    blocks: [{ bullets: faqs }],
  },
  {
    id: "disclaimer",
    heading: "Disclaimer",
    blocks: [
      { p: "Indexia Finance is a loan facilitation platform and is not a bank or NBFC. Loan availability, eligibility, interest rates, loan amount, tenure, LTV, security requirements, approval and disbursement are subject to the respective lender's policies, due diligence and final decision. Submission of an enquiry does not guarantee loan approval or funding." },
    ],
  },
]);

const CommercialPurchaseDetail = () => (
  <ShowDetailLayout
    loanName="Commercial Purchase Loan"
    heroTitle="Commercial Purchase Loan"
    heroSubtitle="Explore Financing Options for Commercial Property in India"
    bannerTitle="Finance Your Next Commercial Property Purchase"
    seoTitle="Commercial Property Loan in India | Purchase Finance"
    seoDescription="Explore commercial property purchase loans in India for offices, shops, showrooms and warehouses. Check eligibility, financing options and required documents."
    breadcrumb="Commercial Purchase Loan"
    bannerBg={bannerBg}
    docsHref="/requireddocument/commercial-purchase"
    applySlug="commercial-purchase"
    seoPath="/commercial-purchase/"
    sections={sections}
    faqs={faqs}
  />
);

export default CommercialPurchaseDetail;
