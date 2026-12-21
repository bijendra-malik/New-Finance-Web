import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection } from "./seoSections";
import bannerBg from "../../assets/loan-images/Film-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is a film loan?", "It is debt financing used to meet eligible expenses associated with film production or related activities. The borrower must repay the amount according to the agreed financing terms."],
  ["How can I get funding in India?", "Prepare a detailed project proposal, production budget, funding plan and supporting documents. You can submit an enquiry to explore potential financing options. Approval depends on the financing provider's assessment."],
  ["Can I get a loan for film production?", "Film production financing may be available for eligible projects, depending on the lender's policies, producer's background, project budget, repayment arrangements and available security."],
  ["Who can apply for a film loan?", "Film producers, production companies and other eligible applicants involved in film production may explore financing options. The applicant must meet the requirements of the respective financing provider."],
  ["Can a first-time filmmaker get film financing?", "A first-time filmmaker may explore funding options, but the absence of a previous production record can affect the assessment. A credible budget, experienced production team, confirmed funding commitments and suitable repayment arrangements may help present the project."],
  ["What documents are required?", "Common requirements include a project report, production budget, pitch deck, applicant KYC, company documents, financial statements, bank statements and relevant agreements. The exact list varies by financing provider."],
  ["Can I get finance for a web series?", "Financing may be explored for eligible digital productions and web series, subject to the funding provider's policies and project assessment."],
  ["What is the difference between film financing and a loan?", "Film financing is a broad term covering different funding methods, including loans, equity investment, producer contribution, pre-sales and distribution advances. A film loan specifically refers to borrowed funds that must be repaid."],
  ["Can a loan cover post-production expenses?", "Some financing arrangements may support eligible post-production costs, but the permitted end-use depends on the lender and the agreed funding structure."],
  ["Can I get funding against OTT or distribution rights?", "Where valid agreements and eligible receivables exist, certain financing providers may consider funding against contractual payments. The agreement, counterparty, payment conditions and assignment arrangements are subject to due diligence."],
  ["How much can I get?", "There is no universal loan amount for film projects. The amount depends on the project budget, promoter contribution, funding already arranged, financial position, repayment capacity and financing provider's assessment."],
  ["What is the interest rate?", "Interest rates vary according to the financing structure, applicant profile, project risk, security and lender terms. Obtain a written offer to understand the applicable rate and total cost."],
  ["Do I need collateral?", "Collateral or other security may be required depending on the financing arrangement. Some structures may also consider guarantees, contractual receivables or other acceptable security."],
  ["Can a production company apply for film project finance?", "An eligible production company may explore film project financing by providing its registration documents, financial information, project budget, funding plan and relevant agreements."],
  ["Does Indexia Finance provide loans directly?", "Indexia Finance facilitates financing enquiries and helps applicants explore potential options through lending partners. It is not the lender. The respective bank, NBFC or financing provider independently determines eligibility, terms, approval and disbursement."],
];

