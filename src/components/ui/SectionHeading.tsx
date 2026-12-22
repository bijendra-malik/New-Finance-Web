import type { ReactNode } from "react";

/** Section title with a compact brand accent bar. */
const SectionHeading = ({ children }: { children: ReactNode }) => (
  <div className="mb-5 flex items-stretch gap-3">
    <span
      aria-hidden="true"
      className="w-1.5 shrink-0 self-stretch rounded-full"
      style={{
        background: "linear-gradient(180deg, var(--brand-teal), var(--brand-navy))",
      }}
    />
    <h2 className="text-xl font-extrabold leading-snug tracking-tight text-(--text-strong) md:text-2xl">
      {children}
    </h2>
  </div>
);

export default SectionHeading;
