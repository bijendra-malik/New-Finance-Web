import ShowDetailLayout from "./ShowDetailLayout";
import { buildSections, documentsSection, faqSection } from "./sectionBuilders";
import { COMMON_SECTION_HEADINGS, COMMON_SECTION_IDS } from "./productPageConfig";
import bannerBg from "../../assets/loan-images/construction-banner.webp";

const faqs: readonly (readonly [string, string])[] = [
  ["What is the full form of FDI?", "FDI stands for Foreign Direct Investment."],
  ["What is Foreign Direct Investment in India?", "FDI is investment by a person resident outside India in eligible equity instruments of an Indian company or other permitted structures, subject to applicable foreign investment regulations."],
  ["What are the two investment routes in India?", "The two main routes are the Automatic Route and the Government Route. The applicable route depends on the sector, investment amount, ownership and regulatory conditions."],
  ["What is the Automatic Route?", "Under the Automatic Route, prior Government approval is not required if the investment meets the applicable sectoral cap and conditions. Other FEMA and regulatory compliance requirements still apply."],
  ["What is the Government Route?", "Under the Government Route, prior approval from the competent Government authority is required before the investment proceeds."],
  ["What is the maximum foreign investment limit in India?", "There is no single maximum limit for all sectors. Some activities permit up to 100% foreign investment, while others have sectoral caps, additional conditions or restrictions."],
  ["Can a foreign investor establish a company in India?", "Foreign investors may participate in establishing an Indian company, subject to the applicable sectoral entry route, ownership conditions, incorporation requirements and foreign investment regulations."],
  ["Can an Indian private limited company receive foreign investment?", "An Indian private limited company may receive it if the proposed activity and transaction comply with applicable sectoral caps, entry routes, FEMA rules and other legal requirements."],
  ["What is the difference between FDI and FPI?", "FDI generally involves a direct investment interest in an Indian business. Foreign Portfolio Investment (FPI) involves investment in eligible securities under the applicable portfolio investment framework. Their definitions and regulatory treatment differ."],
  ["Is Government approval compulsory for every transaction?", "No. Investments eligible under the Automatic Route do not require prior Government approval, provided all applicable conditions are met. Government approval is required for proposals falling under the Government Route."],
  ["What is the role of FEMA in foreign investment?", "FEMA provides the legal framework for foreign exchange transactions and foreign investment in India. The applicable rules and regulations govern matters such as investment, issue or transfer of securities, payment and reporting."],
  ["What is the role of RBI?", "RBI administers relevant foreign exchange regulations and issues directions to authorised persons and institutions. It also oversees prescribed reporting and compliance mechanisms."],
  ["What is the role of DPIIT?", "DPIIT formulates India's foreign investment policy and administers the Government's facilitation framework, including the processing of proposals through the designated portal and competent authorities."],
  ["What is the Foreign Investment Facilitation Portal?", "The Foreign Investment Facilitation Portal is the Government's online interface for facilitating FDI proposals that require Government approval."],
  ["What is FC-GPR?", "FC-GPR is a prescribed reporting form used for reporting the issue of eligible equity instruments by an Indian company to a person resident outside India, subject to applicable regulations."],
  ["What is FC-TRS?", "FC-TRS is a prescribed reporting form for specified transfers of equity instruments between residents and non-residents."],
  ["Can foreign investment be made in an LLP?", "Foreign investment may be permitted in eligible LLPs, subject to the applicable sectoral conditions, entry route and other FEMA requirements."],
  ["Can foreign investment be made in every business sector?", "No. Certain sectors and activities have restrictions or are prohibited. Other sectors may have foreign ownership caps, Government approval requirements or additional operating conditions."],
  ["Can an investor from a country sharing a land border with India invest in India?", "Such investments are subject to additional beneficial ownership and Government policy requirements. Certain non-controlling beneficial ownership arrangements may qualify for the Automatic Route under the revised 2026 framework, subject to all applicable conditions."],
  ["Is foreign direct investment the same as a business loan?", "No. It involves an investment in an eligible business or entity, generally through equity instruments or another permitted structure. A business loan is borrowed money that must be repaid under agreed terms."],
];