const sections = buildSections([
  {
    id: "intro",
    heading: "Film Loan in India",
    blocks: [
      { p: "Planning a film requires more than a creative vision. From pre-production and shooting to editing, marketing and distribution, each stage involves financial commitments. Suitable film financing can help producers and production companies organise these expenses and move their projects forward." },
      { p: "Indexia Finance helps filmmakers, film producers and production companies explore potential financing options in India. Whether you are planning a feature film, short film, documentary, regional film or web series, you can submit your project details to explore suitable financing possibilities based on your requirements. You can also use this page to explore finance for film production and funding for filmmakers." },
      { p: "Financing availability, eligibility, loan amount, interest rate, security and repayment terms depend on the lender's assessment and the proposed funding structure." },
      {
        toolCards: [
          {
            title: "Eligibility Calculator",
            description: "Check how much you may be eligible to borrow before you apply.",
            to: "/eligibility-calculator",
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
      { cta: { label: "Apply Now", note: "Share your film project details to explore financing options." } },
    ],
  },
  {
    id: "what-is",
    heading: "What Is a Film Loan?",
    blocks: [
      { p: "It is a form of debt financing used to meet eligible expenses associated with film production or related activities. Depending on the arrangement, financing may support pre-production, production, post-production or other approved project expenses." },
      { p: "Unlike equity investment, a loan generally has to be repaid according to agreed terms, irrespective of whether the film generates the expected commercial returns." },
      { p: "Film financing may also involve other arrangements, such as producer contributions, private investment, distribution advances and pre-sale agreements. These are different from conventional loans and may be combined to fund a project. In simple terms, movie financing may include a Movie Production Loan or other approved funding arrangements." },
    ],
  },
  {
    id: "options",
    heading: "Film Financing Options in India",
    blocks: [
      { p: "Film financing in India can take different forms. The funding structure for a film depends on its budget, production stage, commercial prospects, distribution arrangements and the financial background of the producer." },
      { p: "Common funding structures include:" },
      {
        cards: [
          ["Film Production Loan", "Funding for approved production costs, crew, equipment, locations and travel."],
          ["Film Project Finance", "Financing arranged around a specific film project's budget and structure."],
          ["Gap Financing", "Funding the difference between secured funds and the remaining budget."],
          ["Bridge Financing", "Short-term funding until an expected payment or committed funding arrives."],
          ["Distribution Rights Finance", "Funding against eligible receivables from valid distribution or digital rights agreements."],
          ["Equity Investment", "Investors contribute capital for an ownership interest or agreed share in returns."],
        ],
      },
      { p: "1. Film Production Loan:" },
      { p: "Film production financing may help eligible producers meet expenses associated with making a film. The funding requirement may cover approved production costs, including crew payments, equipment, locations, sets, travel and other project-related expenses." },
      { p: "2. Film Project Finance:" },
      { p: "Film project finance refers to financing arranged around the requirements and financial structure of a specific film project. The assessment may consider the production budget, funding already secured, contracts, distribution arrangements and expected cash flows." },
      { p: "3. Gap Financing:" },
      { p: "Gap financing is used to address the difference between the available project funds and the remaining funding requirement. It may be considered when a producer has already secured part of the budget through equity, pre-sales or other commitments." },
      { p: "4. Bridge Financing:" },
      { p: "Bridge financing is short-term funding intended to meet a temporary cash-flow requirement until an expected payment or committed funding becomes available. The repayment source and timing need to be clearly established." },
      { p: "5. Financing Against Distribution or Digital Rights:" },
      { p: "Where a producer has valid and enforceable agreements with distributors, broadcasters or digital platforms, certain financing arrangements may be explored against eligible receivables or contractual payments. The strength of the counterparty, contract terms and payment conditions can influence the assessment." },
      { p: "6. Equity Investment:" },
      { p: "Equity financing involves investors contributing capital in exchange for an ownership interest or an agreed share in the project's returns. Unlike a loan, equity investment does not ordinarily involve fixed loan repayments, although the investor participates in the project's financial outcome under the agreement." },
    ],
  },
  {
    id: "applicants",
    heading: "Who Can Apply?",
    blocks: [
      { p: "Producers, production companies and filmmakers can explore options based on the lender's or investor's requirements. The following applicants may apply:" },
      {
        bullets: [
          "Established film producers.",
          "New and independent filmmakers.",
          "Film production companies.",
          "Production houses, studios and media and entertainment companies.",
          "Directors and production partners applying through an eligible business entity.",
          "Documentary and short-film production teams.",
          "Regional and feature-film producers.",
          "Web-series and digital-content production companies.",
        ],
      },
      { p: "An applicant's experience, financial position, project structure and available supporting documents may influence the financing assessment. A first-time filmmaker should not assume that a project will qualify solely because a proposal has been prepared." },
    ],
  },
  {
    id: "projects",
    heading: "Which Film Projects May Require Financing?",
    blocks: [
      { p: "Film financing requirements can differ according to the type and scale of production. Potential project categories include:" },
      {
        bullets: [
          "Feature films.",
          "Independent films.",
          "Short films.",
          "Documentary films.",
          "Regional-language films.",
          "Animation and visual-effects projects.",
          "Web series and digital productions.",
          "Film post-production projects.",
        ],
      },
      { p: "The availability of financing for any particular category depends on the funding provider's policies and the project's financial and commercial assessment." },
    ],
  },
  {
    id: "expenses",
    heading: "Film Production Expenses That May Require Funding",
    blocks: [
      { p: "A film budget should identify the costs associated with each production stage. Depending on the project and financing agreement, expenses may include:" },
      { p: "Pre-Production:" },
      {
        bullets: [
          "Script development and screenplay.",
          "Casting and artist agreements.",
          "Location research and permissions.",
          "Production planning.",
          "Budgeting and scheduling.",
        ],
      },
      { p: "Production:" },
      {
        bullets: [
          "Artist and crew payments.",
          "Camera, lighting and sound equipment.",
          "Studio and location expenses.",
          "Sets, costumes and props.",
          "Travel, accommodation and logistics.",
          "Production management.",
        ],
      },
      { p: "Post-Production:" },
      {
        bullets: [
          "Video editing.",
          "Sound design and mixing.",
          "Dubbing and background music.",
          "Visual effects and animation.",
          "Colour grading.",
          "Final mastering and deliverables.",
        ],
      },
      { p: "Marketing and Distribution:" },
      {
        bullets: [
          "Promotional material.",
          "Publicity and advertising.",
          "Distribution-related expenses.",
          "Other approved release costs.",
        ],
      },
      { p: "Not every lender finances every expense category. Applicants should confirm the permitted use of funds before accepting a financing offer." },
    ],
  },
  {
    id: "eligibility",
    heading: "Eligibility Criteria",
    blocks: [
      { p: "Eligibility is not determined by a single universal formula. Financing providers may assess the applicant, production company, project budget, repayment source and overall financial risk." },
      { p: "Factors that may be considered include:" },
      {
        bullets: [
          "Producer's experience: previous film projects, production history and repayment record.",
          "Project budget: detailed and realistic cost estimates supported by relevant documentation.",
          "Promoter contribution: the amount of capital already invested or proposed by the producer.",
          "Funding arrangements: existing investor commitments, distribution advances, pre-sales or other confirmed sources of funds.",
          "Commercial arrangements: relevant agreements with distributors, broadcasters, digital platforms or other counterparties.",
          "Financial position: income, financial statements, existing liabilities and repayment capacity.",
          "Security and guarantees: collateral, guarantees or assignment of eligible receivables, where required.",
          "Project documentation: agreements, permissions, production schedules and other relevant records.",
        ],
      },
      { p: "Meeting basic documentation requirements does not guarantee approval. The financing provider makes the final decision." },
      { cta: { label: "Apply Now", note: "Share your project details to start your film financing enquiry." } },
    ],
  },
  {
    id: "costs",
    heading: "Interest Rates and Charges",
    blocks: [
      { p: "Film financing costs vary depending on the funding structure, applicant profile, project risk, security, repayment period and financing provider." },
      { p: "Before accepting an offer, review:" },
      {
        bullets: [
          "Applicable interest rate.",
          "Fixed or floating rate structure, where relevant.",
          "Processing and documentation charges.",
          "Legal and valuation expenses, if applicable.",
          "Security or guarantee requirements.",
          "Repayment schedule.",
          "Prepayment or foreclosure conditions.",
          "Default interest and late-payment charges.",
        ],
      },
      { p: "Compare the total financing cost rather than relying only on the advertised interest rate. Obtain the applicable terms in writing before proceeding." },
    ],
  },
  documentsSection({
    heading: "Documents Required for Film Financing",
    to: "/requireddocument/film-funding",
    label: "film financing documents",
    covers: "KYC, project, production and financial papers",
  }),
  {
    id: "process",
    heading: "How to Apply for Film Financing Through Indexia Finance",
    blocks: [
      { p: "Here is how the online application works on Indexia Finance:" },
      {
        steps: [
          ["Register or Log In", "Open the application pop-up and select Register New Account. Enter your details and verify your email and mobile with OTPs. Complete the security check and click Continue. If your number is already registered, the pop-up switches to Log In."],
          ["Verify Your Mobile Number", "Enter the OTP sent to your mobile number and click Verify & Continue."],
          ["Fill the Application Form", "In Funds Requirements, select the film category and languages, add the main star cast, total film cost, own investment, required amount and tenure. Add production company and income details, existing loans, personal details and residence details."],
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
    id: "prepare",
    heading: "Why Prepare Your Film Project Before Applying?",
    blocks: [
      { p: "A well-organised project proposal helps present the financial requirements clearly. Before approaching a financing provider, consider preparing:" },
      {
        bullets: [
          "A realistic, itemised production budget.",
          "A clear funding plan showing promoter contribution and funds already arranged.",
          "A production timeline with expected payment milestones.",
          "Details of confirmed distribution or digital agreements.",
          "Projected cash flows and expected repayment sources.",
          "Supporting contracts and permissions.",
          "A contingency plan for delays or cost overruns.",
        ],
      },
      { p: "Avoid relying only on optimistic box-office estimates or unsigned distribution discussions when presenting repayment projections." },
      { link: { before: "For related funding needs, see our", label: "Project Loan", to: "/project-loan", after: "page." } },
      { link: { before: "For production cash flow needs, see our", label: "Working Capital", to: "/working-capital", after: "page." } },
      { link: { before: "For business funding, see our", label: "Business Loan", to: "/business-loan", after: "page." } },
    ],
  },
  {
    id: "delhi",
    heading: "Film Financing in Delhi and Across India",
    blocks: [
      { p: "Film producers and production companies may explore financing enquiries for projects based in different parts of India. The availability of a suitable financing option depends on the applicant, project documentation, funding structure and participating lender's policies." },
      { p: "Indexia Finance can receive enquiries from applicants across India and help explore potential financing routes where available." },
      { p: "Financing can support eligible projects through milestone-based funding, help with project continuity and working capital." },
    ],
  },
  {
    id: "explore",
    heading: "Explore Film Financing Options with Indexia Finance",
    blocks: [
      { p: "Have a film project planned and need to understand potential funding options? Submit your enquiry with the project budget, production details and funding requirement." },
      { p: "Indexia Finance can help you explore potential financing routes based on your submitted information and available partner options. Financing options may include loans, project finance or other arrangements offered by participating lenders." },
      { p: "Apply Now or discuss your film financing requirement with our team." },
      { cta: { label: "Apply Now", note: "Submit your film project details to explore financing options." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best film loan near me",
    blocks: [
      { p: "Looking for the best film loan near me? Indexia Finance helps you explore options from participating banks and NBFCs based on your location and profile. Compare interest rates, fees, eligibility and repayment terms before you choose. The right option depends on your needs and repayment capacity, and the final decision rests with the lender." },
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
      { p: "Indexia Finance is a financing facilitation platform and does not independently sanction or disburse loans. It is not a lender. All financing options are subject to availability, lender policies, due diligence, eligibility criteria, documentation and final approval by the respective financing provider. Interest rates, fees, security requirements, repayment terms and funding amounts may vary. Submission of an enquiry does not guarantee financing or loan approval." },
    ],
  },
]);

const FilmLoanDetail = () => (
  <ShowDetailLayout
    loanName="Film Funding"
    heroTitle="Film Financing"
    heroSubtitle="Explore Film Production Funding Options in India"
    bannerTitle="Bring Your Film Production Plans to Life"
    seoTitle="Film Financing in India | Film Production Funding"
    seoDescription="Explore film financing options in India for producers and filmmakers. Understand funding requirements, eligibility, documents and financing processes."
    breadcrumb="Film Loan"
    bannerBg={bannerBg}
    docsHref="/requireddocument/film-funding"
    applySlug="film-loan"
    seoPath="/film-loan/"
    sections={sections}
    faqs={faqs}
  />
);

export default FilmLoanDetail;
