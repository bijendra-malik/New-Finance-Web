import { Link } from "react-router-dom";
import { Home } from "lucide-react";

type HeroBreadcrumbProps = {
  label: string;
  href?: string;
};

const CRUMB_CLASS =
  "rounded-full font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

const HeroBreadcrumb = ({ label, href }: HeroBreadcrumbProps) => {
  const separatorIndex = href
    ? [" · ", " / "]
      .map((separator) => label.indexOf(separator))
      .filter((index) => index !== -1)
      .sort((a, b) => a - b)[0]
    : undefined;
  const linked = separatorIndex === undefined ? label : label.slice(0, separatorIndex);
  const rest = separatorIndex === undefined ? "" : label.slice(separatorIndex);

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs text-white/70 backdrop-blur-sm sm:mb-6 sm:gap-2 sm:px-3.5 sm:text-sm"
    >
      <Home className="size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <Link
        to="/"
        className="rounded-full transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Home
      </Link>
      <span aria-hidden="true" className="text-white/35">
        /
      </span>

      {href ? (
        <>
          <Link to={href} className={CRUMB_CLASS}>
            {linked}
          </Link>
          {rest && (
            <span aria-current="page" className="font-semibold text-white/90">
              {rest}
            </span>
          )}
        </>
      ) : (
        <span aria-current="page" className="font-semibold text-white/90">
          {label}
        </span>
      )}
    </nav>
  );
};

export default HeroBreadcrumb;
