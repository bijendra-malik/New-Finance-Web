import PageBanner from "../components/common/PageBanner";
import useSEO from "../hooks/useSEO";

/**
 * Terms & Conditions — mirrored from indexiafinance.com/terms-conditions.
 */

const TERMS: string[] = [
  "The content of the pages of this website is for your general information and use only. It is subject to change without notice.",
  "All trade marks reproduced in this website which are not the property of, or licensed to, the operator are acknowledged on the website.",
  "This website contains material which is owned by or licensed to us. This material includes, but is not limited to, the design, layout, look, appearance and graphics. Reproduction is prohibited other than in accordance with the copyright notice, which forms part of these terms and conditions.",
  "From time to time this website may also include links to other websites. These links are provided for your convenience to provide further information. They do not signify that we endorse the website(s). We have no responsibility for the content of the linked website(s).",
  "Unauthorised use of this website may give rise to a claim for damages and/or be a criminal offence.",
  "You may not create a link to this website from another website or document without Indexia Finance's prior written consent.",
  "Your use of this website and any dispute arising out of such use of the website is subject to the laws of India or other regulatory authority.",
  "Your use of any information or materials on this website is entirely at your own risk, for which we shall not be liable. It shall be your own responsibility to ensure that any products, services or information available through this website meet your specific requirements.",  
    "Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials found or offered on this website for any particular purpose. You acknowledge that such information and materials may contain inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.",
];

const TermsConditionsPage = () => {
  useSEO({
    title: "Terms & Conditions",
    description:
      "Indexia Finance website terms and conditions — use of content, trademarks, linked websites and governing law.",
    path: "/terms-conditions",
  });

  return (
    <>
      <PageBanner
        breadcrumb="Terms & Conditions"
        title="Terms &"
        highlight="Conditions"
        tagline="Now, Right Bank Will Come at Your Doorstep"
      />

      <div className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12">
          {/* Owner / welcome block */}
          <section aria-labelledby="tnc-owner-heading" className="w-full">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-(--brand-navy)">
              Our Terms
            </p>
            <h2 id="tnc-owner-heading" className="mt-2 mb-4 text-xl font-extrabold leading-tight text-slate-900 sm:text-2xl md:text-3xl">
              Website Owner &amp; Scope
            </h2>
            <div className="space-y-4 wrap-break-word text-sm leading-6 text-gray-600 sm:leading-7 md:text-[15px]">
              <p>
                The Website Owner, including subsidiaries and affiliates — Indexia
                Finance, Bijendra Malik, or "we", "us" or "our" — provides the
                information contained on this website, or any of the pages comprising
                the website, to visitors and applicants (cumulatively referred to as
                "you" or "your") subject to the terms and conditions set out in these
                website terms and conditions, the privacy policy, and any other
                relevant terms and conditions, policies and notices which may be
                applicable to a specific section or module of the website.
              </p>
              <p>
                Welcome to our website. If you continue to browse and use this
                website, you are agreeing to comply with and be bound by the
                following terms and conditions of use, which together with our
                privacy policy govern Indexia Finance's relationship with you in
                relation to this website.
              </p>
              <p>
                The term "Indexia Finance" or "us" or "we" refers to the owner of the
                website whose registered office is 2A, 1402, New Mhada Complex, Near
                Lokhandwala Circle, Andheri West, Mumbai-400053. Our company
                registration number is AMAPM9608ASD001, Mumbai. The term "you"
                refers to the user or viewer of our website.
              </p>
            </div>
          </section>

          {/* Numbered conditions */}
          <section aria-labelledby="tnc-conditions-heading" className="mt-8 border-t border-slate-200 pt-5 sm:mt-10 sm:pt-6">
            <h2
              id="tnc-conditions-heading"
              className="mb-5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl"
            >
              The Use of This Website Is Subject to the Following Terms of Use
            </h2>
            <ol className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2">
              {TERMS.map((term, index) => {
                const spanFull = TERMS.length % 2 === 1 && index === TERMS.length - 1;
                return (
                  <li
                    key={term.slice(0, 24)}
                    className={`flex min-w-0 items-start gap-3 rounded-xl p-3.5 sm:gap-4 sm:p-4${spanFull ? " md:col-span-2" : ""}`}
                    style={{ background: "rgba(6,106,156,0.035)" }}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-extrabold text-white"
                      style={{ background: "linear-gradient(135deg, var(--brand-navy), var(--brand-teal))" }}
                    >
                      {index + 1}
                    </span>
                    <p className="min-w-0 flex-1 wrap-break-word pt-0.5 text-sm leading-6 text-gray-600 sm:leading-7 md:text-[15px]">{term}</p>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Boilerplate / card-liability clause */}
          <section aria-labelledby="tnc-card-heading" className="mt-8 border-t border-slate-200 pt-5 sm:mt-10 sm:pt-6">
            <h2 id="tnc-card-heading" className="mb-3 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
              Card Payment Liability
            </h2>
            <p className="w-full wrap-break-word text-sm leading-6 text-gray-600 sm:leading-7 md:text-[15px]">
              "We, as a service provider, shall be under no liability whatsoever in
              respect of any loss or damage arising directly or indirectly out of
              the decline of authorisation for any transaction, on account of the
              cardholder having exceeded the preset limit mutually agreed by us with
              our acquiring bank from time to time."
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default TermsConditionsPage;
