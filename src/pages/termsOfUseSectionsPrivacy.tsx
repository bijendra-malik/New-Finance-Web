import {
  LegalBullets as Bullets,
  LegalInfoGroups,
  LegalLeadList,
  LegalSection as Section,
  LegalSubHeading as SubHeading,
} from "../components/common/LegalPageParts";
import { LEGAL_SHARING_POINTS as SHARING_POINTS } from "../constants/legalContent";
import { INFO_GROUPS, USE_POINTS } from "./termsOfUseContent";

/** "Who we are" through "Credit score, eligibility and lender decisions". */
const TermsPrivacySections = () => (
  <>
    <Section title="Who We Are">
      <p>
        The website is operated by Indexia Finserve Pvt. Ltd. (Indexia Finance),
        an Indexia Group company, with its office at 213, Second Floor, Imperial
        Tower, Near Gurudwara, C Block Commercial Complex, Naraina Vihar, New
        Delhi – 110028. In these terms, “we”, “us” and “our” refer to Indexia
        Finance, and “you” and “your” refer to the person using this website.
      </p>
      <p>
        Indexia Finance helps you apply for loans offered by banks, non-banking
        financial companies (NBFCs) and other lenders, check your initial
        eligibility, track your application, and apply to partner with us as a
        Franchisee. Loan applications submitted through this website are assessed
        and decided by the lender, not by us.
      </p>
      <p>
        By browsing this website, creating an account or submitting an application,
        you agree to these terms. If you do not agree with them, please do not use
        the site. These terms should be read with our website terms and conditions
        and any terms shown for a specific product, form or offer. Where those
        specific terms conflict with this page, the specific terms apply to that
        product or service.
      </p>
    </Section>

    <Section title="Using This Website">
      <Bullets
        items={[
          "You must be at least 18 years old and legally able to enter into a contract. Loan products are offered to applicants who meet the lender's eligibility and geographic criteria.",
          "Information you give us must be true, accurate, current and your own. Submitting another person's PAN or mobile number, or false income or employment details, is a misuse of the service and may amount to an offence.",
          "Keep your OTPs, account access and device secure. You are responsible for activity carried out through your account or device. Tell us immediately if you suspect unauthorised access.",
          "We may refuse, suspend or withdraw access to the site or an application where we suspect fraud, misuse or a breach of these terms, or where a legal or regulatory requirement makes it necessary.",
          "Do not scrape or copy the site, attempt to reverse engineer it, introduce malware, probe or bypass security or rate limits, or use the site for any unlawful purpose.",
        ]}
      />
    </Section>

    <Section id="information-we-collect" title="Information We Collect">
      <p>
        We collect only the information we need to provide the service you ask
        for. Most of it you give us directly in the forms on this site; some is
        created when you use the site. The categories are set out below.
      </p>

      <LegalInfoGroups groups={INFO_GROUPS} />

      <SubHeading>Documents and Children's Data</SubHeading>
      <p>
        This website does not currently accept document uploads. If you email
        documents to us or share them with our team, they form part of your
        application record and are handled in the same way as the information
        described above. Our services are for people aged 18 and over, and we do
        not knowingly collect personal data from children.
      </p>
    </Section>

    <Section id="how-we-use-information" title="How We Use Your Information">
      <p>We use the information described above to:</p>
      <Bullets items={USE_POINTS} />
      <p>
        We process personal data on the basis of the consent you give when you
        submit a form or accept these terms, to perform the service you have
        requested, and to comply with the law. Where we rely on consent, you may
        withdraw it at any time — but we may then be unable to process your
        application, and we may still need to keep records that the law requires
        us to retain.
      </p>
    </Section>

    <Section title="How We Share Your Information">
      <p>We share personal data only as needed for the purposes above:</p>
      <LegalLeadList points={SHARING_POINTS} />
      <p>
        We do not sell your personal information, and we do not share it with
        advertisers. We do not use your data for third-party advertising.
      </p>
    </Section>

    <Section title="Credit Score, Eligibility and Lender Decisions">
      <p>
        As part of your application you enter the credit score shown on your
        credit report. The score can be entered only once for an application and
        cannot be changed after submission, so please check it before you submit.
      </p>
      <p>
        Our eligibility check is an initial assessment based on the details you
        provide. It is not an approval, sanction letter or offer of credit. The
        lender independently assesses your application, and approval, loan amount,
        interest rate, tenure, fees and disbursal are decided by the lender under
        its own policy and applicable Reserve Bank of India directions. We do not
        guarantee that an application will be approved, the terms you will be
        offered, or any timeline for disbursal.
      </p>
      <p>
        We may receive a fee or commission from a lender or partner when an
        application is successfully referred. This does not change the information
        we collect, the eligibility assessment or the lender's decision.
      </p>
    </Section>
  </>
);

export default TermsPrivacySections;
