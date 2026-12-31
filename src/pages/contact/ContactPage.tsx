import PageBanner from "../../components/common/PageBanner";
import LeadForm from "../../components/form/LeadForm";
import { submitContactEnquiry } from "../../api/contact";
import { ROUTES } from "../../constants/routes";
import useSEO from "../../hooks/useSEO";
import ContactChannelsPanel from "./ContactChannelsPanel";
import ContactOfficeSection from "./ContactOfficeSection";
import { CONTACT_FORM_FIELDS } from "./contactData";

const PANEL_CLASS = "overflow-hidden rounded-2xl border border-(--border-subtle) bg-white shadow-sm";

const ContactPage = () => {
  useSEO({
    title: "Contact Us",
    description:
      "Get in touch with Indexia Finance — call our landline or mobile, email the loans or general team, and follow us on social. Loan enquiries, franchise partnerships and associate onboarding.",
    path: ROUTES.contact,
  });

  return (
    <>
      <PageBanner
        breadcrumb="Contact Us"
        title="We're Here to"
        highlight="Serve You"
        tagline="Now, Right Bank Will Come at Your Doorstep"
      />

      <div className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:px-8 md:py-16">
          {/* Editorial intro */}
          <header className="mb-8 border-t border-(--border-subtle) pt-5 sm:mb-10 sm:pt-6">
            <div className="grid gap-3 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-(--brand-navy)">
                  Contact / Loan Help Desk
                </p>
                <h2 className="mt-2 max-w-2xl text-[28px] font-extrabold leading-[1.08] tracking-tight text-(--text-strong) sm:text-3xl md:text-4xl">
                  Let Us Know About <span className="text-(--brand-teal-deep)">Your Query</span>
                </h2>
              </div>
              <p className="max-w-xl text-[13px] leading-relaxed text-(--text-muted) sm:text-sm md:justify-self-end md:pb-1 md:text-right">
                Tell us what you need — our loan specialists will get back to you.
              </p>
            </div>
          </header>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-5">
            <ContactChannelsPanel />

            {/* Enquiry Form */}
            <section aria-labelledby="enquiry-form-heading" className={`${PANEL_CLASS} lg:col-span-3`}>
              <div
                className="h-1 w-full"
                style={{ background: "linear-gradient(90deg, var(--brand-teal), var(--brand-teal-deep))" }}
              />
              <div className="p-4 sm:p-6 md:p-8">
                <div className="mb-6 flex flex-col gap-3 border-b border-(--border-subtle) pb-5 sm:mb-7 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-(--brand-teal-deep)">
                      Enquiry form
                    </p>
                    <h2
                      id="enquiry-form-heading"
                      className="mt-1 text-xl font-extrabold tracking-tight text-(--text-strong)"
                    >
                      Send an Enquiry
                    </h2>
                  </div>
                  <p className="max-w-60 text-xs leading-5 text-(--text-muted) sm:text-right">
                    We will use the mobile number or email you give us to reply.
                  </p>
                </div>

                <LeadForm
                  submitLabel="Send Enquiry"
                  successTitle="Enquiry Sent!"
                  successMessage="Thank you for reaching out. Our team will get back to you shortly."
                  submitErrorMessage="We could not send your enquiry just now. Please try again or call us on +91 11 4629 1155."
                  onSubmit={async (values) => {
                    const response = await submitContactEnquiry({
                      name: values.name.trim(),
                      mobile: values.phone.trim(),
                      email: values.email.trim(),
                      topic: values.topic,
                      message: values.message.trim(),
                      source: "website-contact",
                    });
                    return response.message;
                  }}
                  fields={CONTACT_FORM_FIELDS}
                />
              </div>
            </section>
          </div>

          <ContactOfficeSection />
        </div>
      </div>
    </>
  );
};

export default ContactPage;
