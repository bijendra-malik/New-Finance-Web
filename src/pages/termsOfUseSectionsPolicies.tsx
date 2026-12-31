import {
  LegalBullets as Bullets,
  LegalContactTable,
  LegalSection as Section,
  LegalSubHeading as SubHeading,
} from "../components/common/LegalPageParts";
import { LEGAL_STORAGE_POINTS as STORAGE_POINTS } from "../constants/legalContent";
import { CONTACT_INFO, RIGHTS_POINTS } from "./termsOfUseContent";

/** Storage, fees, rights, security and contact sections of the Terms of Use page. */
const TermsPolicySections = () => (
  <>
    <Section title="Cookies, Local Storage and Third-Party Content">
      <p>
        We do not use cookies for advertising, profiling or cross-site tracking,
        and this website does not load third-party analytics or advertising
        scripts. We do use your browser's local and session storage to make the
        site work:
      </p>
      <Bullets items={STORAGE_POINTS} />
      <p>
        This stored data stays on your device until the site removes it, you sign
        out, or you clear your browser storage. Clearing it may sign you out or
        lose an application that is still in progress; applications already sent
        to us are not affected. You can block or delete browser storage through
        your browser settings, although some features may then not work.
      </p>
      <SubHeading>Third-Party Content</SubHeading>
      <p>
        Some pages embed or link to third-party services — for example the Google
        Maps map on our Contact page, links to our social media profiles, and
        lender or partner websites. Those services may set their own cookies and
        handle your information under their own privacy policies. We do not
        control their content or their data practices, and we encourage you to
        read their policies before sharing information with them.
      </p>
    </Section>

    <Section title="Fees, Cancellations and Refunds">
      <SubHeading>Fees</SubHeading>
      <p>
        Where Indexia Finance charges a fee for a service — for example a franchise
        plan fee — the amount, what it covers, its validity and whether GST is
        included are shown to you before you pay. Franchise plan fees are exclusive
        of GST, and the agreement fee is adjustable against payout under the
        monthly plan as described on the Franchise page.
      </p>
      <p>
        Interest, processing fees, insurance, valuation, legal and other
        loan-related charges are set by the lender, not by us, and are disclosed in
        the lender's sanction letter and Key Fact Statement. If your offer changes,
        those charges may change too. We will never ask you to share an OTP or make
        a payment to “release” a loan; if you receive such a request, do not act on
        it and report it to us.
      </p>

      <SubHeading>Cancellation Policy</SubHeading>
      <p>
        We aim to help customers as far as possible and therefore keep a liberal
        cancellation policy. Under this policy:
      </p>
      <Bullets
        items={[
          "A cancellation request for a service you paid Indexia Finance for is accepted only if we receive it within 72 hours of the payment. We cannot cancel once your details have been passed to a bank, NBFC, vendor or other third party and that party has begun processing; in that case the third party's terms apply.",
          "Same-day services cannot be cancelled.",
          "Offers and promotions run on special occasions carry the validity and cancellation terms stated with the offer.",
          "If a service is not as described or does not meet your expectations, tell us within 24 hours of receiving it. Our support team will review your complaint and decide what is appropriate.",
          "If you are charged for something you did not request, report it within 21 days of the charge so we can investigate.",
          "To cancel, email contactus@indexiafinance.com with your name, registered mobile number, payment reference and the service concerned.",
          "These timelines do not limit any right you have under consumer law.",
        ]}
      />

      <SubHeading>Refund Policy</SubHeading>
      <p>
        Fees paid to Indexia Finance are not automatically refundable. If you are
        not satisfied with a service, we will take the issue seriously and try to
        resolve it as quickly as possible.
      </p>
      <p>
        To request a refund, contact us with your payment details and payment
        reference within ninety (90) days of the payment, and tell us why you are
        asking. We use that feedback to improve our services. We do not refund a
        service that has been delivered in full — for example completed franchise
        onboarding or a service that has been fully performed — or a payment where
        a lender or other third party has already begun processing at your request
        and its own charges apply.
      </p>
      <p>
        Approved refunds are processed within 21 days to the original payment
        method. Your bank or payment provider may take additional time to credit
        the amount. Charges levied by a lender are refunded only under that
        lender's policy.
      </p>
    </Section>

    <Section title="Keeping Your Information Secure">
      <p>
        We use technical and organisational measures to protect your information,
        including encrypted connections (HTTPS), OTP verification, token-based
        sessions, restricted access for staff and service providers, and logging
        and monitoring to detect misuse. Access is limited to people who need it
        to provide the service.
      </p>
      <p>
        No method of transmission or storage is completely secure. Please protect
        your OTP and device, avoid using shared or public computers for your
        application, sign out when you finish, and tell us promptly at
        contactus@indexiafinance.com or support@indexiafinance.com if you believe
        your account or information has been compromised.
      </p>
    </Section>

    <Section title="How Long We Keep Information">
      <p>
        We keep account and application records for as long as your account is
        active and afterwards for as long as needed to meet legal, regulatory, tax,
        audit, KYC and anti-money-laundering requirements, to resolve complaints
        and to establish or defend legal claims. Records relating to the lenders we
        work with may need to be kept for the periods those lenders are required to
        observe.
      </p>
      <p>
        Application drafts held in your browser are kept for up to 24 hours, and
        other browser data remains until you clear it. Franchise records are kept
        for the term of the agreement and the statutory retention period afterwards.
        Enquiries are kept for as long as needed to respond and keep a record of the
        conversation.
      </p>
      <p>
        When information is no longer needed, we delete it or anonymise it, unless
        we are required to keep it. If you ask us to delete your data, we will
        explain what can be deleted and what must be retained by law.
      </p>
    </Section>

    <Section id="your-rights" title="Your Rights and Choices">
      <p>
        If you are in India, the Digital Personal Data Protection Act, 2023 gives
        you the right to:
      </p>
      <Bullets items={RIGHTS_POINTS} />
      <p>
        To exercise any of these rights, email contactus@indexiafinance.com with
        “Privacy request” in the subject line. We may need to verify your identity
        before we act, and we will respond within the time required by law. If you
        are not satisfied with our response, you may complain to the Data
        Protection Board of India.
      </p>
      <p>
        You can also clear the data this website stores in your browser through
        your browser settings, sign out of your account, and opt out of marketing
        messages using the unsubscribe link in the message or by writing to us.
      </p>
    </Section>

    <Section title="Marketing Communications">
      <p>
        We send service messages about your application, OTPs and security notices
        as part of providing the service; you cannot opt out of these while you
        have an active application. We send promotional messages about products,
        offers or third-party services only where you have opted in or where the
        law permits it. You can opt out at any time, and we will stop sending
        promotional messages within a reasonable period.
      </p>
    </Section>

    <Section title="Third-Party Links">
      <p>
        This website may link to websites we do not control, including lender,
        partner and social media sites. A link is provided for convenience and does
        not mean we endorse that site or its content. We are not responsible for
        the accuracy, availability or privacy practices of other websites, and
        their terms and privacy policies apply when you visit them.
      </p>
    </Section>

    <Section title="Disclaimer">
      <p>
        The information on this website — including indicative interest rates,
        loan limits, tenures, eligibility criteria and timelines — is provided for
        general information only. It is not an offer, sanction or commitment of
        credit, and it may change without notice. Approval, loan amount, interest
        rate, fees and disbursal are decided solely by the lender under its policy
        and applicable regulatory directions.
      </p>
      <p>
        Our EMI and eligibility calculators produce estimates based on the inputs
        you provide and the assumptions shown on the page. They are not quotations
        and should not be relied on as a commitment from us or from any lender. You
        should confirm the final terms with the lender before acting on them.
      </p>
      <p>
        We try to keep the information on this site accurate and up to date, but we
        do not warrant that it is complete, accurate or suitable for your purpose.
        Any reliance you place on it is at your own risk. To the extent permitted
        by law, we are not liable for indirect or consequential loss, loss of data
        or profits, or for the website being unavailable because of technical issues
        beyond our control.
      </p>
      <p>
        Nothing in these terms excludes or limits any liability that cannot lawfully
        be excluded, or any right you have under applicable consumer law.
      </p>
    </Section>

    <Section title="BO Clause">
      <p>
        We, as a service provider, are under no liability whatsoever in respect of
        any loss or damage arising directly or indirectly out of the decline of
        authorisation for any transaction, on account of the cardholder having
        exceeded the preset limit mutually agreed by us with our acquiring bank
        from time to time.
      </p>
    </Section>

    <Section title="Changes to These Terms">
      <p>
        We may update these terms and the privacy information on this page as our
        services, technology or the law change. The “last updated” date at the top
        of the page will change when we do. Where a change materially affects how we
        use your personal data, we will notify you on the site or by email or SMS
        before it takes effect where practicable. Continuing to use the site after an
        update means you accept the revised terms.
      </p>
    </Section>

    <Section title="Governing Law and Disputes">
      <p>
        These terms are governed by the laws of India. Subject to any right you have
        under consumer law, the courts at New Delhi have exclusive jurisdiction over
        disputes arising from your use of this website. Before starting proceedings,
        please write to us at contactus@indexiafinance.com so we can try to resolve
        the issue.
      </p>
    </Section>

    <Section title="Contacting Us">
      <p>
        If you have any questions about these terms, the information we collect, or
        how we use it, please contact us:
      </p>
      <LegalContactTable items={CONTACT_INFO} />
    </Section>
  </>
);

export default TermsPolicySections;
