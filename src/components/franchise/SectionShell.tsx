import type { ReactNode } from "react";
import { cx } from "../ui/cx";

interface SectionShellProps {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: "white" | "tint" | "navy";
  split?: boolean;
  headerExtra?: ReactNode;
  children: ReactNode;
}

const TONES = {
  white: "bg-white",
  tint: "",
  navy: "text-white",
} as const;

const TINT_STYLE = { background: "linear-gradient(180deg,#f8fbfd 0%,#eef6fa 100%)" } as const;
const NAVY_STYLE = { background: "linear-gradient(115deg,#0e1e3c 0%,#1b6ca8 100%)" } as const;

const SectionShell = ({
  id,
  eyebrow,
  title,
  subtitle,
  tone = "white",
  split = false,
  headerExtra,
  children,
}: SectionShellProps) => {
  const onNavy = tone === "navy";

  const header = (
    <header
      className="[@media(min-width:1024px)_and_(min-height:560px)]:sticky [@media(min-width:1024px)_and_(min-height:560px)]:top-[calc(var(--header-h)+var(--subnav-h)+1.5rem)]"
    >
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className={cx("h-1.5 w-1.5 rounded-full", onNavy ? "bg-(--brand-yellow)" : "bg-(--brand-teal)")}
        />
        <span
          className={cx(
            "text-[11px] font-extrabold uppercase tracking-[0.2em]",
            onNavy ? "text-(--brand-yellow)" : "text-(--brand-navy)",
          )}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={cx(
          "mt-3 text-[26px] font-extrabold leading-[1.14] tracking-tight md:text-[34px]",
          onNavy ? "text-white" : "text-slate-900",
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cx(
            "mt-3.5 text-[15px] leading-relaxed",
            onNavy ? "text-white/75" : "text-slate-600",
          )}
        >
          {subtitle}
        </p>
      )}

      {headerExtra && <div className="mt-7">{headerExtra}</div>}
    </header>
  );

  return (
    <section
      id={id}
      className={cx("franchise-anchor relative w-full px-6 py-10 md:px-8", TONES[tone])}
      style={tone === "tint" ? TINT_STYLE : onNavy ? NAVY_STYLE : undefined}
    >
      {tone === "tint" && (
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: "var(--brand-navy-14)" }} />
      )}

      <div className="relative mx-auto max-w-7xl">
        {split ? (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-14">
            {header}
            <div className="min-w-0">{children}</div>
          </div>
        ) : (
          <>
            <div className="mb-9">{header}</div>
            {children}
          </>
        )}
      </div>
    </section>
  );
};

export default SectionShell;
