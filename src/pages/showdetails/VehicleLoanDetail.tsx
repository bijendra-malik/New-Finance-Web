import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/vehicle-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is a vehicle loan?", "It is a financing facility that helps individuals or businesses purchase eligible vehicles by borrowing a portion of the purchase cost and repaying it through EMIs."],
  ["Can I apply online?", "Yes. You can submit an enquiry online through Indexia Finance. The receiving lender may require additional documents and verification before making a decision."],
  ["What is the interest rate?", "The interest rate varies depending on the lender, applicant's credit profile, vehicle category, loan amount, tenure and other applicable factors."],
  ["How is eligibility calculated?", "Lenders generally consider income, existing EMIs, credit history, employment or business stability, vehicle value, down payment and repayment capacity."],
  ["Can salaried individuals apply?", "Yes. Salaried applicants may apply based on their income, employment stability, credit profile and the lender's eligibility criteria."],
  ["Can self-employed individuals apply for vehicle finance?", "Yes. Self-employed applicants may explore vehicle financing by providing income and business-related documents, subject to lender requirements."],
  ["Can I apply for a new car?", "Yes. Eligible applicants can explore financing for new cars through banks and NBFCs, subject to their policies and vehicle eligibility."],
  ["Can I get a used car loan?", "Yes. Some lenders provide financing for eligible pre-owned vehicles. The vehicle's age, condition, valuation and ownership records may affect eligibility."],
  ["What is the difference between a used and a new car loan?", "A new car loan finances a brand-new vehicle, while a used car loan finances an eligible previously owned vehicle. Interest rates, tenure, funding limits and documentation may differ."],
  ["Can I apply for a two-wheeler loan?", "Yes. Eligible applicants can explore financing for motorcycles and scooters through participating banks and NBFCs."],
  ["What is a commercial vehicle loan?", "It finances vehicles used for business activities such as transportation, logistics, passenger services and goods delivery."],
  ["Can I get a truck loan for my transport business?", "Eligible individuals and businesses may explore truck financing based on their business profile, vehicle requirements, income and lender policies."],
  ["Is financing available for heavy commercial vehicles?", "Some lenders provide financing for eligible heavy commercial vehicles. The vehicle category, business experience, financial profile and lender scheme determine availability."],
  ["Can I get financing for a used commercial vehicle?", "Some banks and NBFCs offer used commercial vehicle loans. Vehicle age, condition, valuation, ownership records and applicant eligibility may be considered."],
  ["What is fleet finance?", "Fleet finance is a financing arrangement that helps eligible businesses acquire multiple vehicles for commercial operations, subject to the lender's product and assessment."],
  ["What documents are required?", "Common documents include PAN, identity and address proof, income documents, bank statements and vehicle-related records. Commercial applicants may need additional business documents."],
  ["Can I get 100% vehicle financing?", "Funding limits vary by lender, vehicle category, vehicle valuation and applicant eligibility. Full financing is not guaranteed and the borrower may need to contribute a down payment."],
  ["How can I calculate my EMI?", "You can estimate your EMI using the principal amount, annual interest rate and repayment tenure through our EMI Calculator."],
  ["Does a higher down payment reduce my EMI?", "Generally, a higher down payment reduces the loan principal, which can reduce the EMI and total interest payable, assuming the interest rate and tenure remain unchanged."],
  ["How long does approval take?", "The processing timeline depends on the lender, applicant verification, documentation, vehicle checks and other formalities. Approval is not guaranteed within a fixed period."],
  ["Can I get a loan with a low CIBIL score?", "A low credit score may affect eligibility, interest rates or the amount offered. Some lenders may consider other aspects of the applicant's financial profile, but approval depends on their policies."],
  ["Does Indexia Finance provide loans directly?", "No. Indexia Finance facilitates loan enquiries and applications with banks and NBFCs. The receiving lender independently evaluates and decides on the application."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Vehicle Loan in India",
    blocks: [
      { p: "Planning to purchase a new car, a pre-owned vehicle, a two-wheeler or a commercial vehicle for your business? A suitable loan can help you finance the purchase while spreading the cost across manageable monthly instalments." },
      { p: "Indexia Finance helps individuals, professionals and businesses explore vehicle financing options from banks and NBFCs. Whether you need a new car, a used vehicle, a two-wheeler or a commercial vehicle, you can submit your requirements and explore potentially suitable options." },
      { p: "Compare applicable interest rates, repayment tenures, eligibility conditions and other charges before choosing a loan." },
      {
        toolCards: [
          {
            title: "Eligibility Calculator",
            description: "Check how much you may be eligible to borrow before you apply.",
            to: "/eligibility-calculator/vehicle-loan",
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
      { cta: { label: "Apply Online", note: "Share your vehicle requirement to explore available options." } },
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Vehicle Loan?",
    blocks: [
      { p: "It is a financing facility offered by banks and NBFCs to help individuals or businesses purchase a vehicle." },
      { p: "The lender finances an eligible portion of the vehicle's purchase price, while the borrower contributes the required down payment and repays the loan through EMIs over an agreed tenure." },
      { p: "Financing may be available for different categories, including:" },
      {
        bullets: [
          "New cars and pre-owned cars.",
          "Two-wheelers and motorcycles.",
          "Commercial vehicles.",
          "Trucks and buses.",
          "Light and heavy commercial vehicles.",
          "Vehicles used for business and transportation.",
          "Eligible fleet purchases.",
        ],
      },
      { p: "The loan amount, interest rate, down payment, repayment tenure and eligibility criteria depend on the vehicle, applicant profile and lender policies." },
    ],
  },
  {
    id: "types",
    heading: "Types of Financing",
    blocks: [
      { p: "Different vehicles have different financing requirements. Explore the major categories below." },
      {
        cards: [
          ["Car Loan", "Finance a new or eligible pre-owned car to match your budget."],
          ["Two Wheeler Loan", "Finance motorcycles, scooters and other eligible two-wheelers."],
          ["Truck Finance", "Finance new and used trucks for transport and logistics work."],
          ["Bus Finance", "Finance eligible buses for passenger transportation services."],
          ["Commercial Vehicles", "Finance vehicles used for business, delivery and logistics."],
          ["Fleet Finance", "Finance multiple vehicles under one eligible arrangement."],
        ],
      },
    ],
  },
  {
    id: "car-loan",
    heading: "Car Loan",
    blocks: [
      { p: "It helps individuals finance the purchase of a new or eligible pre-owned car." },
      { p: "Whether you are buying your first car or upgrading to another vehicle, you can explore financing options based on your income, credit history, vehicle value and repayment capacity." },
      { p: "New car loan:" },
      { p: "It is used to finance the purchase of a brand-new vehicle from an authorised dealership." },
      { p: "The lender may evaluate:" },
      {
        bullets: [
          "On-road or ex-showroom vehicle price, depending on the financing scheme.",
          "Applicant's income and employment.",
          "Credit score and repayment history.",
          "Existing EMIs and financial obligations.",
          "Required down payment.",
          "Selected repayment tenure.",
        ],
      },
      { p: "Used car loan:" },
      { p: "It helps finance the purchase of an eligible previously owned vehicle." },
      { p: "The receiving lender may consider:" },
      {
        bullets: [
          "Age and condition of the vehicle.",
          "Vehicle valuation.",
          "Registration and ownership records.",
          "Applicant's income and credit profile.",
          "Vehicle age at the end of the loan tenure.",
          "Applicable lender restrictions.",
        ],
      },
      { p: "Used vehicle financing conditions may differ from new schemes. Compare interest rates and eligibility before applying." },
      { link: { before: "See our", label: "Personal Loan", to: "/personal-loan", after: "page if you need funds for another personal requirement." } },
    ],
  },
  {
    id: "two-wheeler",
    heading: "Two Wheeler Loan",
    blocks: [
      { p: "A two-wheeler loan helps individuals purchase motorcycles, scooters and other eligible two-wheelers through financing." },
      { p: "Borrowers can explore options for new and, where supported by the lender, eligible pre-owned two-wheelers." },
      { p: "Two-wheeler loan features may include:" },
      {
        bullets: [
          "Financing for eligible two-wheeler purchases.",
          "Repayment through monthly EMIs.",
          "Different repayment tenures depending on lender policy.",
          "Funding based on vehicle value and applicant eligibility.",
        ],
      },
      { p: "If you are planning to purchase a motorcycle or scooter, you can submit an enquiry for two-wheeler financing through Indexia Finance. Compare interest rates and terms before you choose a lender." },
    ],
  },
  {
    id: "commercial-vehicle",
    heading: "Commercial Vehicle Loan",
    blocks: [
      { p: "It is designed for individuals and businesses purchasing vehicles for commercial operations, transportation, logistics, passenger services or other business activities." },
      { p: "Commercial vehicle finance may be considered by:" },
      {
        bullets: [
          "Transport operators.",
          "Fleet owners.",
          "Logistics companies.",
          "Business owners.",
          "Self-employed professionals.",
          "Passenger transportation operators.",
          "Eligible proprietorships, partnerships and companies.",
        ],
      },
      { p: "The financing structure depends on the vehicle category, business profile, operating history and lender requirements." },
      { p: "Commercial vehicle categories may include:" },
      { p: "New vehicles: financing for eligible new commercial vehicles purchased from authorised dealers or manufacturers." },
      { p: "Used vehicles: financing for eligible pre-owned commercial vehicles, subject to vehicle age, condition, valuation and lender policies." },
      { p: "Light commercial vehicles: options for eligible smaller commercial vehicles used for goods transportation, delivery and business operations." },
      { p: "Heavy vehicles: financing for eligible heavy-duty vehicles used in transportation, logistics, construction and industrial activities." },
    ],
  },
  {
    id: "truck",
    heading: "Truck Loans and Truck Finance",
    blocks: [
      { p: "A truck loan helps eligible individuals and businesses purchase trucks for commercial transportation and logistics operations." },
      { p: "Depending on the lender's schemes, financing may be available for new and used trucks." },
      { p: "Lenders may evaluate:" },
      {
        bullets: [
          "Nature and duration of the transportation business.",
          "Existing fleet and vehicle ownership.",
          "Business income and cash flow.",
          "Vehicle cost and valuation.",
          "Existing financial obligations.",
          "Repayment capacity and credit history.",
        ],
      },
      { p: "Truck finance may be relevant for independent transport operators, fleet owners and eligible businesses expanding their transportation capacity." },
    ],
  },
  {
    id: "bus",
    heading: "Bus Finance",
    blocks: [
      { p: "Bus finance helps eligible borrowers purchase buses for passenger transportation and commercial operations." },
      { p: "Potential applicants may include:" },
      {
        bullets: [
          "School and educational transport operators.",
          "Private bus operators.",
          "Employee transportation service providers.",
          "Tour and travel businesses.",
          "Passenger transportation companies.",
        ],
      },
      { p: "The lender may assess the proposed vehicle, business operations, permits where applicable, financial position and repayment capacity." },
    ],
  },
  {
    id: "fleet",
    heading: "Fleet Finance",
    blocks: [
      { p: "Fleet finance is designed for businesses and operators looking to purchase or expand a group of vehicles for commercial use." },
      { p: "It may be considered by logistics companies, transportation businesses, delivery operators and other eligible enterprises." },
      { p: "Depending on the lender's product, fleet financing may cover multiple vehicle purchases under an eligible financing arrangement." },
    ],
  },
  {
    id: "business",
    heading: "Financing for Business",
    blocks: [
      { p: "Businesses often require vehicles for transportation, logistics, deliveries, employee movement and day-to-day operations." },
      { p: "Eligible businesses may acquire vehicles without paying the entire purchase price upfront." },
      { p: "Potential uses include:" },
      {
        bullets: [
          "Purchasing delivery vehicles.",
          "Expanding a transportation fleet.",
          "Buying trucks for goods movement.",
          "Acquiring buses for passenger transportation.",
          "Purchasing commercial vehicles for logistics.",
          "Replacing or upgrading existing business vehicles.",
        ],
      },
      { p: "The financing arrangement depends on the business's financial position, vehicle requirements, operating history and the lender's assessment." },
      { link: { before: "For other business funding needs, see our", label: "Business Loan", to: "/business-loan", after: "page." } },
      { link: { before: "You can also see our", label: "Working Capital", to: "/working-capital", after: "page." } },
    ],
  },
  {
    id: "salaried-self-employed",
    heading: "For Salaried and Self-Employed Applicants",
    blocks: [
      { p: "For salaried employees:" },
      { p: "Salaried individuals may apply based on their monthly income, employment stability, credit history and repayment capacity." },
      { p: "Lenders may evaluate:" },
      {
        bullets: [
          "Monthly salary.",
          "Employment and job continuity.",
          "Bank statements.",
          "Existing loan EMIs.",
          "Credit score and repayment history.",
          "Vehicle price and proposed down payment.",
        ],
      },
      { p: "For self-employed applicants:" },
      { p: "Self-employed individuals and business owners may explore vehicle financing based on their income, business stability and financial records." },
      { p: "Lenders may evaluate:" },
      {
        bullets: [
          "Business continuity.",
          "Income and profitability.",
          "Income Tax Returns.",
          "Bank statements.",
          "Existing loan obligations.",
          "Vehicle use and purchase purpose.",
          "Credit history and repayment capacity.",
        ],
      },
      { p: "Commercial vehicle financing may require additional business and vehicle-related documentation." },
      { link: { before: "Check your indicative eligibility with our", label: "Eligibility Calculator", to: "/eligibility-calculator/vehicle-loan", after: "before you apply." } },
      { cta: { label: "Apply Now", note: "Share your income and vehicle details to start your enquiry." } },
    ],
  },
  {
    id: "interest-rate",
    heading: "Interest Rate",
    blocks: [
      { p: "The interest rate is the rate charged by the lender on the financed amount." },
      { p: "Interest rates vary across banks and NBFCs and may depend on:" },
      {
        bullets: [
          "Applicant's credit score and repayment history.",
          "Monthly or annual income.",
          "Employment or business profile.",
          "New or used vehicle category.",
          "Vehicle model, age and valuation.",
          "Loan amount and repayment tenure.",
          "Down payment and loan-to-value ratio.",
          "Lender-specific policies and schemes.",
        ],
      },
      { p: "Before selecting a vehicle finance company or lender, compare the complete cost of borrowing rather than considering the advertised interest rate alone." },
      { link: { before: "See our", label: "Loan Balance Transfer", to: "/balance-transfer", after: "page if you are already repaying a car or two-wheeler loan." } },
    ],
  },
  {
    id: "flat-vs-reducing",
    heading: "Flat Interest Rate vs Reducing Balance Interest Rate",
    blocks: [
      { p: "A flat interest rate is calculated on the original principal amount throughout the specified tenure, whereas a reducing balance rate is calculated on the outstanding principal after accounting for repayments." },
      { p: "These methods can result in substantially different interest costs." },
      { p: "Always compare the actual repayment schedule, annualised borrowing cost and total amount payable before accepting an offer." },
    ],
  },
  {
    id: "eligibility",
    heading: "Eligibility",
    blocks: [
      { p: "Eligibility depends on the applicant's financial profile, the vehicle being financed and the receiving lender's policies." },
      { p: "Common eligibility factors include:" },
      {
        bullets: [
          "Age: applicant's age and age at loan maturity.",
          "Income: monthly salary or business income.",
          "Employment: job stability or business continuity.",
          "Credit history: credit score and repayment behaviour.",
          "Existing EMIs: current financial obligations.",
          "Vehicle value: purchase price and lender valuation.",
          "Down payment: applicant's contribution towards the purchase.",
          "Loan tenure: requested repayment period.",
          "Documentation: availability of required records.",
        ],
      },
      { p: "For new vehicles:" },
      { p: "For new vehicle financing, lenders may assess the vehicle's purchase price, applicant profile, required loan amount and repayment capacity." },
      { p: "For used vehicles:" },
      { p: "For used vehicle financing, lenders may additionally assess the vehicle's age, condition, valuation, registration details and remaining useful life." },
      { p: "For commercial vehicles:" },
      { p: "Eligibility may depend on business continuity, transportation experience, existing fleet ownership, business financials and the intended use of the vehicle." },
      { p: "Meeting general eligibility conditions does not guarantee loan approval. The final decision rests with the receiving bank or NBFC." },
    ],
  },
  {
    id: "emi-calculator",
    heading: "EMI Calculator",
    blocks: [
      { p: "An EMI calculator helps estimate the monthly instalment payable towards a vehicle loan." },
      { p: "The EMI depends on three primary factors:" },
      {
        bullets: [
          "Principal: the amount financed by the lender.",
          "Interest Rate: the annual rate charged on the loan.",
          "Tenure: the total repayment period.",
        ],
      },
      { p: "The reducing-balance EMI formula is:" },
      { p: "EMI = P × R × (1 + R)^N / [(1 + R)^N − 1]" },
      { p: "Where:" },
      {
        bullets: [
          "P = Principal loan amount.",
          "R = Monthly interest rate (annual rate divided by 12 × 100).",
          "N = Total number of monthly instalments.",
        ],
      },
      { p: "Illustrative EMI Example:" },
      { p: "Suppose you finance a vehicle with the following assumptions:" },
      {
        bullets: [
          ["Vehicle Price", "₹10,00,000."],
          ["Down Payment", "₹2,00,000."],
          ["Loan Amount", "₹8,00,000."],
          ["Annual Interest Rate", "9% (illustrative)."],
          ["Loan Tenure", "5 years."],
          ["Estimated Monthly EMI", "₹16,607."],
          ["Total Repayment", "₹9,96,420."],
          ["Approximate Interest", "₹1,96,420."],
        ],
      },
      { p: "These figures are illustrative and rounded. Actual EMI, interest and total repayment may vary depending on the lender's rate calculation, fees, loan structure and repayment schedule." },
      { p: "Use our EMI Calculator to estimate your monthly repayment before applying." },
      { link: { before: "Open our", label: "EMI Calculator", to: "/emi-calculator", after: "to compare tenures and down payments." } },
    ],
  },
  {
    id: "down-payment",
    heading: "Down Payment and Loan Amount",
    blocks: [
      { p: "The down payment is the amount contributed by the borrower towards the vehicle purchase. The remaining eligible amount may be financed by the lender." },
      { p: "For example:" },
      {
        bullets: [
          "Vehicle purchase price: ₹10,00,000.",
          "Borrower's down payment: ₹2,00,000.",
          "Proposed loan amount: ₹8,00,000.",
        ],
      },
      { p: "The actual loan amount depends on the vehicle's eligible value, lender's loan-to-value limits, applicant's profile and applicable scheme." },
      { p: "Some lenders may finance a portion of the vehicle's ex-showroom price, while others may consider different valuation or on-road cost components. Confirm the eligible funding amount with the lender before finalising the purchase." },
    ],
  },
  {
    id: "process",
    heading: "Application Process",
    blocks: [
      { p: "Applying through Indexia Finance involves the following steps:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
          ["Fill the Application Form", "Enter the loan amount, tenure, vehicle type, purchase type (new or used), transmission type, manufacturer, model and fuel type. Add income details, co-applicant details, existing loans, personal details and residence details."],
          ["Tick the Terms Box", "In the form, tick the Terms of Use and Privacy Policy box. Then click Proceed."],
          ["Check Final Review", "In the Final Review window, check your details. Edit any unlocked section, complete the security check and click Confirm & Proceed."],
          ["Enter Your Credit Score", "Your details are saved for 24 hours and cannot be edited. Enter your credit score from 300 to 900. You can enter it only once."],
          ["Check Your Eligibility Result", "If eligible, our team completes due diligence in 2 to 3 working days and contacts you. If not, the screen shows your reapply date."],
          ["Track Your Application", "Click Track my application or open My Applications. Verify with the OTP sent to your mobile to see your status."],
        ],
      },
    ],
  },
  documentsSection({
    to: "/requireddocument/vehicle-loan",
    label: "vehicle loan documents",
    covers: "KYC, income and vehicle papers",
  }),
  {
    id: "choose",
    heading: "How to Choose the Right Vehicle Finance Company",
    blocks: [
      { p: "Before selecting a lender, compare the following:" },
      {
        steps: [
          ["Interest Rate and Cost", "Compare the interest rate and total borrowing cost."],
          ["Loan Amount and Down Payment", "Check the eligible loan amount and the down payment needed."],
          ["Tenure and EMI", "Review the repayment tenure and EMI."],
          ["Processing Fees", "Check processing fees and other applicable charges."],
          ["Prepayment Conditions", "Review prepayment and foreclosure conditions."],
          ["Eligibility Requirements", "Check the eligibility requirements of each lender."],
          ["Documentation", "Understand the documentation and verification process."],
          ["Loan Agreement", "Read the loan agreement terms and repayment conditions."],
        ],
      },
      { p: "Do not choose a loan solely because it advertises a low EMI or a low interest rate. Review the complete repayment schedule and all applicable charges." },
    ],
  },
  {
    id: "assistance",
    heading: "Assistance Through Indexia Finance",
    blocks: [
      { p: "Indexia Finance facilitates loan enquiries and applications with banks and NBFCs." },
      { p: "Whether you need a new or used car, a two-wheeler or a commercial vehicle, you can share your requirements to explore potentially suitable options." },
      { p: "Our services include:" },
      {
        serviceCards: [
          "Understanding your vehicle financing requirement.",
          "Collecting basic applicant and vehicle details.",
          "Assisting with application documentation.",
          "Exploring potentially suitable lender options.",
          "Helping you understand available loan terms.",
        ],
      },
      { p: "Our team also helps you understand the process in simple words and can explain options for trucks, buses and fleet purchases." },
      { p: "Where applicable, our team coordinates with lenders as an agent or DSA, subject to the relevant lender agreement and authorisation." },
      { p: "Indexia Finance acts as a loan facilitation platform. It does not independently sanction or disburse loans. The receiving bank or NBFC evaluates the application and determines the final eligibility, interest rate, loan amount, charges, terms, approval and disbursement." },
    ],
  },
  {
    id: "india",
    heading: "Vehicle Financing in India",
    blocks: [
      { p: "Vehicle financing options are available through banks and NBFCs across different parts of India, subject to lender presence, product availability and applicant eligibility." },
      { p: "Indexia Finance helps applicants explore financing options across supported locations." },
      { p: "When comparing lenders, share your location and vehicle requirements through our online enquiry form to explore relevant options." },
    ],
  },
  {
    id: "delhi",
    heading: "Vehicle Finance in Delhi",
    blocks: [
      { p: "Individuals and businesses in Delhi may explore financing options for new cars, used cars, two-wheelers and eligible commercial vehicles." },
      { p: "Indexia Finance assists applicants in connecting with potential lender options based on their financial profile and vehicle requirements." },
      { link: { before: "Also see our", label: "Loan Against Property", to: "/loan-against-property", after: "page if you want to use property as security." } },
      { link: { before: "See our", label: "Home Loan", to: "/home-loan", after: "page for other secured financing options." } },
    ],
  },
  {
    id: "apply",
    heading: "Apply Online",
    blocks: [
      { p: "Planning to purchase a new car, used vehicle, motorcycle, truck or bus?" },
      { p: "Submit your vehicle financing enquiry through Indexia Finance and explore available options from banks and NBFCs." },
      { p: "Check your estimated EMI, compare applicable interest rates, understand the documentation requirements and review the lender's terms before proceeding." },
      { p: "Apply online for vehicle finance with Indexia Finance." },
      { cta: { label: "Apply Now", note: "Start your online enquiry today." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best vehicle loan near me",
    blocks: [
      { p: "Looking for the best vehicle loan near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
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
      { p: "All vehicle financing options are subject to the receiving bank's or NBFC's eligibility criteria, verification, internal policies and approval. Interest rates, loan amounts, down payments, tenures and charges may vary. Loan approval and disbursement are not guaranteed by Indexia Finance." },
    ],
  },
]);

const VehicleLoanDetail = () => (
  <ShowDetailLayout
    loanName="Vehicle Loan"
    heroTitle="Vehicle Loan"
    heroSubtitle="Explore Financing Options for Cars, Bikes and Commercial Vehicles"
    bannerTitle="Find the Right Financing for Your Next Vehicle"
    seoTitle="Vehicle Loan in India | Car, Bike & Commercial Finance"
    seoDescription="Compare best vehicle loan near me in India with car loans, two-wheeler loans, commercial vehicle loans, truck finance, low interest rates and quick approval."
    breadcrumb="Vehicle Loan"
    bannerBg={bannerBg}
    docsHref="/requireddocument/vehicle-loan"
    applySlug="vehicle-loan"
    seoPath="/vehicle-loan/"
    sections={sections}
    faqs={faqs}
  />
);

export default VehicleLoanDetail;
