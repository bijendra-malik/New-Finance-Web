import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/CreditCards-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["How can I apply for a credit card online?", "You can submit an enquiry through Indexia Finance and share your basic details and card requirements. The selected issuer may require additional information, KYC verification and income documents before processing the application."],
  ["What is the eligibility for a credit card?", "Eligibility depends on the card issuer and product. Common factors include age, income, employment or business profile, credit history, existing obligations and documentation."],
  ["Can I apply for a card without an existing card?", "Yes. First-time applicants may be eligible for certain entry-level or secured cards, depending on the issuer's requirements."],
  ["Can salaried employees apply for a credit card?", "Yes. Salaried individuals can apply based on their income, employment details, credit history and the eligibility criteria of the selected card."],
  ["Can self-employed individuals get a credit card?", "Yes. Self-employed applicants may apply using eligible income and business-related documents, subject to the issuer's assessment."],
  ["Can I get a credit card with a low salary?", "Some issuers offer cards with relatively accessible income requirements. Eligibility depends on the specific card, applicant's financial profile and issuer policy. A secured card may also be an option for eligible applicants."],
  ["What is a Lifetime Free Card?", "A Lifetime Free Card generally does not have a joining fee or recurring annual fee, subject to the issuer's terms. Other charges, such as late payment or cash advance fees, may still apply."],
  ["Is a card without an annual fee the same as a lifetime-free card?", "Not necessarily. A card without an annual fee may still have a joining fee. A lifetime-free card generally has neither a joining fee nor an annual membership fee, subject to the issuer's conditions."],
  ["What is a Secured Card?", "A Secured Card is generally issued against a fixed deposit maintained with the issuing bank. The deposit serves as security, and the issuer determines the eligible credit limit and other conditions."],
  ["Can I get a credit card against an FD?", "Some banks offer cards against fixed deposits. The deposit amount, lien conditions, credit limit and eligibility requirements depend on the issuer."],
  ["What is the difference between a cashback card and a rewards card?", "A cashback card provides cashback on eligible transactions, while a rewards card generally provides points or other benefits that can be redeemed according to the issuer's rules."],
  ["What is a business credit card?", "A business credit card is intended for eligible business owners and professionals to manage business-related expenses. Features and eligibility vary across issuers."],
  ["What is a Corporate Card?", "A Corporate Card is generally offered to eligible companies and organisations for authorised business and employee expenses, subject to the issuer's terms."],
  ["Can I get a credit card with a high limit?", "The issuer determines the credit limit after assessing income, credit history, existing obligations and other risk factors. A high limit cannot be guaranteed."],
  ["Does applying for a credit card affect my CIBIL score?", "A formal credit application may result in a credit enquiry by the issuer, which can affect your credit score. Multiple applications within a short period may also be viewed negatively by lenders."],
  ["Does checking card eligibility online affect my credit score?", "It depends on the type of check. An indicative enquiry that does not involve a hard credit enquiry may not affect the score. A formal issuer credit check may create an enquiry on your credit report. Confirm the process before consenting."],
  ["What documents are required to apply for a credit card?", "Common documents include PAN, accepted identity and address proof, and income documents such as salary slips, bank statements or Income Tax Returns. Requirements vary by issuer."],
  ["How can I check my card application status?", "You can check your application status through the issuing bank's or financial institution's official website, application portal or customer service channel using the details requested by the issuer."],
  ["How long does card approval take?", "The processing time depends on the issuer, application details, KYC verification and other checks. There is no guaranteed approval timeline."],
  ["Can I apply for a credit card if I have a low CIBIL score?", "A low credit score may reduce eligibility or affect the available card options. Some issuers may consider secured cards or other factors, but approval remains at the issuer's discretion."],
  ["Can I get a credit card without income proof?", "Some issuers may use an existing banking relationship or other permitted information to assess an applicant. Requirements vary by card and issuer. Applicants should not assume that income documentation will always be waived."],
  ["Does Indexia Finance issue cards directly?", "No. Indexia Finance facilitates credit card enquiries and applications with banks and financial institutions. The issuer independently evaluates applications and decides on approval, credit limit, fees and card terms."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Apply for a Credit Card Online in India",
    blocks: [
      { p: "Looking for a credit card for everyday purchases, shopping, travel, fuel expenses or business payments? The right card can help you manage eligible purchases, access issuer-provided benefits and build a credit history through responsible usage." },
      { p: "Indexia Finance helps individuals and business owners explore card options offered by banks and financial institutions. Whether you are applying for your first card or looking for a card with cashback, reward points, travel benefits or business-related features, you can share your requirements and explore potentially suitable options." },
      { p: "Our online card application process is simple. Share your requirements and compare the cards available for your profile. Check eligibility criteria, joining fees, annual charges, interest rates, reward conditions and other applicable terms before choosing a card." },
      {
        toolCards: [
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
    heading: "What Is a Credit Card?",
    blocks: [
      { p: "A credit card is a payment instrument issued by a bank or authorised card issuer that provides access to a predefined credit limit." },
      { p: "Cardholders can use the available credit for eligible purchases and transactions. The amount spent becomes payable according to the billing cycle and payment due date specified by the issuer." },
      { p: "If the full statement balance is paid by the due date, eligible purchases may benefit from an interest-free period, subject to the issuer's terms. If the outstanding amount is not paid in full, interest and other applicable charges may apply." },
      { p: "Credit cards may offer benefits such as:" },
      {
        bullets: [
          "Cashback on eligible purchases.",
          "Reward points on qualifying transactions.",
          "Travel and lifestyle benefits.",
          "Fuel-related savings or surcharge waivers.",
          "Shopping and entertainment offers.",
          "Business expense management features.",
          "Credit history building through responsible usage.",
        ],
      },
      { p: "Benefits, fees, exclusions and reward conditions vary across issuers and card variants." },
    ],
  },
  {
    id: "types",
    heading: "Types of Credit Cards",
    blocks: [
      { p: "Different cards are designed around different spending habits and financial requirements. Explore the major categories before applying." },
      {
        cards: [
          ["Cashback Card", "Earn cashback on eligible transactions, subject to caps and exclusions.", "cashback"],
          ["Rewards Card", "Earn points on eligible purchases and redeem them as per issuer rules.", "rewards"],
          ["Travel Card", "Get travel rewards, lounge access and partner offers, subject to conditions.", "travel"],
          ["Shopping and Fuel Cards", "Earn rewards and savings on eligible shopping and fuel spends.", "shopping-fuel"],
          ["Lifetime Free Card", "A card with no joining fee or annual fee, as per issuer terms.", "lifetime-free"],
          ["Secured Card", "A card issued against a fixed deposit with the issuing bank.", "secured"],
          ["Business Credit Card", "Manage business expenses with rewards and spending controls.", "business"],
          ["Corporate Card", "A card issued to companies for eligible business expenses.", "corporate"],
        ],
      },
    ],
  },
  {
    id: "cashback", parent: "types",
    heading: "Cashback Card",
    blocks: [
      { p: "A Cashback Card provides cashback on eligible transactions, according to the card's reward structure." },
      { p: "It may be suitable for individuals who regularly spend on shopping, dining, groceries, online purchases or other eligible categories." },
      { p: "Before applying, check:" },
      {
        bullets: [
          "Cashback percentage and eligible categories.",
          "Monthly or annual cashback limits.",
          "Minimum transaction requirements.",
          "Excluded merchant categories.",
          "Redemption conditions.",
          "Joining and annual fees.",
        ],
      },
      { p: "The highest advertised cashback percentage does not necessarily mean the card offers good overall value. Compare cashback card options by their full fees and reward conditions, not by the headline rate alone." },
    ],
  },
  {
    id: "rewards", parent: "types",
    heading: "Rewards Card",
    blocks: [
      { p: "A Rewards Card allows cardholders to earn points or other benefits on eligible purchases." },
      { p: "Accumulated reward points may be redeemable for products, vouchers, travel benefits or other options, depending on the issuer." },
      { p: "Compare the reward earning rate, redemption value, expiry conditions and applicable fees before selecting a card." },
    ],
  },
  {
    id: "travel", parent: "types",
    heading: "Travel Card",
    blocks: [
      { p: "A Travel Card is designed for people who frequently travel for business or personal reasons." },
      { p: "Depending on the card, features may include:" },
      {
        bullets: [
          "Travel reward points or miles.",
          "Airline and hotel-related offers.",
          "Airport lounge access.",
          "Foreign currency transaction benefits.",
          "Travel-related privileges.",
          "Partner discounts.",
        ],
      },
      { p: "Check the conditions attached to lounge access, reward redemption, foreign currency mark-ups and travel benefits. Some privileges may require minimum spending or additional fees." },
    ],
  },
  {
    id: "shopping-fuel", parent: "types",
    heading: "Shopping and Fuel Cards",
    blocks: [
      { p: "A shopping card may offer discounts, vouchers or reward points on eligible online and offline purchases." },
      { p: "A fuel card may offer a surcharge waiver, fuel rewards or cashback at participating fuel stations, subject to monthly limits and exclusions." },
      { p: "Check the annual fee, reward caps, excluded merchants and redemption rules before choosing either card." },
    ],
  },
  {
    id: "lifetime-free", parent: "types",
    heading: "Lifetime Free Card",
    blocks: [
      { p: "A Lifetime Free Card generally does not carry a joining fee or recurring annual fee, subject to the issuer's terms." },
      { p: "It may be suitable for applicants who want to avoid regular card membership charges." },
      { p: "Before applying, confirm whether the card is genuinely lifetime-free and whether any conditions, transaction fees, late payment charges, cash advance fees or other charges still apply." },
      { p: "A lifetime-free card is not necessarily the most rewarding option for every applicant." },
      { p: "Credit cards without an annual fee or joining fee:" },
      { p: "Looking for a credit card without a joining fee? Check the issuer's fee schedule before you apply." },
      { p: "Some cards are offered without an annual membership fee, joining fee or both." },
      { p: "These terms are different:" },
      {
        bullets: [
          "No joining fee: no initial card membership fee is charged.",
          "No annual fee: no recurring yearly membership fee is charged.",
          "Lifetime free: neither joining nor recurring annual membership fees are charged, subject to the issuer's terms.",
        ],
      },
      { p: "Always review the issuer's official fee schedule to understand the charges applicable to the card." },
    ],
  },
  {
    id: "secured", parent: "types",
    heading: "Secured Credit Card or Card Against Fixed Deposit",
    blocks: [
      { p: "A Secured Card is generally issued against a fixed deposit maintained with the issuing bank." },
      { p: "The fixed deposit acts as security for the card facility. The available credit limit and other conditions depend on the issuer's policy and the deposit amount." },
      { p: "A credit card against a fixed deposit may be an option for applicants who:" },
      {
        bullets: [
          "Are applying for their first card.",
          "Have limited credit history.",
          "Do not meet the requirements of certain unsecured cards.",
          "Prefer a card backed by a fixed deposit.",
        ],
      },
      { p: "Important points:" },
      {
        bullets: [
          "A fixed deposit is required.",
          "The issuer determines the eligible credit limit.",
          "The deposit may be subject to a lien or other restrictions.",
          "Missed payments may result in recovery action according to the card agreement.",
          "The card's fees, interest rates and repayment conditions still apply.",
        ],
      },
      { p: "A secured card does not guarantee approval or a particular credit limit." },
    ],
  },
  {
    id: "business", parent: "types",
    heading: "Business Credit Card",
    blocks: [
      { p: "A business credit card is intended for eligible business owners and self-employed professionals who want to manage business-related spending." },
      { p: "Depending on the issuer, features may include:" },
      {
        bullets: [
          "Business expense tracking.",
          "Purchase-related rewards.",
          "Employee or supplementary cards.",
          "Spending controls.",
          "Business-related offers.",
          "Expense management facilities.",
        ],
      },
      { p: "Business owners and MSMEs can also explore cards subject to issuer policies. You can start an online business card enquiry through Indexia Finance." },
      { p: "Eligibility and documentation depend on the business structure, financial profile and issuer's policies." },
      { link: { before: "For business funding, see our", label: "Business Loan", to: "/business-loan", after: "page." } },
    ],
  },
  {
    id: "corporate", parent: "types",
    heading: "Corporate Card",
    blocks: [
      { p: "A corporate credit card is generally designed for companies and organisations to manage authorised employee expenses and business-related payments." },
      { p: "Depending on the issuer's offering, corporate card facilities may include:" },
      {
        bullets: [
          "Employee spending arrangements.",
          "Business travel expenses.",
          "Expense tracking and reporting.",
          "Transaction monitoring.",
          "Corporate spending controls.",
          "Centralised billing arrangements.",
        ],
      },
      { p: "Corporate card facilities may have different application and underwriting requirements from individual cards." },
    ],
  },
  {
    id: "applicants",
    heading: "Credit Cards for Different Applicants",
    blocks: [
      { p: "Issuers assess applicants on income, employment or business continuity, credit history and existing obligations." },
      {
        cards: [
          ["Salaried employees", "Income, employer profile, employment stability, salary account and existing EMIs."],
          ["Self-employed applicants", "Business income, business continuity, ITR, bank statements and credit history."],
          ["Lower incomes", "Eligibility or credit limit may be lower. A secured card against a fixed deposit may be an option."],
          ["First-time applicants", "Entry-level, lifetime-free or secured cards may suit applicants with limited credit history."],
        ],
      },
      { p: "Approval depends on the issuer's eligibility rules and credit assessment." },
    ],
  },
  {
    id: "eligibility",
    heading: "Credit Card Eligibility",
    blocks: [
      { p: "Credit card eligibility differs across banks, issuers and card products. Applicants must meet the conditions of the selected card." },
      { p: "Common eligibility factors include:" },
      {
        bullets: [
          ["Age", "Minimum and maximum age requirements."],
          ["Income", "Salary or business income."],
          ["Employment", "Salaried or self-employed profile."],
          ["Credit score", "Credit history and repayment behaviour."],
          ["Existing obligations", "Loans and other card balances."],
          ["Banking relationship", "Existing account or customer relationship, where relevant."],
          ["Location", "Issuer's serviceable locations."],
          ["Documents", "Availability of identity, address and income proof."],
        ],
      },
      { p: "The issuer may conduct additional credit checks, verification and underwriting before approval. An initial eligibility indication or pre-qualified offer is not final approval." },
      { link: { before: "Learn how credit history works on our", label: "Credit Score", to: "/credit-score", after: "page." } },
    ],
  },
  {
    id: "process", applyOnline: true,
    heading: "Credit Card Application Process",
    blocks: [
      { p: "Applying for a credit card through Indexia Finance involves the following steps:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
          ["Fill the Application Form", "In Credit Card Details, select whether you have an active credit card and choose the bank you wish to apply for. Add income details, existing loans, personal details and residence details."],
          ["Tick the Terms Box", "In the form, tick the Terms of Use and Privacy Policy box. Then click Proceed."],
          ["Check Final Review", "In the Final Review window, check your details. Edit any unlocked section, complete the security check and click Confirm & Proceed."],
          ["Enter Your Credit Score", "Your details are saved for 24 hours and cannot be edited. Enter your credit score from 300 to 900. You can enter it only once."],
          ["Check Your Eligibility Result", "If eligible, our team reviews your application in 2 to 3 working days and contacts you about suitable card options. If not, the screen shows your reapply date."],
          ["Track Your Application", "Click Track my application or open My Applications. Verify with the OTP sent to your mobile to see your status."],
        ],
      },
    ],
  },
  documentsSection({
    to: "/requireddocument/credit-card",
    label: "credit card documents",
    covers: "KYC and income papers",
  }),
  {
    id: "approval",
    heading: "Credit Card Approval and Application Status",
    blocks: [
      { p: "Credit card approval depends on the issuer's internal assessment and the applicant's eligibility." },
      { p: "The issuer may review:" },
      {
        bullets: [
          "Credit score and repayment history.",
          "Monthly income or business income.",
          "Existing credit facilities.",
          "Credit utilisation and outstanding balances.",
          "Employment or business profile.",
          "Accuracy of the submitted information.",
          "KYC and other verification results.",
        ],
      },
      { p: "How to check credit card application status:" },
      { p: "After submitting your application, you may track its status through the issuing bank's or financial institution's official website, application portal, customer service channel or other facility provided by the issuer." },
      { p: "You may need your application reference number, registered mobile number or other verification details." },
      { p: "Indexia Finance may assist with application-related coordination where applicable, but the issuer controls the application status and final decision." },
      { link: { before: "You can also check your card application status on the", label: "Application Status", to: "/application-status", after: "page." } },
    ],
  },
  {
    id: "high-limit",
    heading: "Credit Cards with a High Limit",
    blocks: [
      { p: "A credit limit is the maximum amount an issuer allows a cardholder to use through the card, subject to the card agreement." },
      { p: "The issuer determines the credit limit based on factors such as:" },
      {
        bullets: [
          "Monthly or annual income.",
          "Existing credit obligations.",
          "Credit score and repayment history.",
          "Banking relationship.",
          "Credit utilisation.",
          "Internal risk assessment.",
          "Selected card variant.",
        ],
      },
      { p: "Applicants seeking a credit card with a high limit should provide accurate income and financial information. A higher limit is not guaranteed and remains subject to issuer approval." },
    ],
  },
  {
    id: "benefits",
    heading: "Credit Card Offers and Benefits",
    blocks: [
      { p: "The benefits of a credit card vary by issuer, card category and card variant." },
      { p: "Credit card offers may vary depending on the issuer, card category, merchant, promotional period and transaction type." },
      { p: "Common offer categories include:" },
      {
        bullets: [
          "Shopping discounts.",
          "Cashback promotions.",
          "Dining offers.",
          "Travel-related benefits.",
          "Fuel-related benefits.",
          "Entertainment offers.",
          "Reward point promotions.",
          "Partner merchant discounts.",
        ],
      },
      { p: "Before using an offer, check its validity period, minimum transaction value, maximum discount, eligible card variants, exclusions and redemption conditions." },
    ],
  },
  {
    id: "choose",
    heading: "How to Choose the Right Credit Card",
    blocks: [
      { p: "The most suitable card depends on your spending habits, income, financial requirements and ability to repay the bill." },
      { p: "Consider the following before applying:" },
      {
        steps: [
          ["Spending Category", "Identify whether you spend more on shopping, travel, fuel, groceries, dining or business purchases."],
          ["Joining and Annual Fees", "Compare recurring fees and the conditions for fee waivers."],
          ["Rewards and Cashback", "Review actual reward value, caps, exclusions and redemption rules."],
          ["Interest Rate", "Understand the applicable finance charges if you carry an unpaid balance."],
          ["Other Charges", "Check late payment charges, cash advance fees, foreign currency mark-ups and other fees."],
          ["Credit Limit", "Consider a limit that is appropriate for your financial situation."],
          ["Issuer Requirements", "Confirm that you meet the eligibility criteria before submitting an application."],
        ],
      },
      { p: "A credit card with more benefits is not automatically the better option. Compare its total fees and benefits against your actual usage." },
    ],
  },
  {
    id: "responsible-use",
    heading: "Important Things to Know Before Using a Credit Card",
    blocks: [
      { p: "A credit card provides access to borrowed funds, not additional income. Responsible usage is important to avoid unnecessary interest and debt." },
      {
        bullets: [
          "Pay the total statement balance by the due date whenever possible.",
          "Avoid relying on minimum payments, as the remaining balance may attract interest.",
          "Check the interest rate and applicable charges before making transactions.",
          "Avoid unnecessary cash withdrawals using a credit card.",
          "Keep credit utilisation within a manageable range.",
          "Review statements and report unauthorised transactions promptly.",
          "Never share your PIN, CVV, OTP or online banking credentials.",
          "Read the issuer's cardholder agreement and applicable fee schedule.",
        ],
      },
      { p: "Paying only the minimum amount due can result in interest charges and a longer repayment period. The interest-free period on new purchases may also be affected when previous statement balances remain unpaid, depending on issuer terms." },
      { p: "Credit card vs debit card: a debit card uses your own money from your bank account. A credit card uses borrowed funds and may help you build a credit history through responsible usage." },
      { link: { before: "See our", label: "How to Improve Credit Score", to: "/how-to-improve-credit-score", after: "guide for more tips." } },
    ],
  },
  {
    id: "assistance",
    heading: "How Indexia Finance Helps",
    blocks: [
      { p: "Indexia Finance facilitates credit card enquiries and applications with banks and financial institutions." },
      { p: "Whether you are a salaried employee, self-employed professional, first-time applicant or business owner, you can share your requirements to explore potentially suitable card options." },
      { p: "Application assistance may include:" },
      {
        serviceCards: [
          "Understanding your card requirements.",
          "Identifying potentially relevant card categories.",
          "Explaining general eligibility and documentation requirements.",
          "Assisting with application submission.",
          "Helping with application-related coordination, where applicable.",
        ],
      },
      { p: "Our application support team helps with forms and document checks." },
      { p: "Indexia Finance does not issue cards or independently determine credit limits, interest rates, fees or approvals. The issuing bank or financial institution evaluates each application and makes the final decision." },
    ],
  },
  {
    id: "near-me",
    heading: "Best Credit Card Near Me",
    blocks: [
      { p: "Looking for the best credit card near me? Indexia Finance helps you explore card options from banks and financial institutions based on your location and profile. Compare joining fees, annual charges, reward terms and interest rates before you choose. The right card depends on your spending habits and repayment capacity. The issuer makes the final decision." },
    ],
  },
  {
    id: "faq",
    heading: "Frequently Asked Questions About Credit Cards",
    blocks: [{ bullets: faqs }],
  },
  {
    id: "disclaimer",
    heading: "Important Disclaimer",
    blocks: [
      { p: "Credit card applications are subject to the issuing bank's or financial institution's eligibility criteria, KYC verification, credit assessment and approval. Card features, interest rates, fees, credit limits, reward programmes and benefits vary by issuer and card variant. Indexia Finance does not guarantee card approval, a specific credit limit or any particular card benefit." },
    ],
  },
]);

const CreditCardDetail = () => (
  <ShowDetailLayout
    loanName="Credit Card"
    heroTitle="Credit Card"
    heroSubtitle="Explore Credit Cards and Apply Online in India"
    bannerTitle="Discover Credit Cards That Match Your Spending Needs"
    seoTitle="Credit Card in India | Apply Online & Explore Benefits"
    seoDescription="Apply online for the best credit card in India with lifetime free cards, instant approval, easy eligibility, cashback, rewards, high limits and no annual fee."
    breadcrumb="Credit Card"
    bannerBg={bannerBg}
    docsHref="/requireddocument/credit-card"
    applySlug="credit-card"
    seoPath="/credit-card/"
    sections={sections}
    faqs={faqs}
  />
);

export default CreditCardDetail;
