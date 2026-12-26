import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { EMAIL_LOANS, PHONE_LANDLINE, PHONE_LANDLINE_HREF } from "../../constants/companyContact";

/** Bottom help band shown after all FAQ groups. */
const FaqHelpCta = () => (
  <div
    className="mt-12 overflow-hidden rounded-2xl text-white"
    style={{ background: "linear-gradient(135deg, var(--brand-navy-deep) 0%, var(--brand-navy) 100%)" }}
  >
    <div className="flex flex-col gap-5 px-6 py-7 sm:px-8 sm:py-8 md:flex-row md:items-center md:justify-between">
      <div className="min-w-0">
        <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">Still have questions?</h3>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-white/75">
          <a
            href={PHONE_LANDLINE_HREF}
            className="inline-flex items-center gap-2 font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors duration-300 hover:text-(--brand-yellow) hover:decoration-(--brand-yellow)"
          >
            <Phone size={15} aria-hidden="true" className="shrink-0" />
            {PHONE_LANDLINE}
          </a>
          <a
            href={`mailto:${EMAIL_LOANS}`}
            className="inline-flex items-center gap-2 break-all font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors duration-300 hover:text-(--brand-yellow) hover:decoration-(--brand-yellow)"
          >
            <Mail size={15} aria-hidden="true" className="shrink-0" />
            {EMAIL_LOANS}
          </a>
        </div>
      </div>
      <Link
        to="/contact"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-(--brand-yellow) px-6 py-3 text-sm font-bold text-(--brand-navy) transition-all duration-300 hover:-translate-y-0.5 hover:brightness-95 active:scale-95"
      >
        Contact us →
      </Link>
    </div>
  </div>
);

export default FaqHelpCta;
