import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/AgainstProperty-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is a loan against shares?", "It is a secured loan in which eligible shares are pledged as collateral to obtain funds from a bank or lending institution."],
  ["Can I get a loan without selling my shares?", "Yes. Eligible shares can be pledged as collateral instead of being sold. They remain subject to the pledge until the loan obligations are discharged."],
  ["How much loan can I get against my shares?", "The loan amount depends on the eligible portfolio value, accepted securities, applicable LTV, lender policy and borrower assessment."],
  ["What is the maximum LTV?", "For individual loans by commercial banks, the RBI ceiling for listed shares and listed convertible debt securities is 60%. For NBFCs with an asset size of ₹100 crore or more, the LTV requirement for loans against listed shares is 50%. Lender policies may be more conservative."],
  ["Can I get a loan against shares held in a demat account?", "Yes. Eligible demat-held shares can generally be pledged through the applicable depository process, subject to the lender's accepted-security list."],
  ["Are all listed shares eligible for a loan?", "No. Lenders maintain approved-security lists and may exclude shares based on liquidity, volatility, concentration, regulatory restrictions and internal risk policies."],
  ["Can I get a loan against unlisted shares?", "Availability is restricted and depends on the lender, security structure and applicable regulatory rules. Do not assume unlisted shares qualify for a standard loan against shares."],
  ["Can I get a loan against mutual funds?", "Some lenders offer loans against eligible mutual fund units. The accepted schemes and LTV depend on the lender and applicable regulations."],
  ["What happens if the share price falls after pledging?", "The LTV may increase. The lender may ask the borrower to provide additional collateral or repay part of the loan to restore the required margin."],
  ["Can the lender sell my pledged shares?", "If the borrower defaults or fails to meet applicable obligations, the lender may invoke the pledge and enforce its security rights according to the loan agreement and applicable law."],
  ["Can I continue receiving dividends on pledged shares?", "The treatment of dividends and other corporate benefits depends on the depository arrangements, pledge structure and applicable terms. Confirm the treatment with the lender and depository participant before pledging."],
  ["Can I sell shares after pledging them?", "Pledged shares are subject to restrictions. A sale or release generally requires the lender's consent and completion of the applicable pledge-release process."],
  ["Is it available to salaried individuals?", "Yes. Eligible salaried individuals may apply, subject to collateral eligibility, KYC and the lender's assessment."],
  ["Can business owners apply?", "Eligible business owners and non-individual entities may explore securities-backed financing, subject to borrower category, end-use, security and lender requirements."],
  ["What is the difference between a loan against shares and a personal loan?", "A loan against shares is secured against eligible pledged securities, while a personal loan is generally unsecured. The former involves collateral and market-value risk; the latter is assessed primarily on the borrower's financial profile and repayment capacity."],
  ["How long does it take to receive funds?", "Processing time depends on the lender, portfolio verification, pledge formalities, documentation and credit assessment."],
  ["Can I repay early?", "Prepayment conditions vary by lender and product. Review applicable charges and the procedure for releasing pledged securities."],
  ["Will my shares be released after repayment?", "Once all secured obligations and applicable charges are settled, the lender should initiate the required pledge-release process according to the agreement and depository procedures."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Loan Against Shares in India",
    blocks: [
      { p: "Need funds but don't want to sell your existing share investments? A loan against shares (LAS) allows eligible investors to borrow money by pledging approved shares as collateral with a bank or Non-Banking Financial Company (NBFC)." },
      { p: "Instead of liquidating your investment portfolio, you may be able to access funds against its eligible value while continuing to hold the underlying investments, subject to the lender's terms and the rights attached to pledged securities." },
      { p: "Indexia Finance helps individuals, investors, promoters and eligible business owners explore loans against shares and other securities-backed financing options through participating lending partners." },
      {
        toolCards: [
          {
            title: "Eligibility Calculator",
            description: "Check how much you may be eligible to borrow before you apply.",
            to: "/eligibility-calculator/loan-against-shares",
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
      { cta: { label: "Explore Funding Options", note: "Submit an enquiry to explore securities-backed financing options." } },
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Loan Against Shares?",
    blocks: [
      { p: "A loan against shares (LAS) is a secured credit facility in which eligible shares are pledged as collateral to a lending institution." },
      { p: "The lender assesses the securities, their market value, liquidity, concentration and eligibility before determining the available loan amount." },
      { p: "The borrower receives funds against the approved collateral and must repay the loan according to the agreed interest rate, tenure and repayment conditions." },
      { p: "A loan against shares may be considered by investors who need liquidity but prefer not to sell their existing investments." },
      { p: "This facility is also commonly called:" },
      {
        bullets: [
          "Loan Against Securities (LAS).",
          "Shares Pledge Loan.",
          "Loan Against Equity Shares.",
          "Loan Against Demat Shares.",
          "Securities-Backed Loan.",
        ],
      },
      { p: "The exact securities accepted and lending terms vary between banks and NBFCs." },
    ],
  },
  {
    id: "how-work",
    heading: "How Does a Loan Against Shares Work?",
    blocks: [
      { p: "The process generally involves the following steps:" },
      {
        steps: [
          ["Portfolio Assessment", "The borrower provides details of eligible shares held in a demat account."],
          ["Security Evaluation", "The lender checks the securities against its approved collateral list."],
          ["Collateral Valuation", "The lender determines the eligible collateral value and applies the applicable margin or Loan-to-Value (LTV) limit."],
          ["Share Pledge", "The borrower completes the required pledge formalities through the depository and relevant intermediaries."],
          ["Sanction", "The lender assesses the application and communicates the approved limit, interest rate and conditions."],
          ["Disbursement", "Following completion of the required formalities, the lender disburses the approved amount."],
          ["Repayment and Release", "After repayment and settlement of applicable dues, the pledge is released according to the lender's process."],
        ],
      },
      { p: "The shares remain subject to the pledge until the secured obligations are discharged." },
    ],
  },
  {
    id: "interest",
    heading: "Interest Rate",
    blocks: [
      { p: "The interest rate depends on the lender, loan amount, collateral portfolio, borrower profile, repayment structure and applicable product conditions. Rates offered by banks and NBFCs may differ." },
      { p: "Factors that can influence the interest rate include:" },
      {
        bullets: [
          "Type and market value of pledged shares.",
          "Liquidity and volatility of securities.",
          "Portfolio concentration.",
          "Loan amount and tenure.",
          "Credit profile and repayment history.",
          "Existing banking relationship.",
          "Lender's internal risk assessment.",
        ],
      },
      { p: "Before accepting an offer, compare the annual interest rate, processing charges, renewal fees, repayment terms and other applicable costs." },
      { p: "There is no single interest rate for every loan against shares product." },
    ],
  },
  {
    id: "ltv",
    heading: "LTV Ratio",
    blocks: [
      { p: "Loan-to-Value (LTV) represents the relationship between the outstanding loan amount and the value of the securities pledged as collateral." },
      { p: "For example, if eligible shares are valued at ₹10 lakh and the applicable LTV is 50%, the indicative borrowing amount would be ₹5 lakh." },
      { p: "However, the applicable LTV depends on the lender category, security type, regulatory requirements and internal credit policy." },
      { p: "RBI LTV Requirements for Bank Loans to Individuals:" },
      { p: "Under the applicable RBI Commercial Banks Credit Facilities Directions, the maximum LTV ceilings for individual loans against eligible securities include:" },
      {
        bullets: [
          ["Listed shares and listed convertible debt securities", "Maximum LTV ceiling of 60%."],
          ["Equity mutual funds, ETFs, REITs and InvITs", "Maximum LTV ceiling of 75%."],
          ["Debt mutual funds", "Maximum LTV ceiling of 85%."],
          ["Listed debt securities rated AAA", "Maximum LTV ceiling of 85%."],
          ["Listed debt securities rated AA to BBB", "Maximum LTV ceiling of 75%."],
        ],
      },
      { p: "These are maximum regulatory ceilings for the specified categories, not guaranteed lending limits. Banks may prescribe lower LTVs and additional restrictions." },
    ],
  },
  {
    id: "nbfc-ltv",
    heading: "LTV Requirements for NBFC Loans",
    blocks: [
      { p: "For NBFCs with an asset size of ₹100 crore or more, RBI directions require a 50% LTV to be maintained for loans against listed shares." },
      { p: "Where share-price movements cause an LTV shortfall, the applicable requirement is to make good the shortfall within seven working days." },
      { p: "Additional conditions apply to certain loans used for investment in capital markets." },
      { p: "The applicable rules should be checked against the specific lender and facility." },
    ],
  },
  {
    id: "calculator",
    heading: "Loan Amount Calculator",
    blocks: [
      { p: "A loan amount calculator can help estimate the potential borrowing amount based on the value of eligible securities and the applicable LTV. Do not use one universal LTV calculator for all lenders. The lender category, collateral type and loan purpose must be considered." },
      { p: "Indicative formula:" },
      { p: "Eligible Portfolio Value = Total Value of Accepted Securities." },
      { p: "Indicative Loan Amount = Eligible Portfolio Value × Applicable LTV." },
      { p: "For example, assume:" },
      {
        bullets: [
          "Eligible shares portfolio value: ₹10,00,000.",
          "Illustrative LTV: 50%.",
          "Indicative borrowing amount: ₹5,00,000.",
        ],
      },
      { p: "This is a simple illustration, not a current lender offer. Actual valuation may use regulatory or lender-specific pricing methodology, and individual securities may have different eligibility, margins or concentration limits." },
      { p: "A portfolio containing shares that are not accepted by the lender may have a lower eligible value." },
      { link: { before: "Use our existing", label: "EMI Calculator", to: "/emi-calculator", after: "to estimate monthly repayments where the facility has a fixed repayment schedule." } },
    ],
  },
  {
    id: "eligible",
    heading: "Which Shares Are Eligible for a Loan?",
    blocks: [
      { p: "Not every listed share is automatically eligible. Lenders decide which shares are accepted through their approved-security list." },
      { p: "Lenders generally maintain approved-security lists based on factors such as:" },
      {
        bullets: [
          "Listing status.",
          "Trading liquidity.",
          "Market capitalisation.",
          "Share-price volatility.",
          "Credit and market risk.",
          "Promoter or group concentration.",
          "Regulatory restrictions.",
          "Internal collateral policies.",
        ],
      },
      { p: "Some lenders may accept selected listed equity shares, while others may accept a wider range of eligible securities. A loan against listed shares is subject to the lender's approved list." },
      { p: "Shares subject to lock-in requirements, partly paid shares and other restricted securities may be excluded under applicable rules or lender policies." },
      { p: "Always confirm the accepted security list before applying." },
    ],
  },
  {
    id: "demat",
    heading: "Loan Against Demat Shares",
    blocks: [
      { p: "A loan against demat shares is a facility in which eligible shares held in electronic form are pledged as collateral." },
      { p: "The lender and depository participants facilitate the pledge process. The borrower generally does not need to sell the securities to obtain the loan." },
      { p: "The actual procedure may involve:" },
      {
        bullets: [
          "Demat account verification.",
          "Identification of eligible securities.",
          "Pledge creation through the depository system.",
          "Lender confirmation.",
          "Loan documentation and sanction.",
        ],
      },
      { p: "The shares remain pledged until the secured loan obligations are repaid and the pledge is released." },
    ],
  },
  {
    id: "other-securities",
    heading: "Loan Against Mutual Funds and Other Securities",
    blocks: [
      { p: "A loan against shares is one type of loan against securities. Depending on the lender's products and eligibility criteria, other investments may also be accepted as collateral. For example, a loan against mutual funds or ETFs may be available, subject to the lender's approved list." },
      { p: "Possible categories include:" },
      {
        cards: [
          ["Equity Mutual Funds", "Eligible mutual fund units with equity-oriented underlying investments."],
          ["Debt Mutual Funds", "Eligible units of debt mutual fund schemes."],
          ["Exchange-Traded Funds (ETFs)", "Accepted ETFs, subject to the lender's approved collateral list."],
          ["Listed Debt Securities", "Eligible listed bonds and other debt securities, subject to applicable credit ratings and lending policies."],
          ["REITs and InvITs", "Eligible units of Real Estate Investment Trusts and Infrastructure Investment Trusts, where supported by the lender."],
        ],
      },
      { p: "The applicable LTV and valuation methodology differ by security type." },
    ],
  },
  {
    id: "eligibility",
    heading: "Eligibility Criteria",
    blocks: [
      { p: "Eligibility depends on the lending institution's policies, the collateral portfolio and the applicant's financial profile." },
      { p: "Common eligibility considerations include:" },
      {
        bullets: [
          "The applicant must meet the lender's minimum age requirements.",
          "The applicant must have ownership or appropriate rights over the securities being pledged.",
          "The securities must be included in the lender's eligible collateral list.",
          "The securities must meet applicable regulatory and depository requirements.",
          "The applicant must complete KYC and other required documentation.",
          "The applicant must satisfy the lender's credit assessment.",
          "The applicant must agree to the pledge and repayment conditions.",
        ],
      },
      { cta: { label: "Apply Now", note: "Share your requirement to explore eligible options." } },
    ],
  },
  {
    id: "who",
    heading: "Who Can Apply?",
    blocks: [
      { p: "A loan against shares may be explored by:" },
      {
        bullets: [
          "Individual investors.",
          "Salaried professionals.",
          "Self-employed individuals.",
          "High-net-worth individuals.",
          "Business owners.",
          "Promoters and eligible shareholders.",
          "Eligible Hindu Undivided Families (HUFs).",
        ],
      },
      { p: "The accepted applicant categories depend on the lender and loan purpose." },
    ],
  },
  {
    id: "business",
    heading: "For Business Owners",
    blocks: [
      { p: "Eligible businesses may explore a loan against shares for the business, using securities held by the business or other permitted collateral providers, subject to the lender's policy and applicable regulatory conditions." },
      { p: "A bank may consider eligible securities as collateral for working capital or other productive business purposes, subject to its approved policy." },
      { p: "The lender may examine:" },
      {
        bullets: [
          "Business financial statements.",
          "Cash-flow position.",
          "Existing borrowings.",
          "Shareholding and ownership structure.",
          "Value and eligibility of pledged securities.",
          "Purpose and end-use of funds.",
        ],
      },
      { p: "A business loan secured by shares is not automatically the same as a loan to an individual. The borrower category, end-use and applicable rules matter." },
    ],
  },
  {
    id: "repayment",
    heading: "Interest Calculation and Repayment Options",
    blocks: [
      { p: "Facilities backed by shares may have different repayment structures." },
      { p: "Depending on the lender, available arrangements may include:" },
      {
        cards: [
          ["Overdraft Facility", "The borrower can draw funds within an approved limit and generally pays interest based on utilisation, subject to the agreement."],
          ["Demand Loan", "The borrower receives a loan that is repayable according to the agreed demand or repayment conditions."],
          ["Term Loan", "The borrower repays the principal and interest through a defined schedule, where offered."],
          ["Bullet Repayment", "Some products may require repayment of principal and interest at maturity, subject to lender terms and applicable regulations."],
        ],
      },
      { p: "Review the interest calculation method, repayment schedule, overdue charges and loan maturity conditions before accepting the facility." },
    ],
  },
  {
    id: "price-fall",
    heading: "What Happens If Share Prices Fall?",
    blocks: [
      { p: "A fall in the market value of pledged shares can increase the LTV ratio of a loan. This is often called a margin call." },
      { p: "For example:" },
      {
        bullets: [
          "Initial eligible portfolio value: ₹10 lakh.",
          "Loan outstanding: ₹5 lakh.",
          "Initial LTV: 50%.",
          "Portfolio value after a market decline: ₹8 lakh.",
          "Revised LTV: 62.5%.",
        ],
      },
      { p: "The lender may require the borrower to restore the required margin or reduce the outstanding loan, depending on the facility terms and applicable rules." },
      { p: "Possible actions may include:" },
      {
        bullets: [
          "Repaying part of the outstanding loan.",
          "Providing additional eligible collateral.",
          "Substituting securities, where permitted.",
          "Taking other corrective action specified by the lender.",
        ],
      },
      { p: "If the borrower does not meet the applicable margin requirements or repayment obligations, the lender may enforce its rights over the pledged securities according to the agreement and applicable law." },
    ],
  },
  {
    id: "risks",
    heading: "Risks of Borrowing",
    blocks: [
      { p: "Borrowing against shares involves market and borrowing risks. Important considerations include market risk, margin calls and pledge invocation. Understand these risks and the benefits before pledging your investments." },
      {
        cards: [
          ["Market Risk", "Share prices can fall, reducing the collateral value."],
          ["Margin Risk", "The borrower may need to provide additional collateral or repay part of the loan following a fall in portfolio value."],
          ["Pledge Risk", "The lender may invoke the pledge and sell eligible securities if the borrower defaults or fails to meet applicable requirements."],
          ["Interest Cost", "Interest and other charges continue to affect the total borrowing cost."],
          ["Investment Concentration", "A portfolio concentrated in a few securities may face greater collateral risk."],
        ],
      },
      { p: "Borrowers should avoid borrowing more than they can reasonably repay and should understand the consequences of a margin shortfall before pledging their investments." },
    ],
  },
  documentsSection({
    to: "/requireddocument/loan-against-shares",
    label: "loan against shares documents",
    covers: "KYC, demat, income and pledge papers",
  }),
  {
    id: "process",
    heading: "Application Process",
    blocks: [
      { p: "You can apply online and begin your enquiry through Indexia Finance. Technology supports digital KYC, demat verification and pledge management in share-backed lending." },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
          ["Fill the Application Form", "Enter the loan amount, tenure, share company name, value of one share and quantity of shares. Add income details, existing loans, personal details and residence details."],
          ["Tick the Terms Box", "In the form, tick the Terms of Use and Privacy Policy box. Then click Proceed."],
          ["Check Final Review", "In the Final Review window, check your details. Edit any unlocked section, complete the security check and click Confirm & Proceed."],
          ["Enter Your Credit Score", "Your details are saved for 24 hours and cannot be edited. Enter your credit score from 300 to 900. You can enter it only once."],
          ["Check Your Eligibility Result", "If eligible, our team completes due diligence in 2 to 3 working days and contacts you. If not, the screen shows your reapply date."],
          ["Track Your Application", "Click Track my application or open My Applications. Verify with the OTP sent to your mobile to see your status."],
        ],
      },
      { p: "An enquiry does not guarantee approval. The lender makes the final decision after completing its assessment." },
    ],
  },
  {
    id: "banks-nbfcs",
    heading: "Banks and NBFCs",
    blocks: [
      { p: "Banks and NBFCs both offer loans against shares, subject to their respective regulatory requirements and lending policies." },
      { p: "When comparing options, consider:" },
      {
        bullets: [
          ["Eligible Securities", "Accepted shares and investment categories."],
          ["LTV", "Applicable collateral margin."],
          ["Interest Rate", "Annual rate and calculation method."],
          ["Loan Amount", "Maximum eligible facility."],
          ["Tenure", "Repayment period or renewal terms."],
          ["Margin Monitoring", "Frequency and shortfall requirements."],
          ["Processing Charges", "Applicable fees and expenses."],
          ["Pledge Process", "Depository and release formalities."],
          ["Default Conditions", "Pledge invocation and recovery terms."],
        ],
      },
      { p: "Do not compare lenders using LTV alone. Interest rates, eligible securities, margin-call conditions and repayment flexibility also affect the suitability of a facility." },
    ],
  },
  {
    id: "delhi",
    heading: "Loan Against Shares in Delhi",
    blocks: [
      { p: "Individuals and investors can explore a loan against shares in Delhi through participating banks and lending institutions, subject to their service coverage and product availability." },
      { p: "The available loan amount depends on the accepted securities, portfolio valuation, applicable LTV, applicant profile and lender assessment." },
      { p: "Indexia Finance can help applicants explore available financing options. Branch availability, processing timelines and lender-specific terms must be confirmed with the respective institution." },
    ],
  },
  {
    id: "explore",
    heading: "Explore Your Options with Indexia Finance",
    blocks: [
      { p: "Need liquidity without immediately selling your investment portfolio? Indexia Finance helps eligible applicants explore loans against shares and other securities-backed financing options through participating lending partners." },
      { p: "Submit an enquiry to understand eligible securities, available loan structures, interest rates, LTV requirements and documentation." },
      { cta: { label: "Enquire About Loan Against Shares", note: "Share your requirement to explore securities-backed financing options." } },
      { link: { before: "For property-backed finance, see our", label: "Loan Against Property", to: "/loan-against-property", after: "page." } },
      { link: { before: "For unsecured funding, see our", label: "Personal Loan", to: "/personal-loan", after: "page." } },
      { link: { before: "For business funding, see our", label: "Business Loan", to: "/business-loan", after: "page." } },
      { link: { before: "For business cash-flow needs, see our", label: "OD/CC Limit", to: "/od-cc-limit", after: "page." } },
      { link: { before: "For operational finance, see our", label: "Working Capital", to: "/working-capital", after: "page." } },
      { link: { before: "For funding against gold, see our", label: "Gold Loan", to: "/gold-loan", after: "page." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best loan against shares near me",
    blocks: [
      { p: "Looking for the best loan against shares near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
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
      { p: "Indexia Finance is a loan facilitation platform and is not itself a bank or NBFC. It does not independently sanction or disburse loans. All eligibility decisions, accepted securities, valuation, LTV, interest rates, charges, repayment conditions and disbursement are determined by the respective lending institution. Submission of an enquiry does not guarantee approval. Securities pledged as collateral are exposed to market-value fluctuations, and the lender may enforce its security rights in accordance with the loan agreement and applicable law if the borrower fails to meet obligations." },
    ],
  },
]);

const LoanAgainstShareDetail = () => (
  <ShowDetailLayout
    loanName="Loan Against Shares"
    heroTitle="Loan Against Shares"
    heroSubtitle="Access Funds Against Eligible Shares Without Selling Your Investments"
    bannerTitle="Access Liquidity While Retaining Your Investments"
    seoTitle="Loan Against Shares in India | LAS Eligibility & Rates"
    seoDescription="Explore Loan Against Shares (LAS) in India. Understand eligible securities, loan-to-value (LTV), interest rates, eligibility and required documents."
    breadcrumb="Loan Against Shares"
    bannerBg={bannerBg}
    docsHref="/requireddocument/loan-against-shares"
    applySlug="loan-against-shares"
    seoPath="/loan-against-shares/"
    sections={sections}
    faqs={faqs}
  />
);

export default LoanAgainstShareDetail;
