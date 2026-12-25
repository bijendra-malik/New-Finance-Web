import type { CSSProperties } from "react";
import { ArrowUpRight, Clock, Mail, Phone } from "lucide-react";
import { socialLinks } from "../../constants/socialLinks";
import { EMAIL_LINES, PHONE_LINES } from "./contactData";

const ROW_CLASS =
  "group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 transition-colors hover:border-white/25 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-yellow)";

const SECTION_HEADING_CLASS =
  "flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80";

const ContactChannelsPanel = () => (
  <aside
    aria-labelledby="contact-desk-heading"
    className="relative flex flex-col overflow-hidden rounded-2xl text-white shadow-[0_24px_48px_-28px_rgba(6,106,156,0.55)] lg:col-span-2"
    style={{
      background: "linear-gradient(160deg, var(--brand-navy-deep) 0%, var(--brand-navy) 100%)",
    }}
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, rgba(255,255,255,0.045) 0, rgba(255,255,255,0.045) 1px, transparent 1px, transparent 16px)",
      }}
    />

    <div className="relative flex flex-1 flex-col">
      <div className="flex flex-1 flex-col justify-center px-6 py-5 md:px-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-(--brand-yellow)">
          Direct lines
        </p>
        <h2 id="contact-desk-heading" className="mt-1.5 text-2xl font-extrabold leading-tight tracking-tight">
          Happy to Serve You at Your Doorstep.
        </h2>
        <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/75">
          <Clock className="h-3.5 w-3.5 text-(--brand-teal)" aria-hidden="true" />
          Mon–Sat · 9:30 AM – 6:30 PM IST
        </p>
      </div>

      <section
        aria-labelledby="contact-call-heading"
        className="flex flex-1 flex-col justify-center border-t border-white/10 px-6 py-4 md:px-7"
      >
        <h3 id="contact-call-heading" className={SECTION_HEADING_CLASS}>
          <Phone className="h-4 w-4 text-(--brand-teal)" aria-hidden="true" />
          Call
        </h3>
        <ul className="mt-2.5 grid gap-1.5">
          {PHONE_LINES.map((line) => (
            <li key={line.href}>
              <a href={line.href} className={ROW_CLASS}>
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-white/70">
                  {line.label}
                </span>
                <span className="flex items-center gap-1.5 text-[15px] font-bold tracking-tight text-white transition-colors group-hover:text-(--brand-yellow)">
                  {line.number}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="contact-write-heading"
        className="flex flex-1 flex-col justify-center border-t border-white/10 px-6 py-4 md:px-7"
      >
        <h3 id="contact-write-heading" className={SECTION_HEADING_CLASS}>
          <Mail className="h-4 w-4 text-(--brand-teal)" aria-hidden="true" />
          Write to Us
        </h3>
        <ul className="mt-2.5 grid gap-1.5">
          {EMAIL_LINES.map(({ label, email }) => (
            <li key={email}>
              <a href={`mailto:${email}`} className={ROW_CLASS}>
                <span className="min-w-0">
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-(--brand-yellow)">
                    {label}
                  </span>
                  <span className="mt-0.5 block break-all text-[13.5px] font-semibold text-white/90 transition-colors group-hover:text-white">
                    {email}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-white/35 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--brand-yellow)"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="border-t border-white/10 px-6 py-3.5 md:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">Follow Us</p>
          <ul aria-label="Indexia Finance social profiles" className="flex items-center gap-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${social.name} — ${social.handle}`}
                    title={`${social.name} — ${social.handle}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-(--brand) text-white ring-1 ring-white/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white hover:text-(--brand) hover:ring-white/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-yellow) motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    style={{ "--brand": social.brand } as CSSProperties}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  </aside>
);

export default ContactChannelsPanel;
