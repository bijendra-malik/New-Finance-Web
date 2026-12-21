import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/Education-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["How can I apply for a loan online?", "You can submit an enquiry through Indexia Finance with your course, institution, country and estimated funding details. The receiving bank or NBFC may request additional documents and verification before processing the application."],
  ["What is the eligibility?", "Eligibility depends on the student's academic record, admission status, institution, course, co-applicant's income and credit history, loan amount and lender-specific conditions."],
  ["Can I get a loan without collateral?", "Yes. Some banks and NBFCs offer collateral-free loans for eligible students, courses and institutions. Availability and funding limits depend on the lender and applicable scheme conditions."],
  ["What is the difference between a secured and an unsecured loan?", "A secured loan requires acceptable collateral, such as property or a fixed deposit. An unsecured loan does not require tangible collateral, although a co-applicant or financial support may still be required."],
  ["Can I get a loan for studying abroad?", "Yes. Banks and NBFCs offer overseas education financing for eligible courses and institutions. Funding may cover tuition, accommodation, living expenses, travel and other approved costs."],
  ["Which countries can I explore for an overseas education loan?", "Depending on participating lenders, students may explore financing for the USA, UK, Canada, Australia, Germany, France, Ireland, New Zealand and other destinations."],
  ["Can I get a loan for an MBA?", "Yes. Eligible MBA programmes in India and abroad may qualify for education financing, subject to the institution, course, applicant profile and lender policies."],
  ["Can I get a loan for MS abroad?", "Some lenders offer education financing for eligible MS programmes at approved foreign universities. Loan terms depend on the course, institution, country and applicant's financial profile."],
  ["Can I get a loan for medical or engineering studies?", "Yes. Eligible medical and engineering programmes may be financed by banks and NBFCs, subject to institution recognition, course eligibility and lender requirements."],
  ["Can I get a loan for a private college?", "Some lenders finance eligible programmes at private colleges and universities. The institution and course must meet the lender's requirements."],
  ["What expenses are covered under a loan?", "Eligible expenses may include tuition, admission, examination, hostel, living, books, equipment, travel, insurance and other approved academic expenses."],
  ["Is a co-applicant required for a loan?", "Many loan products require a parent, guardian or another eligible person as a co-applicant. The exact requirement depends on the lender and scheme."],
  ["What documents are required for a loan?", "Common documents include student identity proof, academic records, admission letter, course fee structure, co-applicant identity and income documents, and bank statements. Additional collateral or overseas study documents may be required."],
  ["What is the interest rate?", "The interest rate varies depending on the lender, course, institution, loan amount, security, co-applicant profile and applicable scheme."],
  ["What is a moratorium period?", "A moratorium is a period during which regular principal repayment is deferred, often covering the study period and an additional period after course completion. Interest may continue to accrue during this period, depending on the loan terms."],
  ["Does interest accrue during the study period?", "Interest may accrue during the study period and moratorium. Whether it must be paid periodically or is added to the outstanding balance depends on the lender's terms."],
  ["How long is the repayment tenure?", "Repayment tenure varies by lender and loan scheme. Some loan schemes provide repayment periods extending up to 15 years after the moratorium, subject to applicable conditions."],
  ["How can I calculate my EMI?", "You can estimate your EMI using the loan amount, annual interest rate and repayment tenure. For accurate planning, also consider interest accrued during the moratorium and any amount capitalised before regular repayment begins."],
  ["Can I get a loan for the USA without collateral?", "Some lenders offer collateral-free financing for selected institutions and eligible applicants. The loan amount, course, university and co-applicant's financial profile may affect eligibility."],
  ["Can female students get an interest concession?", "Some lenders may offer interest concessions to eligible female students under specific schemes. Availability and conditions vary, so confirm the benefit with the lender."],
  ["Can I get a loan without a co-applicant?", "Co-applicant requirements depend on the lender and loan product. Many loan schemes require a co-applicant, although certain products may have different arrangements."],
  ["How much education loan can I get?", "The loan amount depends on the total eligible education expenses, course, institution, applicant's profile, co-applicant's financial position, collateral and lender policies. There is no single maximum amount applicable to every loan."],
  ["How long does loan approval take?", "Processing time depends on the lender, course, institution verification, document completeness, collateral checks and other formalities. Approval within a fixed period cannot be guaranteed."],
  ["Does Indexia Finance provide loans directly?", "No. Indexia Finance facilitates loan enquiries and applications with banks and NBFCs. The receiving lender independently evaluates the application and decides on sanction, interest rate, loan amount and disbursement."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Education Loan in India",
    blocks: [
      { p: "Planning to pursue higher education in India or overseas? A loan can help finance tuition fees, accommodation, academic expenses and other eligible costs associated with your studies." },
      { p: "Indexia Finance helps students and families explore education financing options from banks and NBFCs. Whether you are planning an MBA, MS, engineering, medical or other professional course, you can submit your requirements and explore potentially suitable loan options." },
      { p: "From domestic education financing to overseas education loans for destinations such as the USA, UK, Canada and Australia, explore available options based on your course, institution, financial profile and lender requirements." },
      {
        toolCards: [
          {
            title: "Eligibility Calculator",
            description: "Check how much you may be eligible to borrow before you apply.",
            to: "/eligibility-calculator/education-loan",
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
      { cta: { label: "Apply Online for a loan", note: "Share your course and funding details to explore options." } },
    ],
  },
  {
    id: "what-is",
    heading: "What Is an Education Loan?",
    blocks: [
      { p: "A loan is a financing facility that helps students meet the expenses associated with higher education." },
      { p: "Banks and NBFCs may finance eligible academic and related expenses, subject to their individual policies and the applicant's profile." },
      { p: "A loan may cover:" },
      {
        bullets: [
          "Tuition and admission fees.",
          "Examination, laboratory and library fees.",
          "Hostel and accommodation expenses.",
          "Books, stationery and study materials.",
          "Computers, laptops and other required equipment.",
          "Travel expenses for eligible overseas courses.",
          "Insurance and other eligible course-related costs.",
          "Other expenses approved by the lender.",
        ],
      },
      { p: "The approved loan amount depends on the total eligible education cost, course and institution, applicant's profile, co-applicant's financial position, available security and lender policies." },
    ],
  },
  {
    id: "types",
    heading: "Types of Education Loans",
    blocks: [
      { p: "Education financing requirements differ depending on where you plan to study, the course you choose and the amount of funding required." },
      {
        cards: [
          ["Loan for Studies in India", "Finance eligible undergraduate, postgraduate and professional programmes in India."],
          ["Study Abroad Loan", "Finance eligible higher education at recognised foreign universities."],
          ["Overseas Loan", "Explore funding for eligible programmes outside India."],
          ["Loan Without Collateral", "Unsecured financing for qualifying students, courses and institutions."],
          ["Secured Loan", "Financing backed by property, fixed deposits or other accepted collateral."],
        ],
      },
    ],
  },
  {
    id: "india-studies",
    heading: "Education Loan for Studies in India",
    blocks: [
      { p: "A loan for studies in India helps students finance eligible undergraduate, postgraduate, professional and other higher education programmes offered by recognised institutions." },
      { p: "Eligible expenses may include:" },
      {
        bullets: [
          "College or university tuition fees.",
          "Admission and examination fees.",
          "Hostel and accommodation charges.",
          "Books and academic materials.",
          "Laboratory and library fees.",
          "Computers and required equipment.",
          "Other eligible expenses related to course completion.",
        ],
      },
      { p: "The lender may assess the institution, course, admission status, academic record, co-applicant profile and repayment capacity." },
    ],
  },
  {
    id: "study-abroad",
    heading: "Study Abroad and Overseas Education Loans",
    blocks: [
      { p: "A study abroad loan helps students finance eligible higher education programmes at recognised foreign universities and institutions." },
      { p: "Overseas education may involve costs beyond tuition fees, including accommodation, travel, insurance and living expenses." },
      { p: "Depending on the lender and scheme, eligible expenses may include:" },
      {
        bullets: [
          "University tuition fees.",
          "Accommodation and hostel charges.",
          "Living expenses.",
          "Airfare and eligible travel costs.",
          "Health and overseas student insurance.",
          "Examination, laboratory, books and study equipment costs.",
          "Other approved academic expenses.",
        ],
      },
      { p: "Students may explore financing for destinations such as the USA, UK, Canada, Australia, Germany, France, Ireland and New Zealand, subject to the lender's approved institution list." },
      { p: "The loan amount, margin, collateral requirement and disbursement schedule depend on the lender's assessment of the course, institution, applicant profile and co-applicant." },
    ],
  },
  {
    id: "secured",
    heading: "Secured Education Loan",
    blocks: [
      { p: "A secured loan involves providing acceptable collateral as security for the loan." },
      { p: "Depending on the lender, acceptable security may include:" },
      {
        bullets: [
          "Residential or commercial property.",
          "Fixed deposits.",
          "Other assets accepted under the lender's policy.",
        ],
      },
      { p: "The lender may evaluate the ownership, market value, legal status and acceptability of the proposed collateral." },
      { p: "A secured loan may be considered for higher funding requirements or where the selected lender's scheme requires security." },
    ],
  },
  {
    id: "unsecured",
    heading: "Unsecured Education Loan",
    blocks: [
      { p: "An unsecured loan does not require tangible collateral security. However, the lender may still require a co-applicant or financial support from a parent or guardian." },
      { p: "Unsecured loan eligibility may depend on the student's admission, course, institution, academic profile, co-applicant's income and credit history." },
      { p: "The availability of such loans and the approved amount vary across lenders." },
    ],
  },
  {
    id: "higher-studies",
    heading: "Loans for Different Courses",
    blocks: [
      { p: "Education loans may be available for various academic and professional programmes, subject to the lender's eligibility criteria." },
      {
        cards: [
          ["MBA", "Finance tuition, admission, accommodation and other eligible costs for MBA courses in India or abroad."],
          ["MS Abroad", "Cover eligible tuition, living, travel and academic costs for MS programmes abroad."],
          ["Medical Studies", "Finance eligible recognised undergraduate and postgraduate medical programmes."],
          ["Engineering", "Finance tuition, laboratory, equipment and hostel costs for eligible engineering courses."],
          ["Post-Graduation", "Support master's degrees, postgraduate diplomas and other eligible programmes."],
          ["College Students", "Finance eligible undergraduate programmes, including tuition and accommodation."],
        ],
      },
      { p: "Finance for international studies and eligible private colleges depends on the institution, course, applicant profile and lender policies." },
    ],
  },
  {
    id: "eligibility",
    heading: "Education Loan Eligibility",
    blocks: [
      { p: "Education loan eligibility varies depending on the bank or NBFC, course, institution, loan amount and whether the student plans to study in India or abroad." },
      { p: "Common eligibility factors include:" },
      {
        bullets: [
          "Nationality: applicant's citizenship and applicable scheme requirements.",
          "Admission: confirmed admission to an eligible institution.",
          "Course: recognition, duration and academic level.",
          "Academic record: previous qualifications and performance.",
          "Age: lender-specific age requirements.",
          "Co-applicant: income, credit history and financial stability.",
          "Loan amount: total eligible education expenses.",
          "Security: collateral or guarantee requirements, where applicable.",
          "Repayment capacity: financial profile of the co-applicant and other relevant factors.",
        ],
      },
      { p: "Eligibility for Studies in India:" },
      { p: "Applicants may be required to have secured admission to an eligible higher education programme at a recognised institution." },
      { p: "The lender may assess academic records, course details, institution recognition and the financial profile of the student and co-applicant." },
      { p: "Eligibility for Studies Abroad:" },
      { p: "For overseas education, lenders may additionally consider:" },
      {
        bullets: [
          "Admission letter from the foreign university.",
          "Country and institution.",
          "Course duration and programme details.",
          "Estimated cost of attendance.",
          "Visa-related documents, where applicable.",
          "Co-applicant's income and credit profile.",
          "Collateral and margin requirements, if applicable.",
        ],
      },
      { p: "Meeting general eligibility conditions does not guarantee loan approval." },
      { link: { before: "Check indicative eligibility with our", label: "Eligibility Calculator", to: "/eligibility-calculator/education-loan", after: "before you apply." } },
      { cta: { label: "Apply Now", note: "Share your course and co-applicant details to start your enquiry." } },
    ],
  },
  {
    id: "interest-rate",
    heading: "Education Loan Interest Rate",
    blocks: [
      { p: "The education loan interest rate is the rate charged by the bank or NBFC on the sanctioned loan amount." },
      { p: "Interest rates vary across lenders and may depend on:" },
      {
        bullets: [
          "Course and institution.",
          "Country of study.",
          "Loan amount.",
          "Secured or unsecured loan structure.",
          "Co-applicant's credit history.",
          "Co-applicant's income and financial profile.",
          "Repayment tenure.",
          "Applicable lender scheme and concessions.",
        ],
      },
      { p: "Some lenders may offer interest concessions to eligible students, including concessions under specific schemes or categories. Such benefits are subject to the lender's terms and should not be assumed to apply universally." },
      { p: "Factors that affect education loan interest rates:" },
      { p: "1. Credit Profile: the credit history of the co-applicant and other relevant applicants may influence the lender's assessment." },
      { p: "2. Course and Institution: some lenders may offer different terms depending on the course, institution and academic programme." },
      { p: "3. Collateral: secured and unsecured loans may have different pricing and eligibility conditions." },
      { p: "4. Loan Amount: the amount requested and the funding structure may affect the applicable loan terms." },
      { p: "5. Repayment Tenure: the selected repayment period affects the EMI and total interest payable." },
      { p: "Compare the interest rate, processing charges, repayment conditions, moratorium terms and total cost before selecting a loan." },
    ],
  },
  {
    id: "collateral-conditions",
    heading: "Collateral-Free Education Loans",
    blocks: [
      { p: "Students often search for a loan without collateral or security when they do not want to pledge property or other assets." },
      { p: "Collateral-free education financing may be available under certain bank schemes and lender-specific products. A study abroad loan without collateral may be possible with a strong co-applicant." },
      { p: "For scheduled commercial banks, RBI's published guidance includes a requirement not to obtain collateral security for loans up to ₹4 lakh. The IBA Model Loan Scheme and applicable credit guarantee coverage contain additional provisions for eligible loans up to ₹7.5 lakh." },
      { p: "These provisions should not be treated as a guarantee that every student will receive a collateral-free loan. Scheme eligibility, co-applicant requirements, guarantee coverage and lender policies still apply." },
      { p: "For higher loan amounts, some lenders may offer collateral-free financing for selected institutions or courses, while others may require acceptable security." },
      { p: "Always confirm the exact collateral and guarantee conditions with the receiving lender." },
    ],
  },
  {
    id: "expenses",
    heading: "Loan Amount and Covered Expenses",
    blocks: [
      { p: "The total loan requirement should be calculated using the eligible cost of the course and related expenses, not only the tuition fee." },
      { p: "Depending on the lender's policy, the following components may be considered:" },
      {
        bullets: [
          ["Course Fees", "Tuition, admission and academic fees."],
          ["Hostel and Living Costs", "Accommodation, food and approved living expenses."],
          ["Academic Expenses", "Books, examination, laboratory and library fees."],
          ["Equipment", "Laptop, computer, instruments and other required equipment."],
          ["Travel", "Eligible travel costs for overseas education."],
          ["Insurance", "Eligible student or overseas health insurance."],
          ["Other Expenses", "Approved study tours, project work and thesis expenses."],
          ["Scholarships and Grants", "Amounts deducted from the total funding requirement."],
        ],
      },
      { p: "Indicative funding requirement:" },
      { p: "Total Education Cost = Course Fees + Eligible Hostel and Living Costs + Other Eligible Expenses − Scholarships and Grants" },
      { p: "The resulting figure is an estimated funding requirement, not a guaranteed sanctioned loan amount. The lender may apply margin requirements, expense limits, institution-specific conditions and other eligibility checks." },
      { p: "Example of Funding Requirement:" },
      { p: "Suppose a student plans to pursue a postgraduate course abroad with the following estimated expenses:" },
      {
        bullets: [
          ["Tuition Fees", "₹20,00,000."],
          ["Hostel and Living Costs", "₹8,00,000."],
          ["Travel and Insurance", "₹2,00,000."],
          ["Other Eligible Academic Expenses", "₹1,00,000."],
          ["Total Estimated Expenses", "₹31,00,000."],
          ["Scholarship or Grant", "₹3,00,000."],
          ["Indicative Funding Requirement", "₹28,00,000."],
        ],
      },
      { p: "The lender will determine the eligible loan amount after reviewing the documents, expense limits, margin contribution and applicant's profile." },
    ],
  },
  {
    id: "emi-calculator",
    heading: "EMI Calculator",
    blocks: [
      { p: "An EMI Calculator helps students and families estimate their future monthly repayment obligations." },
      { p: "The EMI depends on:" },
      {
        bullets: [
          "Principal loan amount.",
          "Applicable interest rate.",
          "Repayment tenure.",
          "Repayment commencement date.",
          "Moratorium and interest treatment.",
          "Any interest capitalised during the study period.",
        ],
      },
      { p: "Loan EMI Formula:" },
      { p: "For a standard reducing-balance repayment:" },
      { p: "EMI = P × R × (1 + R)^N / [(1 + R)^N − 1]" },
      { p: "Where:" },
      {
        bullets: [
          "P = Principal amount.",
          "R = Monthly interest rate (annual interest rate divided by 12 × 100).",
          "N = Total number of monthly instalments.",
        ],
      },
      { p: "Illustrative EMI Example:" },
      { p: "Assume the following:" },
      {
        bullets: [
          ["Loan Amount", "₹20,00,000."],
          ["Annual Interest Rate", "10% (illustrative)."],
          ["Repayment Tenure", "10 years."],
          ["Estimated Monthly EMI", "₹26,430."],
          ["Approximate Total Repayment", "₹31,71,600."],
          ["Approximate Interest", "₹11,71,600."],
        ],
      },
      { p: "This example assumes that repayment begins immediately on the stated principal, at a constant reducing-balance rate, with no additional capitalisation, fees or rate changes." },
      { p: "Important: Education loans may include a moratorium period during which repayment of principal is deferred. Interest may continue to accrue during this period. Depending on the lender's terms and payments made by the borrower, accrued interest may be payable separately or added to the outstanding loan balance. Therefore, the actual EMI after the moratorium may be different from the simple example above." },
      { p: "Use the EMI Calculator to estimate repayment based on the applicable lender terms." },
      { link: { before: "Open our", label: "EMI Calculator", to: "/emi-calculator", after: "to estimate your EMI." } },
    ],
  },
  {
    id: "moratorium",
    heading: "Loan Moratorium and Repayment",
    blocks: [
      { p: "Many loan products provide a moratorium period during which regular principal repayment is deferred." },
      { p: "The moratorium period may cover the course duration and an additional period after course completion, depending on the lender's scheme." },
      { p: "However, a moratorium does not necessarily mean that interest is waived." },
      { p: "Before accepting a loan, confirm:" },
      {
        bullets: [
          "When interest starts accruing.",
          "Whether interest must be paid during the study period.",
          "Whether unpaid interest is capitalised.",
          "When regular EMI repayment begins.",
          "The total repayment tenure.",
          "Whether part-prepayment is permitted.",
          "Applicable prepayment or foreclosure charges.",
        ],
      },
      { p: "Some loan schemes provide repayment periods extending up to 15 years after the moratorium, but the actual tenure depends on the lender and product." },
      { link: { before: "Reviewing an existing loan? See our", label: "Loan Balance Transfer", to: "/balance-transfer", after: "page." } },
    ],
  },
  documentsSection({
    to: "/requireddocument/education-loan",
    label: "education loan documents",
    covers: "KYC, admission, course fee and co-applicant papers",
  }),
  {
    id: "process",
    heading: "Loan Application Process",
    blocks: [
      { p: "Applying for a loan through Indexia Finance involves the following steps:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
          ["Fill the Application Form", "Enter the loan amount, tenure, country, field of study, course name, university, institute name, enrollment status, course duration and education cost. Add income details for self, father or mother, existing loans, student personal and residence details, and parent details."],
          ["Tick the Terms Box", "In the form, tick the Terms of Use and Privacy Policy box. Then click Proceed."],
          ["Check Final Review", "In the Final Review window, check your details. Edit any unlocked section, complete the security check and click Confirm & Proceed."],
          ["Enter Your Credit Score", "Your details are saved for 24 hours and cannot be edited. Enter your credit score from 300 to 900. You can enter it only once."],
          ["Check Your Eligibility Result", "If eligible, our team completes due diligence in 2 to 3 working days and contacts you. If not, the screen shows your reapply date."],
          ["Track Your Application", "Click Track my application or open My Applications. Verify with the OTP sent to your mobile to see your status."],
        ],
      },
    ],
  },
  {
    id: "assistance",
    heading: "Loan Assistance Through Indexia Finance",
    blocks: [
      { p: "As an education finance facilitator, Indexia Finance facilitates loan enquiries and applications with banks and NBFCs." },
      { p: "Whether you are planning to study in India or abroad, you can share your education financing requirements to explore potentially suitable loan options." },
      { p: "Our application assistance may include:" },
      {
        serviceCards: [
          "Understanding your course and funding requirements.",
          "Reviewing the estimated education expenses.",
          "Explaining general eligibility conditions.",
          "Identifying potentially relevant lender options.",
          "Assisting with application documentation.",
          "Helping you understand collateral and repayment requirements.",
          "Coordinating application-related communication, where applicable.",
        ],
      },
      { p: "Indexia Finance also explains the process in simple words. Where applicable, our team coordinates with lenders as an agent or DSA, subject to the relevant lender agreement and authorisation." },
      { p: "Our team can also help with overseas study costs and paperwork. We can explain online application options and financing for studies abroad." },
      { p: "Indexia Finance is a loan facilitation platform. It does not independently sanction or disburse loans. The receiving bank or NBFC evaluates each application and determines the final eligibility, loan amount, interest rate, security requirements, terms, approval and disbursement." },
    ],
  },
  {
    id: "countries",
    heading: "Education Loans for Popular Destinations",
    blocks: [
      { p: "Students planning to pursue higher education in popular international destinations may explore overseas education financing." },
      { p: "Loan for USA: students admitted to eligible universities in the United States may explore financing for tuition, accommodation, living expenses, travel and other eligible academic costs." },
      { p: "Loan for UK: students planning to study in the United Kingdom can explore loan options based on the university, programme duration, tuition fees and living expenses." },
      { p: "Loan for Canada: students admitted to eligible Canadian institutions may explore financing for tuition, accommodation and other approved expenses, subject to lender policies." },
      { p: "Loan for Australia: students planning to pursue higher studies in Australia may explore funding options based on the course, institution, estimated cost and applicant profile." },
      { p: "Country-specific eligibility, accepted institutions, funding limits and documentation vary by lender. Confirm the applicable requirements before making financial commitments." },
    ],
  },
  {
    id: "choose",
    heading: "How to Choose the Right Loan Provider",
    blocks: [
      { p: "Selecting a loan is a long-term financial decision. Compare the complete loan terms rather than focusing only on the advertised interest rate." },
      { p: "Consider the following factors:" },
      {
        steps: [
          ["Interest Rate", "Compare the applicable rate and whether it is fixed or floating."],
          ["Collateral Requirement", "Confirm whether the loan requires property, a fixed deposit or another form of security."],
          ["Co-Applicant Conditions", "Understand who can act as a co-applicant and what financial documents are required."],
          ["Margin Contribution", "Check how much of the education cost must be funded from personal resources."],
          ["Eligible Expenses", "Confirm whether tuition, accommodation, travel and other costs are covered."],
          ["Moratorium", "Understand when repayment begins and how interest is treated during the study period."],
          ["Repayment Tenure", "Compare the total repayment period and EMI."],
          ["Processing Charges", "Check applicable processing and other fees."],
          ["Disbursement", "Confirm how and when funds are released to the institution or other eligible recipients."],
          ["Prepayment Terms", "Review conditions for making early repayments."],
        ],
      },
      { p: "The most suitable loan depends on the student's requirements, the total cost of education and the lender's terms." },
      { link: { before: "For other funding needs, see our", label: "Personal Loan", to: "/personal-loan", after: ", " } },
      { link: { before: "", label: "Home Loan", to: "/home-loan", after: ", " } },
      { link: { before: "", label: "Loan Against Property", to: "/loan-against-property", after: "or " } },
      { link: { before: "", label: "Credit Card", to: "/credit-card", after: "pages." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best education loan near me",
    blocks: [
      { p: "Looking for the best education loan near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
    ],
  },
  {
    id: "faq",
    heading: "Frequently Asked Questions",
    blocks: [{ bullets: faqs }],
  },
  {
    id: "disclaimer",
    heading: "Important Disclaimer",
    blocks: [
      { p: "All loan options are subject to the receiving bank's or NBFC's eligibility criteria, verification, internal policies and approval. Interest rates, funding limits, collateral requirements, margin contributions, moratorium periods, repayment tenures and charges may vary. Indexia Finance does not guarantee loan approval or a specific loan amount." },
    ],
  },
]);

const EducationLoanDetail = () => (
  <ShowDetailLayout
    loanName="Education Loan"
    heroTitle="Education Loan"
    heroSubtitle="Explore Education Financing for Studies in India and Abroad"
    bannerTitle="Make Higher Education More Accessible With the Right Funding"
    seoTitle="Education Loan in India | Study in India & Abroad"
    seoDescription="Unsecured best education loan near me in India for higher studies and study abroad with low interest rates, no collateral, easy eligibility and online approval."
    breadcrumb="Education Loan"
    bannerBg={bannerBg}
    docsHref="/requireddocument/education-loan"
    applySlug="education-loan"
    seoPath="/education-loan/"
    sections={sections}
    faqs={faqs}
  />
);

export default EducationLoanDetail;
