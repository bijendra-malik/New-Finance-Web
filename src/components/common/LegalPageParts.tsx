import type { ReactNode } from "react";

export const LegalSection = ({ id, title, children }: { id?: string; title: string; children: ReactNode }) => (
  <section id={id} className="mt-10 scroll-mt-28 border-t border-slate-200 pt-6">
    <h3 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900">{title}</h3>
    <div className="space-y-3 text-sm leading-7 text-gray-600 md:text-[15px]">{children}</div>
  </section>
);

export const LegalSubHeading = ({ children }: { children: ReactNode }) => (
  <h4 className="pt-2 text-base font-bold text-slate-800">{children}</h4>
);

export const LegalBullets = ({ items }: { items: readonly string[] }) => (
  <ul className="list-disc space-y-1.5 pl-5">
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
);

export const LegalContactTable = ({ items }: { items: readonly (readonly [string, string])[] }) => (
  <dl className="mt-2 overflow-hidden rounded-2xl" style={{ border: "1px solid rgba(6,106,156,0.12)" }}>
    {items.map(([label, value]) => (
      <div
        key={label}
        className="grid grid-cols-1 gap-0.5 border-b border-slate-100 px-5 py-3 last:border-b-0 sm:grid-cols-[200px_1fr] sm:gap-4"
      >
        <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-(--brand-navy)">{label}</dt>
        <dd className="text-sm text-gray-600">{value}</dd>
      </div>
    ))}
  </dl>
);
