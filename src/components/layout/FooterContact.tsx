import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

const ROW =
  "group flex w-fit max-w-full items-center gap-3 no-underline transition-transform duration-200 ease-out hover:translate-x-0.5 has-[a:hover]:translate-x-0.5 motion-reduce:transition-none motion-reduce:hover:translate-x-0 motion-reduce:has-[a:hover]:translate-x-0";

const ICON =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--brand-teal)/90 text-white ring-1 ring-white/15 transition-all duration-200 ease-out group-hover:scale-105 group-hover:bg-(--brand-yellow) group-hover:text-(--brand-navy-deep) group-hover:ring-(--brand-yellow)/50 group-hover:shadow-[0_0_0_4px_var(--brand-teal-20)] group-has-[a:hover]:scale-105 group-has-[a:hover]:bg-(--brand-yellow) group-has-[a:hover]:text-(--brand-navy-deep) group-has-[a:hover]:ring-(--brand-yellow)/50 group-has-[a:hover]:shadow-[0_0_0_4px_var(--brand-teal-20)] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-has-[a:hover]:scale-100";

const TEXT =
  "min-w-0 text-sm leading-relaxed text-white/75 transition-colors duration-200 ease-out group-hover:text-(--brand-yellow) group-has-[a:hover]:text-(--brand-yellow) motion-reduce:transition-none";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-yellow)";

type ContactRowProps = {
  icon: LucideIcon;
  label: string;
  href?: string;
  external?: boolean;
  children: ReactNode;
};

const FooterContactRow = ({ icon: Icon, label, href, external, children }: ContactRowProps) => {
  const content = (
    <>
      <span aria-hidden="true" className={ICON}>
        <Icon aria-hidden="true" className="h-4 w-4" />
        <span className="sr-only">{label}</span>
      </span>
      <span className={TEXT}>{children}</span>
    </>
  );

  return href ? (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`${ROW} ${FOCUS}`}
    >
      {content}
    </a>
  ) : (
    <div className={ROW}>{content}</div>
  );
};

export default FooterContactRow;
