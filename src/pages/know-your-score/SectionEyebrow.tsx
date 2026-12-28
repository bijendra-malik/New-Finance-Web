import type { ReactNode } from "react";

/** Small Teal-dot label above each section heading. */
const SectionEyebrow = ({ children }: { children: ReactNode }) => (
  <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-(--brand-navy)">
    <span className="h-1.5 w-1.5 rounded-full bg-(--brand-teal)" aria-hidden="true" />
    {children}
  </p>
);

export default SectionEyebrow;
