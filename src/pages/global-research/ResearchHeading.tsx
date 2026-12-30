import type { ReactNode } from "react";

const ResearchHeading = ({ id, children }: { id: string; children: ReactNode }) => (
  <div>
    <span aria-hidden="true" className="mb-3 block h-1 w-10 rounded-full bg-(--brand-teal)" />
    <h2
      id={id}
      className="wrap-break-word text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl md:text-3xl"
    >
      {children}
    </h2>
  </div>
);

export default ResearchHeading;