const sections = buildSections([
  {
    id: COMMON_SECTION_IDS.intro,
    heading: "Foreign Direct Investment (FDI) in India",
    blocks: [
      { p: "Foreign Direct Investment (FDI) plays an important role in bringing international capital, technology, expertise and business opportunities into India. It enables eligible foreign investors to invest in Indian companies and other permitted entities, subject to applicable investment policies and regulatory requirements." },
      { p: "Whether you are an overseas investor exploring the Indian market or an Indian business looking to raise foreign capital, understanding the framework is an important step before structuring an investment." },
      { p: "Indexia helps businesses and investors explore foreign investment opportunities and understand the broad requirements involved in the investment process." },
      { link: { before: "Share your requirement on our", label: "contact page", to: "/contact", after: "to start a foreign investment enquiry." } },
    ],
  },
  {
    id: COMMON_SECTION_IDS.whatIs,
    heading: "What Is Foreign Direct Investment?",
    blocks: [
      { p: "Foreign Direct Investment means investment made by a person resident outside India in eligible equity instruments of an Indian company or other permitted structures, in accordance with applicable foreign exchange regulations." },
      { p: "It can provide Indian businesses with access to:" },
      {
        bullets: [
          "International capital and funding.",
          "Global business networks.",
          "Technology and technical expertise.",
          "Strategic partnerships.",
          "International markets.",
          "Business expansion opportunities.",
          "New management and operational capabilities.",
        ],
      },
      { p: "It may involve establishing a new business, investing in an existing Indian company, acquiring an eligible stake or participating in a joint venture." },
      { p: "The permitted investment structure depends on the investor's residency, business sector, ownership and control arrangements, investment instrument and applicable regulations." },
    ],
  },
  {
    id: "framework",
    heading: "Understanding the Investment Framework",
    blocks: [
      { p: "Foreign investment in India is primarily governed by the Foreign Exchange Management Act, 1999 (FEMA), the applicable Foreign Exchange Management (Non-Debt Instruments) Rules and Regulations, and the Government's foreign investment policy. Check the current rules for each transaction." },
      { p: "The Reserve Bank of India (RBI) administers relevant foreign exchange requirements, while the Department for Promotion of Industry and Internal Trade (DPIIT) is responsible for formulating the foreign investment policy." },
      { p: "Depending on the proposed investment, other regulators and laws may also apply. Investors should assess the applicable rules before entering into an investment agreement or transferring funds." },
      { p: "The regulatory framework is evolving. A draft of the Foreign Exchange Management (Foreign Investment) Rules, 2026 is not law. Confirm the effective Gazette notification and current rules before relying on a detailed compliance checklist." },
    ],
  },
  {
    id: "routes",
    heading: "Routes for Foreign Direct Investment in India",
    blocks: [
      { p: "FDI is generally permitted through two principal entry routes." },
      {
        cards: [
          ["Automatic Route", "Under the Automatic Route, prior Government approval is not required for an investment, provided the transaction satisfies the applicable sectoral cap, entry conditions and regulatory requirements. The investor and Indian investee entity must still comply with applicable FEMA requirements, pricing guidelines, reporting obligations and other laws. The Automatic Route does not mean that an investment is exempt from regulatory compliance."],
          ["Government Route", "Under the Government Route, prior approval from the competent Government authority is required before proceeding with the investment. This route applies to specified sectors, activities and investment circumstances under the prevailing FDI policy. Applications are processed through the Government's Foreign Investment Facilitation Portal and the relevant administrative ministry or department. The applicable approval authority depends on the nature of the proposal."],
        ],
      },
    ],
  },
  {
    id: "sectoral",
    heading: "Foreign Investment Limits and Restrictions",
    blocks: [
      { p: "The amount of foreign investment permitted in India depends on the sector and activity of the investee entity. The limit is sector-specific." },
      { p: "Some sectors permit foreign investment up to 100% under the Automatic Route, while others have specific sectoral caps, Government approval requirements, ownership restrictions or additional operating conditions. Certain activities are prohibited for foreign investment." },
      { p: "Before proceeding, investors should examine:" },
      {
        bullets: [
          "The business activity and applicable sector classification.",
          "Maximum permitted foreign ownership.",
          "Automatic or Government entry route.",
          "Sector-specific operating conditions.",
          "Minimum capitalisation requirements, where applicable.",
          "Licensing and regulatory approvals.",
          "Ownership and control restrictions.",
          "Additional reporting and compliance obligations.",
        ],
      },
      { p: "Sectoral caps and conditions can change. A general percentage should never be treated as applicable to every business." },
    ],
  },
  {
    id: "sectors",
    heading: "Foreign Investment in Different Business Sectors",
    blocks: [
      { p: "Foreign investment opportunities may be available across various permitted sectors, subject to the prevailing policy and applicable conditions. Examples include:" },
      {
        cards: [
          ["Manufacturing", "Investment in production facilities, industrial operations, machinery, technology and manufacturing expansion."],
          ["Information Technology", "Investment in software development, IT services, technology infrastructure and digital business operations."],
          ["Healthcare and Pharmaceuticals", "Investment in eligible healthcare services, medical technology, pharmaceutical manufacturing and related activities."],
          ["Renewable Energy", "Investment in eligible solar, wind and other renewable energy projects."],
          ["Infrastructure", "Investment in permitted infrastructure development and related business activities."],
          ["Logistics and Warehousing", "Investment in eligible supply-chain, storage, transportation and logistics businesses."],
          ["E-commerce", "Investment in permitted e-commerce business models, subject to specific conditions. Inventory-based e-commerce models have separate restrictions."],
        ],
      },
      { p: "The availability and conditions of foreign investment must be checked for the precise activity rather than relying only on a broad sector name." },
    ],
  },
  {
    id: "who",
    heading: "Who Can Invest in India?",
    blocks: [
      { p: "Eligible foreign investors may include the following categories. Eligibility depends on the applicable rules." },
      {
        bullets: [
          "Foreign individuals who qualify as persons resident outside India.",
          "Foreign companies and corporate entities.",
          "Foreign investment holding companies.",
          "Eligible investment funds and institutional investors.",
          "Foreign institutional / investment entities, where permitted.",
          "Overseas entities participating in joint ventures.",
          "Other permitted non-resident investors.",
        ],
      },
      { p: "The investor's residential status, beneficial ownership, country of origin, investment structure and proposed transaction must be assessed." },
      { p: "Investments involving entities or beneficial ownership connected with countries sharing a land border with India may be subject to additional conditions and approval requirements." },
    ],
  },
  {
    id: "indian-companies",
    heading: "Foreign Investment for Indian Companies and Business Owners",
    blocks: [
      { p: "Indian companies and business owners may explore foreign investment as a source of capital for growth, expansion and strategic partnerships." },
      { p: "Foreign investment may be considered for:" },
      {
        bullets: [
          "Establishing a new business venture.",
          "Expanding existing business operations.",
          "Setting up manufacturing facilities.",
          "Acquiring eligible technology and expertise.",
          "Entering joint ventures.",
          "Expanding into international markets.",
          "Strengthening business capital and operational capacity.",
        ],
      },
      { p: "The proposed investment must comply with the applicable ownership, sectoral, pricing, reporting and other regulatory requirements." },
    ],
  },
  {
    id: "structures",
    heading: "Investment Structures",
    blocks: [
      { p: "The structure of a foreign investment transaction depends on the business objective, investor profile and applicable regulatory framework. Common structures include:" },
      {
        cards: [
          ["Equity Investment", "A foreign investor subscribes to or acquires eligible equity instruments of an Indian company."],
          ["Joint Venture", "An Indian business and a foreign investor establish or participate in an eligible business arrangement with agreed ownership and governance structures."],
          ["Strategic Investment", "A foreign investor takes an eligible ownership interest in an existing Indian business to participate in its growth and development."],
          ["Investment in an LLP", "Foreign investment in an eligible Limited Liability Partnership is subject to applicable entry route, sectoral conditions and other regulatory requirements."],
          ["Investment in a New Indian Company", "An overseas investor may participate in establishing a new Indian entity, subject to the applicable incorporation and foreign investment framework."],
        ],
      },
      { p: "For investment in a private limited company, the transaction must follow the applicable entry route, pricing and reporting requirements. Each structure has different legal, ownership, tax, documentation and compliance implications." },
    ],
  },
  {
    id: "process",
    heading: "Investment Process in India",
    blocks: [
      { p: "The process, including registration and approval steps, depends on the sector, entry route, investor and investment structure. A typical transaction may involve the following stages." },
      {
        steps: [
          ["Identify the Investment Opportunity", "Determine the business activity, proposed investment amount, intended ownership percentage and investment objective."],
          ["Review Sectoral Eligibility", "Check the applicable sectoral cap, entry route, prohibited activities and sector-specific conditions."],
          ["Assess the Investor and Ownership Structure", "Review the investor's residential status, beneficial ownership, country connections and proposed ownership and control arrangements."],
          ["Select the Investment Structure", "Determine the appropriate investment instrument and structure, such as subscription to new shares, transfer of existing shares, joint venture or another permitted arrangement."],
          ["Obtain Required Approvals", "Where the Government Route or other regulatory approvals apply, complete the required application and approval process before proceeding with the investment."],
          ["Complete the Investment Transaction", "Complete the required agreements, valuation, payment arrangements, issue or transfer of securities and other transaction formalities."],
          ["Complete FEMA Reporting and Post-Investment Compliance", "Complete applicable reporting through the prescribed channels and within the relevant timelines. The reporting form and responsibility depend on the transaction type."],
          ["Maintain Ongoing Compliance", "The Indian investee entity must continue to comply with applicable foreign investment conditions, annual reporting, sector-specific requirements and other laws."],
        ],
      },
    ],
  },
  documentsSection({
    heading: COMMON_SECTION_HEADINGS.documents,
    to: "/requireddocument/fdi",
    label: "FDI documents",
    covers: "investor, investee entity, transaction and compliance papers",
  }),
  {
    id: "reporting",
    heading: "Reporting and FEMA Compliance",
    blocks: [
      { p: "Foreign investment transactions must comply with applicable reporting requirements under FEMA and the relevant regulations." },
      { p: "Depending on the transaction, prescribed reporting may include:" },
      {
        bullets: [
          ["FC-GPR", "Reporting of issue of eligible equity instruments by an Indian company to a person resident outside India."],
          ["FC-TRS", "Reporting of specified transfers of equity instruments between residents and non-residents."],
          ["Form DI", "Reporting of downstream investment by an Indian entity where applicable."],
          ["LLP-related reporting", "Prescribed forms for eligible foreign investment in LLPs."],
          ["Annual reporting", "Applicable annual foreign liabilities and assets reporting and other disclosures."],
        ],
      },
      { p: "The exact reporting obligation, filing responsibility, supporting documents and deadline must be confirmed for each transaction." },
      { p: "An investment should not be considered fully compliant merely because the funds have been received or shares have been issued." },
    ],
  },
  {
    id: "land-border",
    heading: "Investment from Countries Sharing a Land Border with India",
    blocks: [
      { p: "Foreign investment involving an investor or beneficial owner connected with a country sharing a land border with India may attract additional scrutiny and Government approval requirements." },
      { p: "The Government announced changes in 2026 to the beneficial ownership framework. Under the revised framework, certain investments involving non-controlling land-border-country beneficial ownership of up to 10% may be permitted through the Automatic Route, subject to applicable sectoral caps, entry routes, conditions and reporting." },
      { p: "Specified manufacturing investment proposals are also covered by an expedited approval framework." },
      { p: "These provisions should not be interpreted as a blanket exemption for all investors connected with land-border countries. The investor entity, beneficial ownership, control, sector and proposed transaction must be assessed individually." },
    ],
  },
  {
    id: "benefits",
    heading: "Benefits of Foreign Direct Investment in India",
    blocks: [
      { p: "When structured and implemented in compliance with applicable requirements, foreign investment can provide several business and economic benefits. The benefits depend on the nature and performance of the investment." },
      {
        cards: [
          ["Access to Capital", "Foreign investment can provide businesses with additional capital for eligible growth and expansion plans."],
          ["Technology and Expertise", "Strategic investors may contribute technical knowledge, processes and operational experience."],
          ["Business Expansion", "Investment can support capacity building, new facilities and entry into additional markets."],
          ["International Partnerships", "Joint ventures and strategic investments can connect Indian businesses with global networks."],
          ["Employment and Development", "Investment in eligible businesses can support business activity, job creation and economic development."],
        ],
      },
      { p: "The actual benefits depend on the nature and performance of the investment and are not guaranteed." },
    ],
  },
  {
    id: "opportunities",
    heading: "Investment Opportunities in India for Overseas Investors",
    blocks: [
      { p: "India offers investment opportunities across multiple permitted sectors and business models." },
      { p: "An overseas investor evaluating an Indian business should consider:" },
      {
        bullets: [
          "Sectoral eligibility and ownership limits.",
          "Regulatory entry route.",
          "Investment structure.",
          "Financial and commercial due diligence.",
          "Valuation and pricing requirements.",
          "Tax and repatriation considerations.",
          "Shareholder rights and governance.",
          "Reporting and ongoing compliance.",
        ],
      },
      { p: "A clear investment plan and appropriate transaction structure can help investors evaluate opportunities before committing capital." },
    ],
  },
  {
    id: "how-indexia",
    heading: "How Indexia Can Help",
    blocks: [
      { p: "Indexia aims to help businesses and investors explore foreign investment opportunities and understand the broad requirements involved in a transaction. This page explains the framework for general awareness. Foreign direct investment is an investment route, not a loan product." },
      { p: "This page does not advertise legal, tax or FEMA filing services. Any related services are subject to availability and partner arrangements. Technology can support digital document handling, status tracking and compliance monitoring." },
      { p: "Depending on the services actually available, assistance may include:" },
      {
        bullets: [
          "Initial investment requirement discussions.",
          "Understanding the proposed business activity.",
          "Exploring potential investment structures.",
          "Identifying broad regulatory considerations.",
          "Connecting with relevant professional or business partners.",
          "Understanding the general investment process.",
        ],
      },
      { p: "Legal, tax, valuation and regulatory filings should be handled by appropriately qualified professionals and authorised institutions. Indexia does not act as a consultant, a law firm, a regulator or an authorised dealer bank. Any approval or compliance decision remains with the relevant Government authority or regulator." },
      { p: "Important considerations before you proceed: foreign investment rules can change, and sector-specific conditions apply. Investors and Indian companies should verify the applicable policy, sectoral cap, entry route, pricing requirements, ownership and control conditions, reporting obligations and other regulatory requirements before proceeding." },
    ],
  },
  {
    id: "explore",
    heading: "Explore Foreign Investment Opportunities with Indexia",
    blocks: [
      { p: "Are you an overseas investor exploring opportunities in India or an Indian business considering foreign investment?" },
      { p: "Connect with Indexia to discuss your proposed investment requirement and explore the broad options available." },
      { link: { before: "Reach us through our", label: "contact page", to: "/contact", after: "to make a foreign investment enquiry and understand the next steps." } },
      { link: { before: "For business funding, see our", label: "Business Loan", to: "/business-loan", after: "page." } },
      { link: { before: "For project finance, see our", label: "Project Loan", to: "/project-loan", after: "page." } },
      { link: { before: "For operational finance, see our", label: "Working Capital", to: "/working-capital", after: "page." } },
    ],
  },
  {
    id: "near-me",
    heading: "Best FDI Near Me",
    blocks: [
      { p: "Looking for FDI guidance near you? The right structure depends on your business activity, sector and investment plan. Indexia Finance helps businesses and investors understand broad requirements and explore foreign investment options. Check the applicable sectoral rules and get advice from qualified professionals before you invest. Indexia is not a regulator, law firm or investment adviser, and it does not guarantee approval." },
    ],
  },
  faqSection(faqs),
  {
    id: COMMON_SECTION_IDS.disclaimer,
    heading: COMMON_SECTION_HEADINGS.disclaimer,
    blocks: [
      { p: "Indexia Finance is not a Government authority, investment regulator, law firm or authorised dealer bank. Information on this page is for general awareness and does not constitute legal, tax, financial or investment advice. Foreign investment is subject to FEMA, applicable rules and regulations, the prevailing FDI policy, sector-specific conditions and other applicable laws. Investment eligibility, approvals, reporting obligations and compliance requirements must be assessed for each transaction by qualified professionals and relevant authorities. Indexia does not guarantee investment approval, funding or completion of any foreign investment transaction." },
      { p: "Last reviewed: December 2026. Foreign investment policy can change. Official references: RBI Master Direction on Foreign Investment in India, the Foreign Investment Facilitation Portal (fifp.gov.in) and Press Information Bureau releases." },
    ],
  },
]);

const FDIDetail = () => (
  <ShowDetailLayout
    loanName="FDI"
    heroTitle="Foreign Direct Investment (FDI)"
    heroSubtitle="Understand Foreign Investment Opportunities and Regulations in India"
    bannerTitle="Explore Foreign Investment Opportunities in India"
    seoTitle="FDI in India | Foreign Direct Investment & Regulations"
    seoDescription="Explore Foreign Direct Investment (FDI) in India. Understand investment routes, sectoral limits, government approvals, FEMA regulations and compliance requirements."
    breadcrumb="FDI"
    bannerBg={bannerBg}
    docsHref="/requireddocument/fdi"
    applySlug="fdi"
    seoPath="/fdi/"
    sections={sections}
    faqs={faqs}
  />
);

export default FDIDetail;
