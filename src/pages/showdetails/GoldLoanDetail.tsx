import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/personal-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is the maximum amount available through a gold loan?", "The maximum amount depends on the eligible gold value, applicable LTV, lender policy and borrower assessment. There is no single maximum amount that applies to every lender."],
  ["Can I apply for a gold loan online?", "Yes. You can submit an online enquiry to explore available options. Physical gold assessment, KYC and lender verification may still be required before sanction."],
  ["Can I get a gold loan quickly?", "Some lenders offer quick processing after completing valuation and verification. However, quick approval or disbursement is not guaranteed."],
  ["Can I get a gold loan without income proof?", "Some lenders may have limited income-documentation requirements for certain loan products. However, documentation and repayment-capacity assessment depend on the lender, loan amount and purpose."],
  ["Is a salary slip compulsory for a gold loan?", "Not necessarily. Some lenders may process eligible applications without a salary slip, but they may request other documents or financial information."],
  ["How much gold loan can I get for 1 gram of 22-carat gold?", "The amount depends on the lender's applicable 22-carat reference price, assessed net weight and LTV. Check the lender's current valuation methodology rather than assuming a fixed per-gram amount."],
  ["Can I get a gold loan against 18-carat or 22-carat jewellery?", "Lenders assess gold according to its actual purity and product requirements. The eligible loan amount may differ between 18-carat and 22-carat jewellery."],
  ["Are stones and gems included in gold loan valuation?", "No. Under the RBI's gold and silver collateral valuation framework, only the intrinsic value of the gold content is considered. Stones, gems and other non-gold components are excluded."],
  ["Can self-employed individuals apply for a gold loan?", "Yes, subject to the lender's eligibility, KYC, collateral and other requirements."],
  ["Can a business owner use a gold loan for working capital?", "Eligible business-purpose loans against gold may be available, depending on the lender and applicable regulations. The loan's purpose should be disclosed accurately."],
  ["What happens if I do not repay my gold loan?", "If repayment obligations are not met, the lender may initiate recovery and auction procedures according to the loan agreement and applicable regulatory requirements. Borrowers should review the notice and settlement terms carefully."],
  ["Can I renew my gold loan?", "Renewal may be possible after a formal request, subject to the lender's assessment, account status, applicable LTV and repayment of accrued interest where required."],
  ["Can I repay my gold loan before maturity?", "Some lenders permit early or partial repayment. Check the applicable prepayment conditions and charges in the loan agreement."],
  ["Is a gold loan better than a personal loan?", "The two products have different features. A gold loan is secured against pledged gold, while a personal loan is generally unsecured. Compare interest rates, fees, repayment terms and the risk of losing pledged collateral before deciding."],
  ["How long does it take to receive a gold loan?", "Processing time depends on the lender, gold assessment, KYC verification, documentation and disbursement procedure. Timelines should be confirmed with the selected lender."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Gold Loan in India",
    blocks: [
      { p: "A gold loan allows you to access funds by pledging eligible gold jewellery, ornaments or coins as collateral with a bank or Non-Banking Financial Company (NBFC). The loan amount is determined by factors such as gold purity, net gold weight, prevailing reference prices, applicable Loan-to-Value (LTV) limits and the lender's assessment." },
      { p: "Indexia Finance helps individuals, salaried professionals, self-employed applicants and business owners explore loan options from lending partners. Submit an enquiry to understand the available financing options, eligibility requirements and repayment terms." },
      { p: "You can use the Apply Online option on this page to start your enquiry. Final eligibility, loan amount, interest rate and approval are decided by the bank or NBFC." },
      {
        toolCards: [
          {
            title: "Eligibility Calculator",
            description: "Check how much you may be eligible to borrow before you apply.",
            to: "/eligibility-calculator/gold-loan",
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
      { cta: { label: "Apply Online", note: "Submit an enquiry to explore loan options with lending partners." } },
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Gold Loan?",
    blocks: [
      { p: "A gold loan is a secured loan in which a borrower pledges eligible gold jewellery, ornaments or coins to a lender in exchange for funds. The pledged gold remains with the lender as collateral until the loan is repaid according to the agreed terms." },
      { p: "Unlike an unsecured personal loan, a gold loan is secured against the value of the pledged gold. The lender evaluates the gold's purity, net weight and eligible value before determining the loan amount." },
      { p: "Gold loans may be considered for:" },
      {
        bullets: [
          "Emergency and short-term financial requirements.",
          "Medical or household expenses.",
          "Business working capital.",
          "Education and other eligible expenses.",
          "Seasonal business requirements.",
          "Personal liquidity needs.",
        ],
      },
      { p: "The permitted end-use and loan structure depend on the lender and applicable regulations." },
    ],
  },
  {
    id: "interest",
    heading: "Gold Loan Interest Rate in India",
    blocks: [
      { p: "The gold loan interest rate depends on the lender, loan amount, gold value, repayment structure, tenure, borrower profile and applicable loan scheme." },
      { p: "Banks and NBFCs may offer different interest rates and repayment arrangements. Some products may have monthly interest payments, while others may allow principal and interest repayment at maturity. Compare the interest rates offered by different lenders before you decide." },
      { p: "Before selecting a loan, compare:" },
      {
        bullets: [
          "Annual interest rate.",
          "Monthly interest obligation.",
          "Processing and valuation charges.",
          "Repayment tenure.",
          "Penal charges, if applicable.",
          "Foreclosure or prepayment conditions.",
          "Renewal and bullet repayment terms.",
        ],
      },
    ],
  },
  {
    id: "interest-month",
    heading: "Gold Loan Interest Rate Per Month",
    blocks: [
      { p: "Some lenders communicate interest costs as a monthly rate. However, borrowers should compare the annualised rate and total repayment obligation rather than relying only on a monthly percentage." },
      { p: "For example, a quoted monthly interest rate of 1% is equivalent to a nominal annual rate of 12% before considering compounding, fees or other charges. Actual repayment calculations depend on the lender's terms." },
    ],
  },
  {
    id: "lowest-rate",
    heading: "Comparing Interest Rates",
    blocks: [
      { p: "Interest rates vary across banks and NBFCs. Offers may differ based on the lender's product, loan amount, tenure, repayment method and customer eligibility." },
      { p: "Compare the complete cost of borrowing instead of choosing a loan solely on the advertised interest rate." },
    ],
  },
  {
    id: "per-gram",
    heading: "Gold Loan Per Gram Rate Today",
    blocks: [
      { p: "The loan per gram rate represents the indicative amount a lender may consider for each gram of eligible gold. It is not necessarily equal to the retail market price of gold. The loan per gram value changes with gold prices and the lender's valuation method." },
      { p: "The value depends on:" },
      {
        bullets: [
          "Gold purity, such as 18K, 20K or 22K.",
          "Net gold weight after applicable deductions.",
          "Reference gold prices used by the lender.",
          "Applicable LTV limits.",
          "The lender's valuation and credit policies.",
        ],
      },
      { p: "For example, 22-carat jewellery may receive a different valuation from 18-carat jewellery because the actual gold content differs." },
      { p: "The RBI's valuation framework requires lenders to use the prescribed reference price for the actual purity of the collateral. Only the intrinsic value of the gold is considered; stones, gems and other non-gold components are excluded. The borrower should be present during the gold assessment. The lender must explain weight deductions and provide an assay certificate." },
      { p: "Important: The per-gram amount displayed by a lender may change with gold prices and its valuation methodology. Always confirm the current valuation at the time of assessment." },
    ],
  },
  {
    id: "eligibility",
    heading: "Gold Loan Eligibility Criteria",
    blocks: [
      { p: "Gold loan eligibility is primarily linked to the ownership, purity, weight and valuation of the pledged gold, along with the lender's assessment of the applicant. Criteria also depend on the lender's policy. The maximum loan amount depends on the eligible gold value, purity, net weight, applicable LTV ratio and the lender's policy." },
      { p: "Common eligibility considerations include:" },
      {
        bullets: [
          "The applicant must meet the lender's minimum age requirement.",
          "The applicant must establish ownership or rightful possession of the pledged gold as required by the lender.",
          "The jewellery, ornaments or coins must meet the lender's accepted purity standards.",
          "The gold must pass the lender's physical assessment.",
          "The applicant must provide the required KYC documents.",
          "The applicant must satisfy applicable repayment and credit assessment requirements.",
        ],
      },
      { cta: { label: "Apply Now", note: "Share your requirement to explore loan options." } },
    ],
  },
  {
    id: "salaried",
    heading: "Gold Loan for Salaried Persons",
    blocks: [
      { p: "Salaried applicants can explore gold loans by pledging eligible gold jewellery. Eligibility depends on the lender's assessment, the gold value and the repayment structure." },
      { p: "A salary slip may not be required by every lender for every loan product. However, lenders may request income or employment details depending on the loan amount, purpose and repayment structure." },
    ],
  },
  {
    id: "self-employed",
    heading: "Gold Loan for Self-Employed Applicants and Business Owners",
    blocks: [
      { p: "Self-employed applicants, shop owners, traders, professionals and small business owners may explore a gold loan for eligible personal or business financing needs." },
      { p: "Business owners and small businesses can get help with eligible working capital or business cash-flow needs. Depending on the purpose and loan amount, lenders may request business, income or financial documents." },
    ],
  },
  {
    id: "no-income",
    heading: "Gold Loan Without Income Proof or Salary Slip",
    blocks: [
      { p: "Some loan products may have simpler income-documentation requirements than unsecured loans because the facility is secured against pledged gold. Some lenders may offer a gold loan without income proof or a salary slip, subject to their policy." },
      { p: "However, this does not mean that every lender will approve a loan without income or repayment-capacity assessment. For loans above applicable regulatory thresholds, detailed credit assessment, including repayment capacity, is required." },
      { p: "Documentation requirements vary by lender." },
    ],
  },
  {
    id: "calculator",
    heading: "Gold Loan Amount Calculator",
    blocks: [
      { p: "A gold loan calculator or loan amount calculator can provide an indicative estimate of the funding that may be available against eligible gold jewellery. The estimated amount depends on gold purity, net weight, reference gold price and the applicable LTV ratio." },
      { p: "Eligible Gold Value = Net Gold Weight × Reference Gold Price per Gram for the Applicable Purity." },
      { p: "Indicative Loan Amount = Eligible Gold Value × Applicable LTV Ratio." },
      { link: { before: "Use our", label: "EMI Calculator", to: "/emi-calculator", after: "to estimate monthly repayments." } },
      { link: { before: "For general eligibility guidance, use our", label: "Eligibility Calculator", to: "/eligibility-calculator/gold-loan", after: "page." } },
    ],
  },
  {
    id: "amount-example",
    heading: "Loan Amount: Indicative Example",
    blocks: [
      { p: "For example, assume:" },
      {
        bullets: [
          "Net eligible gold weight: 50 grams.",
          "Illustrative gold valuation: ₹8,000 per gram.",
          "Eligible gold value: ₹4,00,000.",
          "Illustrative LTV: 80%.",
        ],
      },
      { p: "Indicative loan amount = ₹4,00,000 × 80% = ₹3,20,000." },
      { p: "This is a mathematical illustration, not a current gold rate or a guaranteed loan offer. The actual valuation, applicable LTV and eligible amount are determined by the lender." },
      { p: "For consumption loans, the RBI LTV ceilings are 85% for a total loan up to ₹2.5 lakh, 80% above ₹2.5 lakh up to ₹5 lakh, and 75% above ₹5 lakh. These are regulatory ceilings, not guaranteed loan offers. Income-generating loans are treated separately under the applicable directions and lender policies." },
    ],
  },
  {
    id: "emi",
    heading: "EMI Calculation",
    blocks: [
      { p: "A gold loan EMI calculator helps estimate the monthly repayment for a loan with fixed monthly instalments. For a standard reducing-balance EMI structure:" },
      { p: "EMI = P × r × (1 + r)^n ÷ [(1 + r)^n − 1]." },
      { p: "Where:" },
      {
        bullets: [
          "P = Principal loan amount.",
          "r = Monthly interest rate.",
          "n = Total number of monthly instalments.",
        ],
      },
      { p: "Not every loan follows a standard EMI repayment structure. Some products may require periodic interest payments or bullet repayment at maturity. Use the repayment structure specified by the lender when estimating costs." },
    ],
  },
  {
    id: "22k",
    heading: "Loan Against 22 Carat Gold Jewellery",
    blocks: [
      { p: "Loans against 22-carat gold jewellery are commonly considered by lenders, subject to purity assessment and product conditions. You can also explore financing against jewellery of other accepted purities." },
      { p: "The lender evaluates:" },
      {
        bullets: [
          "Actual purity of the jewellery.",
          "Net gold weight.",
          "Reference price for the applicable purity.",
          "Deductions for stones, lac, strings, fastenings and other non-gold components.",
          "Applicable LTV and lending policy.",
        ],
      },
      { p: "The gross weight of a jewellery item should not be treated as its net gold weight. The lender's assay and valuation determine the eligible gold value." },
    ],
  },
  {
    id: "banks-nbfcs",
    heading: "Gold Loan from Banks and NBFCs",
    blocks: [
      { p: "Gold loans are available through eligible banks and NBFCs. Both may provide secured lending against eligible gold collateral, but their products, interest rates, processing procedures and repayment arrangements can differ. A loan from an NBFC may have different terms from a bank loan." },
      { p: "When comparing a bank loan with an NBFC loan, review:" },
      {
        bullets: [
          ["Interest rate", "Annual rate and applicable calculation method."],
          ["Loan amount", "Valuation and LTV policy."],
          ["Processing fees", "Processing, assay and other applicable charges."],
          ["Repayment", "EMI, periodic interest or bullet repayment."],
          ["Tenure", "Available repayment period."],
          ["Renewal", "Conditions for renewal or top-up."],
          ["Gold security", "Storage, insurance and collateral handling."],
          ["Auction terms", "Default conditions and notice procedure."],
        ],
      },
      { p: "No single lender is right for every borrower. Choose a lender based on the total cost, repayment flexibility, transparency and suitability of the loan." },
    ],
  },
  {
    id: "charges",
    heading: "Gold Loan Processing Fees and Other Charges",
    blocks: [
      { p: "The total cost of a gold loan may include charges in addition to interest. Gold loan processing fees and other charges vary by lender and product." },
      { p: "Depending on the lender and product, charges may include:" },
      {
        bullets: [
          "Processing fees.",
          "Gold valuation or assay charges.",
          "Documentation charges.",
          "Applicable taxes.",
          "Late-payment or penal charges.",
          "Other charges disclosed in the loan agreement.",
        ],
      },
      { p: "Applicable charges should be disclosed in the loan agreement and Key Fact Statement. Review both documents before accepting the offer. Ask the lender to explain any charge that is unclear." },
    ],
  },
  documentsSection({
    to: "/requireddocument/gold-loan",
    label: "gold loan documents",
    covers: "KYC, gold ownership and income papers where applicable",
  }),
  {
    id: "process",
    heading: "Online Gold Loan Application Process",
    blocks: [
      { p: "Here is how the online application works on Indexia Finance:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
          ["Fill the Application Form", "Enter the loan amount, tenure, gold loan type, gold karat, gold weight and approximate gold market value. For jewellery, add the gold, stone and other material weights. Then add income details, existing loans, personal details and residence details."],
          ["Tick the Terms Box", "In the form, tick the Terms of Use and Privacy Policy box. Then click Proceed."],
          ["Check Final Review", "In the Final Review window, check your details. Edit any unlocked section, complete the security check and click Confirm & Proceed."],
          ["Enter Your Credit Score", "Your details are saved for 24 hours and cannot be edited. Enter your credit score from 300 to 900. You can enter it only once."],
          ["Check Your Eligibility Result", "If eligible, our team completes due diligence in 2 to 3 working days and contacts you. If not, the screen shows your reapply date."],
          ["Track Your Application", "Click Track my application or open My Applications. Verify with the OTP sent to your mobile to see your status."],
        ],
      },
      { p: "Submitting an online application does not guarantee loan approval. Fast approval is not guaranteed. Final approval and disbursement are subject to the lender's policies and verification." },
    ],
  },
  {
    id: "repayment",
    heading: "Gold Loan Repayment Options",
    blocks: [
      { p: "Gold loan repayment options vary by lender and product. Common structures include:" },
      {
        cards: [
          ["Regular EMI Repayment", "The borrower pays principal and interest through fixed monthly instalments."],
          ["Interest-Only Repayment", "The borrower pays interest periodically, with principal repaid according to the agreed schedule."],
          ["Bullet Repayment", "The principal and interest become payable at maturity, subject to the specific product terms and applicable regulatory requirements."],
          ["Part-Payment or Prepayment", "Some lenders may permit partial or full repayment before maturity, subject to their terms and applicable charges."],
        ],
      },
      { p: "Understand the total repayment amount and maturity date before selecting a repayment structure." },
    ],
  },
  {
    id: "tenure",
    heading: "Repayment Tenure and Renewal Process",
    blocks: [
      { p: "Gold loan repayment tenure depends on the lender, loan purpose and repayment structure. Some short-term loan products may have shorter repayment periods, while other products may offer different tenures." },
      { p: "The loan renewal process is not automatic. Renewal or top-up requires a formal request and the lender's approval, subject to applicable LTV limits, account status and credit assessment." },
      { p: "For bullet repayment loans, renewal is subject to payment of accrued interest, where applicable, and other lender conditions." },
    ],
  },
  {
    id: "use-cases",
    heading: "Loan for Emergency Funds and Small Businesses",
    blocks: [
      { p: "A gold loan may provide access to short-term funds without requiring the borrower to sell eligible gold jewellery. A short-term gold loan can suit a temporary cash requirement. Small business owners may also use a gold loan for eligible business cash-flow needs." },
      { p: "Before pledging gold, consider:" },
      {
        bullets: [
          "Whether the borrowing requirement is short-term or long-term.",
          "Whether the repayment source is available.",
          "The total interest and charges.",
          "The consequences of missing repayment obligations.",
          "Whether an alternative financing option is more suitable.",
        ],
      },
      { p: "Gold loans should not be treated as risk-free borrowing. Failure to repay can result in the lender initiating the contractual auction process for the pledged collateral, subject to applicable rules and notices." },
    ],
  },
  {
    id: "delhi",
    heading: "Gold Loans in Delhi",
    blocks: [
      { p: "Applicants in Delhi can explore gold loan options through banks and NBFCs, depending on product availability and service locations. If you are looking for nearby options in Delhi, confirm branch or doorstep availability with the lender." },
      { p: "The available loan amount and terms depend on the gold valuation, applicable LTV, repayment capacity where assessed, KYC verification and lender policy." },
      { p: "Indexia Finance can help connect applicants with relevant lending options. Actual branch availability, doorstep services, processing time and eligibility must be confirmed with the respective lender." },
    ],
  },
  {
    id: "explore",
    heading: "Explore Gold Loan Options with Indexia Finance",
    blocks: [
      { p: "Whether you are a salaried applicant, self-employed professional or business owner, Indexia Finance can help you explore gold loan options from participating banks and NBFCs." },
      { p: "Submit your enquiry to understand available products, eligibility requirements, interest rates and repayment structures." },
      { cta: { label: "Apply Online to Explore Gold Loan Options", note: "Share your requirement to start your gold loan enquiry." } },
      { link: { before: "For unsecured funding, see our", label: "Personal Loan", to: "/personal-loan", after: "page." } },
      { link: { before: "For business funding, see our", label: "Business Loan", to: "/business-loan", after: "page." } },
      { link: { before: "For operational business finance, see our", label: "Working Capital", to: "/working-capital", after: "page." } },
      { link: { before: "For property-backed finance, see our", label: "Loan Against Property", to: "/loan-against-property", after: "page." } },
      { link: { before: "For general eligibility guidance, use our", label: "eligibility calculator", to: "/eligibility-calculator/gold-loan", after: "page." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best gold loan near me",
    blocks: [
      { p: "Looking for the best gold loan near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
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
      { p: "Indexia Finance is a loan facilitation platform and is not itself a bank or NBFC. It does not independently sanction or disburse loans. All loan offers, interest rates, eligibility decisions, gold valuations, charges, repayment conditions and disbursements are determined by the respective lending institution. Submission of an enquiry does not guarantee approval or disbursement. Pledging gold involves the risk of losing the pledged collateral if the borrower fails to meet repayment obligations." },
      { p: "This page is for general information only. Gold loan terms vary by lender, gold purity, net gold weight, valuation, LTV limits and repayment structure. Confirm all terms with the selected lender before you pledge gold." },
    ],
  },
]);

const GoldLoanDetail = () => (
  <ShowDetailLayout
    loanName="Gold Loan"
    heroTitle="Gold Loan"
    heroSubtitle="Explore Loan Options Against Your Gold Jewellery"
    bannerTitle="Access Funds Against Your Gold Assets"
    seoTitle="Gold Loan in India | Interest Rates & Eligibility"
    seoDescription="Instant best gold loan near me without income proof or salary slip, with low interest rates, minimal documents, easy eligibility and instant online approval."
    breadcrumb="Gold Loan"
    bannerBg={bannerBg}
    docsHref="/requireddocument/gold-loan"
    applySlug="gold-loan"
    seoPath="/gold-loan/"
    sections={sections}
    faqs={faqs}
  />
);

export default GoldLoanDetail;
