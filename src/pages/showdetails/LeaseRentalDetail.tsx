import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections } from "./seoSections";
import bannerBg from "../../assets/loan-images/LeaseRental-banner.webp";

const sections = buildSections([
  {
    id: "intro", toolCardsWide: true,
    heading: "Lease Rental Discounting (LRD) in India",
    blocks: [
      { p: "Lease Rental Discounting lets a commercial property owner borrow against future rent. Indexia Finance helps property owners explore this financing option through banks and NBFCs. The loan is based on the rent agreement, tenant profile and lease tenure. You keep ownership of the property." },
      { p: "Banks and NBFCs offer LRD to eligible owners of rented commercial property. The terms depend on the lender's assessment of the lease and the borrower." },
      {
        toolCards: [
          {
            title: "Eligibility Calculator",
            description: "Check how much you may be eligible to borrow before you apply.",
            to: "/eligibility-calculator/lease-rental-discounting",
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
    id: "property",
    heading: "Loan Against Rental Income",
    blocks: [
      { p: "A loan against rental income turns future rent into funds today. It is secured by rent from commercial tenants. Lenders assess the lease agreement, tenant quality and rent value before deciding the amount." },
      { p: "A strong tenant and a long lease can support eligibility. The final terms depend on the lender's policy." },
    ],
  },
  {
    id: "types",
    heading: "LRD for Different Commercial Properties",
    blocks: [
      { p: "Offices, shops, retail showrooms, malls, warehouses and industrial properties can be considered. A bank branch or ATM lease can also support a loan against bank lease rent, subject to the lender's policy." },
    ],
  },
  {
    id: "how",
    heading: "How Does LRD Work?",
    blocks: [
      { p: "The lender checks the lease agreement, tenant rating and rent, then sets the loan amount. Rent is paid to the lender until the loan is repaid." },
      { p: "LRD uses rent income, while a loan against property uses the property value. Choose LRD when your commercial property has a strong lease." },
      { p: "The lender applies a discount to future rent to fix the loan amount. Our team can help you estimate it." },
    ],
  },
  {
    id: "terms",
    heading: "Interest Rate, Fees and Eligibility",
    blocks: [
      { p: "Compare interest rates and processing fees from different lenders before you choose. Eligibility depends on lease tenure, tenant profile, rent amount and property type." },
      {
        row: true,
        bullets: [
          ["Documents Required", "Lease agreement and latest rent receipt, property title deeds, and KYC and address proof of the borrower and guarantors."],
          ["Business Documents", "Business proof, partnership deed or certificate of incorporation, last 3 years financial statements and last 1 year bank statements."],
          ["Existing Loans", "Sanction letter and repayment schedule of any existing loan."],
        ],
      },
      { link: { before: "See the full", label: "documents checklist", to: "/requireddocument/lease-rental", after: "for LRD." } },
    ],
  },
  {
    id: "process",
    heading: "Lease Rental Discounting Process",
    blocks: [
      { p: "Here is how the online application works on Indexia Finance:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
          ["Fill the Application Form", "Enter the loan amount, tenure, monthly lease income, total lease amount, lease property duration, market value, age and location. Add income details, existing loans, personal details and residence details."],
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
    id: "benefits",
    heading: "Benefits of Lease Rental Discounting",
    blocks: [
      {
        bullets: [
          ["Enhanced Liquidity", "Get funds based on expected rent income for your financial needs."],
          ["Flexible Repayment Terms", "Repayment terms match the lease period for a manageable commitment."],
          ["Efficient Financial Planning", "Fixed rent income as the loan base makes planning easier."],
          ["Streamlined Approval", "Clear rent assessment and property valuation can help speed up disbursal."],
          ["Use of Property Assets", "Unlock the value of your property without selling it."],
          ["Lower Risk for the Lender", "The loan is backed by rent income, which may support lender comfort."],
          ["Competitive Interest Rates", "Compare rates across lenders to find a suitable option."],
          ["Business Expansion", "Get funds for growth without straining current resources."],
          ["Tax Advantages", "You may get tax benefits on the interest paid, subject to applicable tax laws."],
          ["Professional Guidance", "Our team guides you through each step of the process."],
        ],
      },
    ],
  },
  {
    id: "banks",
    heading: "Banks and LRD Finance Providers in India",
    blocks: [
      { p: "Public and private banks offer LRD loans. Compare rates and terms before you choose. We help borrowers in Delhi NCR, Mumbai, Bangalore, Gurgaon, Noida and Pune connect with suitable lenders." },
    ],
  },
  {
    id: "apply", applyOnline: true,
    heading: "Apply for an LRD Loan",
    blocks: [
      {
        steps: [
          ["Apply Online", "Click Apply Now, register or log in, and fill the LRD application form with the loan amount, tenure and lease details."],
          ["Check Final Review", "Tick the Terms of Use and Privacy Policy box and click Proceed. In the Final Review window, check your details, edit any unlocked section, complete the security check and click Confirm & Proceed."],
          ["Enter Your Credit Score", "Your details are saved for 24 hours and cannot be edited. Enter your credit score from 300 to 900. You can enter it only once."],
          ["Share Documents", "After you submit your application, share the lease agreement, rent receipts, property papers and KYC when our team contacts you."],
          ["Compare Offers and Receive Funds", "We share offers from banks and NBFCs that fund LRD. Choose an offer, sign the agreement and receive funds in your account."],
        ],
      },
    ],
  },
  {
    id: "near-me",
    heading: "Best Lease Rental Discounting Near Me",
    blocks: [
      { p: "Looking for lease rental discounting options near you? Indexia Finance helps property owners explore LRD options from participating banks and NBFCs. Lenders assess the property, tenant profile and lease terms, along with your financial profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The final decision rests with the lender." },
    ],
  },
]);

const LeaseRentalDetail = () => (
  <ShowDetailLayout
    loanName="Lease Rental Discounting"
    heroTitle="Lease Rental Discounting (LRD) Loan"
    heroSubtitle="Raise Funds Against Future Rental Income From Commercial Property"
    bannerTitle="Turn Your Rental Income Into Financing Opportunities"
    seoTitle="Lease Rental Discounting (LRD) in India | Loan Options"
    seoDescription="Compare best lease rental discounting loan near me for commercial buildings, office spaces, warehouses, industrial properties, retail showrooms and malls."
    breadcrumb="Lease Rental Discounting"
    bannerBg={bannerBg}
    docsHref="/requireddocument/lease-rental"
    applySlug="lease-rental"
    seoPath="/lease-rental/"
    sections={sections}
  />
);

export default LeaseRentalDetail;
