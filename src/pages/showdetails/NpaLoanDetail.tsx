import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/commercial-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is the full form of NPA?", "It stands for Non-Performing Asset, a loan or advance that is no longer generating expected income for the lender."],
  ["What is an NPA in banking?", "It is a loan or advance classified when repayment obligations have not been met under applicable regulatory guidelines."],
  ["When does a loan become an NPA?", "For a bank term loan, the account is generally classified as non-performing when principal or interest remains overdue for more than 90 days. Other facilities may have different classification conditions."],
  ["What are the three categories?", "The commonly recognised categories are substandard assets, doubtful assets and loss assets."],
  ["What is the difference between gross and net NPA?", "The gross figure represents the total bad-loan exposure before eligible provisioning adjustments. The net figure represents the remaining exposure after applicable deductions."],
  ["Can a stressed account be regularised?", "An account may be upgraded to standard classification when the applicable regulatory conditions are fulfilled. For relevant bank exposures, repayment of the entire arrears of principal and interest is required under the applicable directions."],
  ["What is a One-Time Settlement?", "OTS is a compromise settlement in which the lender agrees to accept a mutually agreed amount to resolve outstanding dues. Acceptance is subject to the lender's policy and approval."],
  ["Is OTS a legal right of the borrower?", "No. A compromise settlement is not available as a matter of right. The lender decides whether to approve it based on its commercial judgement and applicable regulatory requirements."],
  ["Does a loan write-off mean the borrower does not have to repay?", "No. A technical write-off is an accounting procedure. It does not automatically waive the borrower's liability or prevent the lender from pursuing recovery."],
  ["Can default affect a CIBIL score?", "Payment defaults and account status reported by lenders can negatively affect a borrower's credit history and credit score. The actual impact depends on the information reported and the credit bureau's scoring model."],
  ["Can the lender still recover the loan?", "A lender may pursue recovery through applicable contractual, legal and regulatory mechanisms. The available process depends on the type of facility, security and borrower."],
  ["What is the role of an Asset Reconstruction Company?", "An Asset Reconstruction Company acquires eligible stressed financial assets and undertakes recovery or resolution activities under the applicable regulatory framework."],
  ["Does restructuring automatically remove the classification?", "No. Restructuring does not automatically upgrade an account. The applicable classification and upgrade conditions must be satisfied."],
  ["What happens if a secured loan defaults?", "The lender may consider recovery and security enforcement measures under applicable laws, subject to statutory requirements and borrower protections."],
  ["What is the difference between an NPA and bad debt?", "An NPA is a regulatory or accounting classification of a stressed financial asset. Bad debt is a broader accounting or financial term for an amount considered unlikely to be recovered."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Non-Performing Assets (NPA) in India",
    blocks: [
      { p: "Non-Performing Assets (NPAs) are an important indicator of financial stress in the banking and lending sector. They arise when borrowers fail to meet repayment obligations according to the applicable terms and regulatory classification requirements." },
      { p: "Understanding the classification, its impact on borrowers and lenders, and the available resolution mechanisms can help individuals and businesses make informed financial decisions." },
      { p: "This guide explains what they mean, their types, classification, causes, consequences and possible resolution approaches in India." },
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Non-Performing Asset (NPA)?",
    blocks: [
      { p: "A Non-Performing Asset (NPA) is a loan or advance that has stopped generating the expected income for a lender because the borrower has not met the required repayment obligations." },
      { p: "For banks, a term loan is generally classified as non-performing when the principal or interest remains overdue for more than 90 days. Different classification criteria apply to certain facilities, including overdrafts, cash credit accounts and agricultural advances." },
      { p: "The classification is governed by applicable regulatory directions and the lender's account records. It is not simply a label that a borrower can apply for or choose." },
    ],
  },
  {
    id: "full-form",
    heading: "What Does NPA Stand For?",
    blocks: [
      { p: "NPA stands for Non-Performing Asset." },
      { p: "In banking and finance, the term refers to a financial asset, such as a loan or advance, that is classified as non-performing under the applicable regulatory norms." },
      { p: "In simple terms, it is an existing loan account that has stopped performing as per the agreed repayment terms. It is a classification of an existing loan account, not a new loan scheme or product that a borrower can apply for." },
    ],
  },
  {
    id: "classification",
    heading: "How Is an Account Classified?",
    blocks: [
      { p: "The classification depends on the type of credit facility and applicable regulatory requirements." },
      { p: "For banks, common classification conditions include:" },
      {
        bullets: [
          ["Term Loans", "Principal or interest remains overdue for more than 90 days."],
          ["Cash Credit and Overdraft Accounts", "The account is classified as out of order under the applicable criteria."],
          ["Bills Purchased and Discounted", "The bill remains overdue for more than 90 days."],
          ["Agricultural Advances", "Classification depends on the applicable crop-season overdue norms."],
          ["Other Specified Financial Assets", "Separate regulatory criteria may apply."],
        ],
      },
      { p: "The 90-day period should not be interpreted as a universal rule for every type of financial asset or lender. Always refer to the applicable regulatory directions and the loan agreement." },
      { p: "Classification is based on the lender's records and the applicable norms. A borrower cannot request that status or apply for it." },
    ],
  },
  {
    id: "types",
    heading: "Types of NPA",
    blocks: [
      { p: "Banks commonly classify them into the following categories based on the duration of non-performance, recovery prospects and applicable prudential requirements." },
      {
        cards: [
          ["Substandard Assets", "An asset classified as substandard for a period up to 12 months is generally categorised as a substandard asset under the applicable bank classification framework. These accounts indicate credit weakness, and the lender may take appropriate recovery or resolution measures."],
          ["Doubtful Assets", "An asset is generally classified as doubtful after it has remained in the substandard category for 12 months, subject to the applicable regulatory framework. The lender may face greater uncertainty regarding the recovery of the outstanding amount."],
          ["Loss Assets", "A loss asset is one where the loss has been identified by the bank, its internal or external auditors, or the Reserve Bank of India, but the amount has not been completely written off. The recoverable value may be negligible or uncertain."],
        ],
      },
    ],
  },
  {
    id: "gross-net",
    heading: "Gross NPA vs Net NPA",
    blocks: [
      { p: "Both indicators help to understand the quality of a bank's loan portfolio." },
      {
        cards: [
          ["Gross NPA", "It represents the total outstanding amount of loans classified as non-performing before adjusting for provisions."],
          ["Net NPA", "It represents the remaining exposure after deducting eligible provisions and other adjustments prescribed under the applicable regulatory framework."],
        ],
      },
      { p: "Key differences:" },
      {
        bullets: [
          ["Meaning", "Gross NPA is the total stressed loan exposure. Net NPA is the exposure after eligible deductions."],
          ["Provisions", "Provisions are not deducted from the gross figure. Eligible provisions are deducted from the net figure."],
          ["Purpose", "Gross NPA measures overall stressed advances. Net NPA indicates residual exposure after provisions."],
          ["Interpretation", "The gross figure shows the scale of stressed loans. The net figure shows the remaining risk after provisioning."],
        ],
      },
      { p: "A lower net figure does not necessarily mean that the bank has recovered the underlying loan amounts. Provisions are accounting adjustments and are not the same as cash recovery." },
    ],
  },
  {
    id: "causes",
    heading: "Common Causes of Non-Performing Assets",
    blocks: [
      { p: "These accounts can arise from different financial, operational and economic circumstances." },
      { p: "Common contributing factors include:" },
      {
        bullets: [
          "Business losses and declining revenue.",
          "Poor cash-flow management.",
          "Unexpected market or industry changes.",
          "Delayed payments from customers.",
          "Excessive borrowing and debt obligations.",
          "Project delays and cost overruns.",
          "Loss of employment or reduced income.",
          "Inadequate financial planning.",
          "Natural disasters or other unforeseen events.",
          "Wilful default or diversion of funds.",
        ],
      },
      { p: "The circumstances behind each stressed account may differ, and the lender assesses the case based on its records and applicable policies." },
    ],
  },
  {
    id: "impact",
    heading: "Impact of NPAs on Banks and Financial Institutions",
    blocks: [
      { p: "A high level of stressed assets can affect the financial performance and lending capacity of banks and other financial institutions." },
      { p: "Some key consequences include:" },
      {
        steps: [
          ["Reduced Interest Income", "Overdue accounts affect the lender's ability to recognise expected interest income under applicable income-recognition norms."],
          ["Higher Provisioning Requirements", "Lenders may need to maintain provisions against potential credit losses, affecting profitability."],
          ["Reduced Lending Capacity", "A high level of stressed assets can affect capital allocation and the lender's ability to extend additional credit."],
          ["Increased Recovery Costs", "Legal proceedings, asset valuation, recovery operations and restructuring discussions may increase operational expenses."],
          ["Impact on Financial Stability", "A large concentration of stressed loans can affect the overall asset quality and financial performance of lending institutions."],
        ],
      },
    ],
  },
  {
    id: "becomes-npa",
    heading: "What Happens When a Loan Becomes an NPA?",
    blocks: [
      { p: "When a loan account is classified as such, the lender may initiate appropriate recovery or resolution measures based on the loan agreement, security, applicable laws and internal policies." },
      { p: "Possible actions include:" },
      {
        bullets: [
          "Contacting the borrower regarding overdue payments.",
          "Reviewing the borrower's financial position.",
          "Considering restructuring or rescheduling where eligible.",
          "Evaluating a compromise settlement or One-Time Settlement (OTS).",
          "Initiating recovery proceedings.",
          "Enforcing eligible security interests under applicable laws.",
          "Pursuing other legally available recovery mechanisms.",
        ],
      },
      { p: "The action taken depends on the nature of the account and the lender's assessment." },
    ],
  },
  {
    id: "resolution",
    heading: "NPA Resolution and Recovery Methods",
    blocks: [
      { p: "Resolution and recovery may involve different approaches. These are not automatic borrower entitlements and remain subject to the applicable rules and lender approval." },
      {
        cards: [
          ["Loan Restructuring", "Loan restructuring involves modifying certain terms of an existing credit facility to address financial difficulties. Depending on the lender's policy and applicable regulations, it may involve extending the repayment period, revising instalment amounts, rescheduling repayment obligations, modifying applicable interest terms or other permitted changes to the credit arrangement. Restructuring does not automatically upgrade an NPA account to standard status. The applicable regulatory conditions and satisfactory repayment performance must be met."],
          ["One-Time Settlement (OTS)", "A One-Time Settlement is a compromise arrangement under which the lender agrees to accept a mutually agreed settlement amount to resolve outstanding dues. The settlement amount and payment conditions depend on the lender's assessment, recovery prospects, security value and applicable policy. OTS is not a borrower's automatic right. The lender decides whether to accept a settlement proposal. Borrowers should obtain written confirmation of the settlement terms, payment schedule and consequences before making payment."],
          ["Recovery Through Security Enforcement", "Where a loan is secured, a lender may have rights to enforce the security under applicable laws and procedures. For eligible secured loans, the SARFAESI Act provides a framework for enforcement of security interests, subject to its conditions and exclusions."],
          ["Asset Reconstruction Companies (ARCs)", "Asset Reconstruction Companies are regulated entities that acquire financial assets from eligible lenders and undertake recovery or resolution activities under the applicable legal framework. The transfer of a loan to an ARC does not automatically extinguish the borrower's repayment obligations."],
          ["Insolvency and Bankruptcy Proceedings", "Eligible corporate borrowers may be subject to insolvency resolution proceedings under the Insolvency and Bankruptcy Code, 2016. The applicability and process depend on the nature of the borrower, financial debt, default and statutory requirements."],
        ],
      },
      { p: "Settlement options depend on the lender, the security and the borrower's financial position. No option is guaranteed." },
    ],
  },
  {
    id: "terms",
    heading: "What Is the Difference Between NPA, Loan Restructuring and Loan Write-Off?",
    blocks: [
      { p: "These terms describe different aspects of stressed credit management." },
      {
        bullets: [
          ["NPA", "Classification of a financial asset as non-performing."],
          ["Loan Restructuring", "Modification of agreed repayment or credit terms."],
          ["One-Time Settlement", "Compromise arrangement to settle outstanding dues."],
          ["Loan Write-Off", "Accounting action to remove an amount from the lender's books."],
          ["Loan Recovery", "Actions taken to recover outstanding dues."],
        ],
      },
      { p: "A technical write-off does not automatically mean that the borrower is released from the repayment obligation. The lender's right to recover the outstanding dues may continue." },
    ],
  },
  documentsSection({
    heading: "Documents for NPA Resolution",
    to: "/requireddocument/npa",
    label: "NPA documents",
    covers: "KYC, loan account and income papers",
  }),
  {
    id: "borrower-steps",
    heading: "What Should Borrowers Do If Repayment Becomes Difficult?",
    blocks: [
      { p: "Borrowers facing repayment difficulties should address the issue as early as possible." },
      { p: "Consider the following steps:" },
      {
        steps: [
          ["Review the Loan Account", "Verify outstanding dues, overdue instalments, interest and other charges."],
          ["Contact the Lender", "Communicate the reasons for repayment difficulty and request an account statement."],
          ["Assess Repayment Capacity", "Prepare a realistic financial plan based on income, business cash flow and existing liabilities."],
          ["Explore Resolution Options", "Ask whether restructuring, rescheduling or a compromise settlement can be considered."],
          ["Review Written Terms", "Understand the total settlement amount, payment deadlines and other conditions before agreeing."],
          ["Maintain Documentation", "Keep payment receipts, lender correspondence and settlement confirmation."],
          ["Seek Professional Advice", "Consult a qualified legal or financial professional where recovery notices, security enforcement or insolvency proceedings are involved."],
        ],
      },
      { p: "Do not rely on verbal settlement promises. Obtain formal written communication from the authorised lender." },
    ],
  },
  {
    id: "prevention",
    heading: "Managing and Preventing NPAs",
    blocks: [
      { p: "Managing stressed loans requires responsible lending, careful credit assessment and regular repayment monitoring." },
      { p: "Financial institutions may use measures such as:" },
      {
        bullets: [
          "Credit risk assessment.",
          "Borrower financial analysis.",
          "Cash-flow monitoring.",
          "Early identification of repayment stress.",
          "Periodic review of credit facilities.",
          "Appropriate collateral evaluation.",
          "Recovery and resolution planning.",
        ],
      },
      { p: "Borrowers can also reduce repayment risk by maintaining emergency reserves, avoiding excessive debt and communicating financial difficulties to lenders promptly." },
      { link: { before: "For general guidance on credit health, see", label: "how to improve your credit score", to: "/how-to-improve-credit-score", after: "and track your loan application at" } },
      { link: { before: "", label: "application status", to: "/application-status", after: "." } },
    ],
  },
  {
    id: "explore",
    heading: "Understand Your Financing Options with Indexia Finance",
    blocks: [
      { p: "Understanding your financial position and existing repayment obligations is an important part of responsible borrowing." },
      { p: "Indexia Finance helps applicants explore suitable financing options through its lending partner network. Any new financing enquiry is subject to the applicant's financial position, existing liabilities, eligibility criteria and the respective lender's policies." },
      { link: { before: "", label: "Explore Financing Options", to: "/contact", after: "| Contact Indexia Finance to discuss your requirement." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best NPA Near Me",
    blocks: [
      { p: "Looking for NPA help near you? An NPA is a loan classification, not a product you can choose. If your loan account is classified as an NPA, contact your lender to understand your account status and the options available. You can also speak with a qualified professional before agreeing to restructuring, settlement or any other resolution. Indexia Finance helps applicants explore new financing options through participating lenders, subject to eligibility and lender approval." },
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
      { p: "This page is intended for general financial information and educational purposes. Classification, restructuring, settlement, recovery and security enforcement are governed by applicable regulatory directions, loan agreements and laws. Indexia Finance is a financing facilitation platform and does not independently classify loan accounts, approve OTS proposals, restructure loans, waive outstanding dues or provide legal representation. All decisions regarding loan accounts and resolution proposals rest with the respective lender or competent authority." },
    ],
  },
]);

const NpaLoanDetail = () => (
  <ShowDetailLayout
    loanName="NPA"
    heroTitle="Non-Performing Assets (NPA)"
    heroSubtitle="Understand NPA Meaning, Classification and Resolution in India"
    bannerTitle="Understand NPA Challenges and Resolution Options"
    seoTitle="NPA in India | Meaning, Classification & Resolution"
    seoDescription="Understand Non-Performing Assets (NPA) in India, including meaning, classification, causes, impact, restructuring, recovery and one-time settlement."
    breadcrumb="Non-Performing Assets (NPA)"
    bannerBg={bannerBg}
    docsHref="/requireddocument/npa"
    applySlug="non-performing-assets"
    seoPath="/non-performing-assets/"
    sections={sections}
    faqs={faqs}
  />
);

export default NpaLoanDetail;
