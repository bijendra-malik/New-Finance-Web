import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight } from "lucide-react";

export const FOOTER_HEADING =
  "flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-(--brand-yellow)";

const LINK_BASE =
  "group flex w-fit items-center gap-2 py-1.5 text-sm text-white/70 no-underline transition-colors duration-200 ease-out hover:text-(--brand-yellow) focus-visible:text-(--brand-yellow) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-yellow) motion-reduce:transition-none";

type FooterLinkProps = {
  to: string;
  label: string;
  external?: boolean;
};

export function FooterLink({ to, label, external }: FooterLinkProps) {
  const inner = (
    <>
      {external ? (
        <span
          aria-hidden="true"
          className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
        >
          <ChevronRight className="absolute h-3.5 w-3.5 text-(--brand-teal) transition-all duration-200 ease-out group-hover:-translate-x-1 group-hover:opacity-0 group-focus-visible:-translate-x-1 group-focus-visible:opacity-0 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
          <ArrowUpRight className="absolute h-3.5 w-3.5 translate-y-0.5 text-(--brand-yellow) opacity-0 transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0" />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
        >
          <ChevronRight className="h-3.5 w-3.5 text-(--brand-teal) transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-(--brand-yellow) motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
        </span>
      )}
      {label}
    </>
  );

  return external ? (
    <a href={to} target="_blank" rel="noreferrer" className={LINK_BASE}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={LINK_BASE}>
      {inner}
    </Link>
  );
}

/** Small legal link for the footer bottom bar. */
export function LegalLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="inline-block py-1 text-xs text-white/65 no-underline transition-colors duration-200 hover:text-(--brand-yellow) focus-visible:text-(--brand-yellow) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-yellow) motion-reduce:transition-none"
    >
      {label}
    </Link>
  );
}
