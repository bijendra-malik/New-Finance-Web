import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/business-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is the full form of OD and CC?", "OD stands for Overdraft, while CC stands for Cash Credit. Both are credit facilities that may provide access to funds within an approved limit."],
  ["What is an OD limit?", "It is a sanctioned credit limit that allows eligible borrowers to withdraw funds for permitted purposes, subject to the facility's terms and available drawing power."],
  ["What is the difference between OD and CC?", "CC is generally linked to eligible current assets such as stock and receivables, with drawing power periodically assessed. An OD allows withdrawals beyond the available account balance up to an agreed limit and may be secured or unsecured."],
  ["Who is eligible for a CC limit?", "Businesses such as manufacturers, traders, distributors and eligible MSMEs may apply, subject to the lender's financial, operational and security requirements."],
  ["Can a small business apply for an OD limit?", "Yes, eligible small businesses may explore OD facilities. Approval depends on the lender's product criteria, business profile and repayment capacity."],
  ["Is collateral compulsory for an OD facility?", "Not in every case. Some ODs are secured against fixed deposits, property or other assets, while certain products may be unsecured."],
  ["Is property required for a CC limit?", "Not necessarily. CC is commonly assessed against eligible current assets, although additional collateral may be required depending on the lender and facility."],
  ["How is the CC drawing power calculated?", "The lender assesses eligible current assets and applies its prescribed deductions and margin to determine drawing power. The calculation may include stock, receivables and other eligible items."],
  ["Is interest charged on the full OD limit?", "Interest is generally linked to the utilised outstanding amount, subject to the facility's terms, applicable charges and lender policy. Confirm the calculation method with the lender."],
  ["Can an OD limit be used for business working capital?", "Yes, these facilities are commonly used for eligible working-capital requirements such as inventory purchases, supplier payments and operating cash-flow needs."],
  ["Can an OD limit be obtained against a fixed deposit?", "Many lenders offer OD facilities against eligible fixed deposits. The available amount, margin and interest terms depend on the institution."],
  ["Can an OD limit be obtained against property?", "Some lenders offer property-backed OD facilities after property valuation, legal verification and borrower assessment."],
  ["What is the tenure of an OD facility?", "The validity and renewal terms depend on the lender and sanction letter. These facilities are often subject to periodic review rather than operating like a fixed-tenure term loan."],
  ["Can an OD limit be increased?", "A borrower may request an enhancement. The lender will reassess the business, financial position, security and working-capital requirement before deciding."],
  ["Can a business have both OD and CC facilities?", "Depending on the borrower's requirements, banking arrangements and applicable lender and regulatory conditions, different working-capital facilities may be available. The lender determines the permitted structure."],
  ["What happens if a borrower exceeds the sanctioned limit?", "Excess drawings may be treated as irregular and may attract additional charges or other consequences under the facility agreement. The borrower should contact the lender promptly."],
  ["How long does an OD limit approval take?", "Processing time varies depending on the lender, business assessment, documentation, collateral verification and internal approval process."],
  ["Can a new business apply for an OD limit?", "Some lenders may consider newer businesses under specific products or schemes. However, business history, financial information, promoter profile, security and repayment assessment can affect eligibility."],
];

