import { useState, type CSSProperties, type SyntheticEvent } from "react";
import { socialLinks } from "../../constants/socialLinks";
import { FOOTER_HEADING } from "./FooterLink";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FooterSubscribe = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubscribe = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setError("Enter your email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setEmail("");
  };

  return (
    <div className="grid items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-3 max-sm:justify-items-center max-sm:text-center sm:p-4 md:grid-cols-[auto_minmax(0,1fr)] md:gap-6 md:p-5 lg:flex lg:justify-between lg:gap-10">
      <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-3 max-sm:justify-center">
        <p className={FOOTER_HEADING}>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-(--brand-teal)" />
          Follow
        </p>
        <div className="flex flex-wrap gap-2.5">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.name} — ${social.handle}`}
                title={`${social.name} — ${social.handle}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-(--soc) text-[13px] text-white ring-1 ring-white/20 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:ring-white/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-yellow) motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                style={{ "--soc": social.brand } as CSSProperties}
              >
                <Icon aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>

      <div className="flex w-full min-w-0 flex-col max-sm:items-center md:border-l md:border-white/10 md:pl-6 lg:w-auto lg:border-l-0 lg:pl-0">
        <p className="mb-2 text-sm text-white/75">
          Subscribe for the latest loan updates and offers.
        </p>
        <form
          className="flex w-full flex-col items-start max-sm:items-center lg:w-auto"
          onSubmit={handleSubscribe}
          noValidate
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address for newsletter
          </label>
          <div
            className={`flex min-h-11 w-full overflow-hidden rounded-xl border bg-white/8 transition-colors focus-within:border-(--brand-yellow)/70 sm:max-w-sm lg:w-72 lg:max-w-none xl:w-80 ${
              error ? "border-red-300/70" : "border-white/15"
            }`}
          >
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "newsletter-error" : undefined}
              placeholder="Your Email Address"
              className="min-w-0 flex-1 border-none bg-transparent px-3.5 py-2.5 text-base text-white outline-none placeholder:text-white/55 sm:text-sm"
            />
            <button
              type="submit"
              className="shrink-0 cursor-pointer whitespace-nowrap border-none bg-(--brand-teal) px-4 text-xs font-bold text-white transition-colors duration-200 hover:bg-(--brand-teal-deep) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--brand-yellow) motion-reduce:transition-none sm:px-5"
            >
              Subscribe
            </button>
          </div>
          {error && (
            <p id="newsletter-error" role="alert" className="mt-1.5 text-center text-xs text-red-300">
              {error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default FooterSubscribe;