const sections = buildSections([
  {
    id: "intro", toolCardsWide: true,
    heading: "OD/CC Limit in India",
    blocks: [
      { p: "Businesses often need funds to manage inventory, pay suppliers, meet operating expenses and handle delays in customer payments. An OD / CC Limit can provide access to working capital within a limit sanctioned by a bank or eligible lending institution." },
      { p: "Indexia Finance helps businesses, traders, manufacturers, MSMEs and other eligible applicants explore OD and CC limit options through participating lending partners. Businesses can use these facilities to manage short-term cash-flow needs." },
      { p: "Explore available facilities, understand eligibility requirements and compare financing terms before choosing a suitable working-capital arrangement." },
      {
        toolCards: [
          {
            title: "Eligibility Calculator",
            description: "Check how much you may be eligible to borrow before you apply.",
            to: "/eligibility-calculator/od-cc-limit",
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
    heading: "What Is an OD/CC Limit?",
    blocks: [
      { p: "An OD limit is a working-capital credit facility that allows an eligible business to access funds up to a sanctioned limit, subject to the lender's terms and conditions." },
      { p: "Unlike a conventional term loan, where the borrower receives a fixed amount and repays it through scheduled instalments, OD and CC facilities generally operate as revolving credit arrangements. Businesses can utilise funds when required and repay the outstanding amount through business receipts or other available funds." },
      { p: "The lender determines the sanctioned limit, applicable security, drawing conditions, interest rate and repayment requirements." },
    ],
  },
  {
    id: "cash-credit", parent: "what-is",
    heading: "What Is a Cash Credit (CC) Limit?",
    blocks: [
      { p: "A CC limit is a working-capital facility generally provided against eligible current assets such as inventory, stock and book debts. A CC Account is commonly used by businesses to manage their operating cycle." },
      { p: "The borrower can withdraw funds within the sanctioned limit and available drawing power. The lender may periodically assess the value of eligible assets through stock statements, receivable statements and other financial information." },
    ],
  },
  {
    id: "cc-working", parent: "what-is",
    heading: "How Does a CC Facility Work?",
    blocks: [
      {
        steps: [
          ["Submit Information", "A business submits its financial information and working-capital requirements."],
          ["Lender Evaluation", "The lender evaluates the business, operating cycle, eligible current assets and repayment capacity."],
          ["Sanction of Limit", "The lender sanctions a CC limit subject to its assessment and security requirements."],
          ["Stock and Receivable Reporting", "The borrower submits stock and receivable information as required."],
          ["Drawing Power Assessment", "The lender determines the available drawing power."],
          ["Utilisation", "The business can utilise funds within the available drawing power and sanctioned limit."],
        ],
      },
    ],
  },
  {
    id: "drawing-power", parent: "what-is",
    heading: "What Is Drawing Power in a CC Account?",
    blocks: [
      { p: "Drawing Power (DP) is the amount a borrower can draw against eligible assets after applying the lender's prescribed valuation, margin and adjustments." },
      { p: "A simplified illustrative formula is:" },
      { p: "Drawing Power = Eligible Stock + Eligible Receivables − Applicable Deductions − Required Margin." },
      { p: "The actual calculation may include adjustments for creditors, ineligible stock, overdue receivables and other items under the lender's policy." },
      { p: "The available drawing power may be lower than the sanctioned CC limit. A borrower cannot automatically withdraw the entire sanctioned limit if the available drawing power is lower." },
    ],
  },
  {
    id: "OD",
    heading: "What Is an Overdraft (OD) Limit?",
    blocks: [
      { p: "An OD facility allows a borrower to withdraw more money than the available balance in an eligible bank account, up to an agreed credit limit." },
      { p: "Depending on the product, an OD facility may be secured against fixed deposits, property or other acceptable collateral. Certain products may also be offered without conventional collateral, subject to lender eligibility and assessment. Not every OD facility is unsecured." },
      { p: "Interest is generally calculated on the utilised amount rather than the entire sanctioned limit, according to the lender's product terms." },
    ],
  },
  {
    id: "od-types", parent: "OD",
    heading: "Types of OD Facilities",
    blocks: [
      {
        cards: [
          ["OD Against Fixed Deposit", "A borrower may obtain an OD against an eligible fixed deposit. The deposit serves as security, and the available limit depends on the lender's margin and deposit conditions."],
          ["OD Against Property", "Eligible residential or commercial property may be accepted as collateral for certain OD facilities. The lender assesses property value, ownership, legal documents and repayment capacity."],
          ["Business OD", "Businesses may explore OD facilities to manage temporary cash-flow gaps, supplier payments, operational expenses and other eligible business requirements."],
          ["Unsecured OD", "Some lenders may offer OD facilities without conventional collateral to eligible customers. These are subject to product-specific conditions, credit assessment and pricing."],
        ],
      },
    ],
  },
  {
    id: "comparison",
    heading: "Difference Between OD and CC Limit",
    blocks: [
      { p: "Although both facilities support working-capital requirements, their structure and security arrangements can differ." },
      {
        table: {
          headers: ["Feature", "CC (Cash Credit)", "OD (Overdraft)"],
          rows: [
            ["Primary Purpose", "Business working capital.", "Short-term liquidity."],
            ["Common Security", "Stock, inventory and receivables.", "Fixed deposits, property or other acceptable security."],
            ["Drawing Mechanism", "Based on sanctioned limit and drawing power.", "Based on sanctioned OD limit."],
            ["Utilisation", "Revolving business credit.", "Revolving credit linked to an eligible account."],
            ["Monitoring", "May require regular stock and receivable statements.", "Depends on facility and security."],
            ["Interest", "Generally based on utilisation and lender terms.", "Generally based on utilisation and lender terms."],
            ["Suitable Applicants", "Businesses with working-capital cycles.", "Eligible individuals and businesses, depending on product."],
          ],
        },
      },
      { p: "The most suitable facility depends on the applicant's business model, cash-flow cycle, available security and lender requirements." },
    ],
  },
  {
    id: "interest",
    heading: "OD/CC Limit Interest Rate",
    blocks: [
      { p: "OD interest rate and CC interest rate vary across banks and lending institutions. The rate offered to a borrower depends on several factors, including:" },
      {
        bullets: [
          "Business turnover and profitability.",
          "Banking and repayment history.",
          "Credit profile and existing liabilities.",
          "Sanctioned credit limit.",
          "Nature and value of security.",
          "Business vintage and operating cycle.",
          "Financial statements and cash-flow position.",
          "Applicable lender benchmark and risk assessment.",
        ],
      },
      { p: "Some facilities may also involve processing fees, renewal charges, documentation costs, inspection charges and other applicable expenses." },
      { p: "Compare the effective borrowing cost, not just the advertised interest rate. Review the sanction letter and applicable Key Fact Statement or other disclosures before accepting the facility." },
    ],
  },
  {
    id: "eligibility",
    heading: "OD/CC Limit Eligibility Criteria",
    blocks: [
      { p: "OD Limit Eligibility depends on the lender's product, the applicant's financial position and the proposed use of funds." },
      { p: "Common assessment factors include:" },
      {
        bullets: [
          "Business vintage and operational history.",
          "Annual turnover and sales performance.",
          "Profitability and cash-flow position.",
          "Existing loans and credit facilities.",
          "Banking transaction history.",
          "Credit bureau information, where applicable.",
          "Stock, inventory and receivable position.",
          "Collateral and ownership documents, where required.",
          "Repayment capacity and working-capital requirement.",
        ],
      },
    ],
  },
  {
    id: "who", parent: "eligibility",
    heading: "Who Can Apply for an OD/CC Limit?",
    blocks: [
      { p: "Eligible applicants may include:" },
      {
        bullets: [
          "Proprietorship firms.",
          "Partnership firms.",
          "Limited Liability Partnerships (LLPs).",
          "Private Limited Companies.",
          "Public Limited Companies.",
          "Manufacturers.",
          "Traders and wholesalers.",
          "Retailers and distributors.",
          "Service-sector businesses.",
          "Eligible MSMEs and small businesses.",
        ],
      },
      { p: "The actual applicant categories accepted depend on the lending institution and product." },
    ],
  },
  {
    id: "msme", parent: "eligibility", row: "borrowers",
    heading: "OD/CC Limit for MSMEs and Small Businesses",
    blocks: [
      { p: "MSMEs may require working capital to purchase raw materials, maintain inventory, pay suppliers and manage the time gap between sales and customer collections. Benefits of OD / CC Limit include flexible utilisation within the sanctioned limit and repayment through business receipts." },
      { p: "A CC or OD facility may help eligible businesses manage these short-term requirements without taking a separate term loan for every cash-flow gap. A CC Limit for MSME or OD Limit for Small Business is subject to the lender's assessment." },
      { p: "The lender evaluates the business's operating cycle, financial records, turnover, existing liabilities and genuine working-capital needs before deciding the limit." },
    ],
  },
  {
    id: "traders", parent: "eligibility", row: "borrowers",
    heading: "OD Limit for Traders and Manufacturers",
    blocks: [
      { p: "For traders: CC for Traders or a Working Capital OD facility may support inventory purchases, wholesale transactions, supplier payments and receivable cycles." },
      { p: "For manufacturers: CC for Manufacturers or other working-capital finance may help manage raw material purchases, production expenses, inventory holding and delays in receiving customer payments." },
      { p: "For distributors and wholesalers: A revolving Business OD or credit facility may help manage bulk purchases and the gap between supplier payments and customer collections." },
      { p: "The permitted use of funds is subject to the facility agreement and lender conditions." },
    ],
  },
  {
    id: "security", parent: "eligibility",
    heading: "OD Limit Against Property or Other Security",
    blocks: [
      { p: "Depending on the product, a lender may provide an overdraft against property, an overdraft against a fixed deposit or a cash credit facility against stock. Not every CC limit requires property collateral, and not every OD facility is unsecured." },
      { p: "For a property-backed OD, the lender may evaluate:" },
      {
        bullets: [
          "Ownership and title documents.",
          "Property location and market valuation.",
          "Legal and technical verification.",
          "Existing mortgage or encumbrances.",
          "Applicant's income and repayment capacity.",
          "Applicable margin and security requirements.",
        ],
      },
      { p: "A property-backed OD is not the same as an unsecured OD or a standard CC facility. The security, end-use and repayment structure should be checked in the lender's offer." },
    ],
  },
  {
    id: "calculation",
    heading: "How Is an OD Limit Calculated?",
    blocks: [
      { p: "There is no single universal formula for calculating an OD or CC limit. Banks and other lending institutions use their credit policies, financial assessment methods and applicable regulatory requirements. The CC Limit Calculation and Working Capital Limit Calculation depend on the business's genuine working-capital requirement." },
      { p: "For a CC facility, the lender may consider:" },
      {
        bullets: [
          "Estimated working-capital requirement.",
          "Stock and inventory.",
          "Eligible receivables and book debts.",
          "Trade creditors and other deductions.",
          "Required margin.",
          "Business operating cycle.",
          "Existing credit facilities.",
        ],
      },
      { p: "For an OD facility, the lender may consider the value of the security, applicable margin, income, banking activity and repayment capacity." },
      { p: "Do not rely on a fixed turnover percentage as a universal CC eligibility formula. Lenders assess the genuine working-capital requirement with reference to business cycles and short-term needs." },
    ],
  },
  {
    id: "calculator", parent: "calculation",
    heading: "CC Drawing Power Calculator and OD Interest Estimator",
    blocks: [
      { p: "Use the formulas below with the values from the lender's assessment or offer to estimate drawing power under a CC facility and the interest cost on an OD utilisation." },
      {
        formula: {
          label: "Drawing Power Calculation",
          expr: "Drawing Power = (Eligible Stock + Eligible Receivables − Applicable Deductions) × (1 − Margin)",
          vars: [
            ["Stock", "Eligible stock value accepted by the lender."],
            ["Receivables", "Eligible receivables accepted by the lender."],
            ["Margin", "Applicable margin, for example 0.25 for 25%."],
          ],
        },
      },
      {
        formula: {
          label: "OD Interest Calculation",
          expr: "Interest = (Utilised Amount × Annual Rate × Days) ÷ (365 × 100)",
          vars: [
            ["Utilised", "Amount used from the approved OD limit."],
            ["Rate", "Annual interest rate in percent."],
            ["Days", "Number of days the amount stays used."],
          ],
        },
      },
      {
        toolCards: [
          { title: "EMI Calculator", description: "Estimate monthly repayments for term facilities.", to: "/emi-calculator", icon: "emi" },
        ],
      },
    ],
  },
  {
    id: "dp-example", parent: "calculation",
    heading: "Illustrative Drawing Power Calculation",
    blocks: [
      { p: "Assume a business has:" },
      {
        bullets: [
          "Eligible stock: ₹30 lakh.",
          "Eligible receivables: ₹20 lakh.",
          "Applicable deductions: ₹10 lakh.",
          "Illustrative margin: 25% on the remaining eligible assets.",
        ],
      },
      { p: "Eligible assets after deductions = ₹30 lakh + ₹20 lakh − ₹10 lakh = ₹40 lakh." },
      { p: "Illustrative drawing power = ₹40 lakh × 75% = ₹30 lakh." },
      { p: "If the sanctioned CC limit is ₹25 lakh, the available drawing amount would generally be restricted by the lower applicable amount, subject to the lender's account conditions." },
      { p: "This example is only illustrative. Actual drawing power calculations and margins depend on the lender's assessment and facility agreement." },
    ],
  },
  documentsSection({
    to: "/requireddocument/od-cc-limit",
    label: "OD/CC limit documents",
    covers: "KYC, business and financial papers",
  }),
  {
    id: "process",
    heading: "OD Limit Application Process",
    blocks: [
      { p: "You can start exploring OD and CC facilities through Indexia Finance." },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
          ["Fill the Application Form", "Enter the loan amount and renewal tenure. Select what you want to take the OD/CC limit against, and add collateral property details if secured. Add income details, existing loans, personal details and residence details."],
          ["Tick the Terms Box", "In the form, tick the Terms of Use and Privacy Policy box. Then click Proceed."],
          ["Check Final Review", "In the Final Review window, check your details. Edit any unlocked section, complete the security check and click Confirm & Proceed."],
          ["Enter Your Credit Score", "Your details are saved for 24 hours and cannot be edited. Enter your credit score from 300 to 900. You can enter it only once."],
          ["Check Your Eligibility Result", "If eligible, our team completes due diligence in 2 to 3 working days and contacts you. If not, the screen shows your reapply date."],
          ["Track Your Application", "Click Track my application or open My Applications. Verify with the OTP sent to your mobile to see your status."],
        ],
      },
      { p: "An enquiry or document submission does not guarantee sanction. The final decision rests with the lending institution." },
    ],
  },
  {
    id: "renewal",
    heading: "OD Limit Renewal and Review",
    blocks: [
      { p: "OD and CC facilities are generally subject to periodic review or renewal according to the sanction terms and lender policy." },
      { p: "During a review, the lender may assess:" },
      {
        bullets: [
          "Updated financial statements.",
          "Latest GST returns and bank statements.",
          "Stock and receivable position.",
          "Account conduct and utilisation.",
          "Repayment history.",
          "Business performance.",
          "Existing liabilities and security value.",
        ],
      },
      { p: "The lender may renew, revise, reduce or decline continuation of the facility based on its assessment and applicable terms." },
    ],
  },
  {
    id: "charges",
    heading: "OD Limit Charges and Other Costs",
    blocks: [
      { p: "Apart from interest, borrowers should check OD charges where applicable:" },
      {
        bullets: [
          "Processing fees.",
          "Renewal or review fees.",
          "Documentation charges.",
          "Legal and valuation charges.",
          "Inspection charges.",
          "Penal charges for applicable defaults.",
          "Other fees disclosed by the lender.",
        ],
      },
      { p: "Charges vary by institution and product. Request a complete breakdown before accepting the facility." },
    ],
  },
  {
    id: "delhi",
    heading: "OD/CC Limit in Delhi",
    blocks: [
      { p: "Businesses operating in Delhi can explore OD and CC facilities from banks and eligible lending institutions, subject to product availability and lender policies." },
      { p: "Manufacturers, traders, wholesalers, retailers, service providers and MSMEs may explore working-capital arrangements based on their business requirements, financial position and available security." },
      { p: "Indexia Finance helps applicants explore suitable lending options through participating partners. Availability, processing requirements and final terms must be confirmed with the respective lender." },
    ],
  },
  {
    id: "explore", applyOnline: true,
    heading: "Explore Your Options with Indexia Finance",
    blocks: [
      { p: "Looking for working-capital finance for your business? Indexia Finance helps businesses explore OD and CC options through participating banks and lending institutions." },
      { p: "Submit an enquiry to discuss your business requirements, understand documentation and explore available financing options." },
      { cta: { label: "Enquire About OD Facilities", note: "Share your business details to explore OD and CC options." } },
      { link: { before: "For broader business finance, see our", label: "Working Capital", to: "/working-capital", after: "page." } },
      { link: { before: "For term funding, see our", label: "Business Loan", to: "/business-loan", after: "page." } },
      { link: { before: "For project finance, see our", label: "Project Loan", to: "/project-loan", after: "page." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best OD/CC Limit Near Me",
    blocks: [
      { p: "Looking for the best OD/CC limit near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
    ],
  },
  {
    id: "faq",
    heading: "Frequently Asked Questions About OD and CC Limits",
    blocks: [{ bullets: faqs }],
  },
  {
    id: "disclaimer",
    heading: "Disclaimer",
    blocks: [
      { p: "Indexia Finance is a loan facilitation platform and is not itself a bank or NBFC. It does not independently sanction or disburse OD or CC facilities. Credit limits, interest rates, eligibility, drawing power, security requirements, charges, renewal and disbursement are determined by the respective lending institution. Submission of an enquiry does not guarantee approval or sanction." },
    ],
  },
]);

const ODCCLimitDetail = () => (
  <ShowDetailLayout
    loanName="OD/CC Limit"
    heroTitle="Overdraft (OD) & Cash Credit (CC) Limit"
    heroSubtitle="Explore Working Capital Facilities for Businesses and MSMEs"
    bannerTitle="Manage Business Cash Flow With Flexible Credit Facilities"
    seoTitle="OD/CC Limit in India | Cash Credit & Overdraft Facility"
    seoDescription="Explore Cash Credit (CC) and Overdraft (OD) facilities in India. Understand eligibility, drawing power, interest rates, working capital and documents."
    breadcrumb="OD/CC Limit"
    bannerBg={bannerBg}
    docsHref="/requireddocument/od-cc-limit"
    applySlug="od-cc-limit"
    seoPath="/od-cc-limit/"
    sections={sections}
    faqs={faqs}
  />
);

export default ODCCLimitDetail;
