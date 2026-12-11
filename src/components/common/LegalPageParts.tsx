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

export const LegalInfoGroups = ({
  groups,
}: {
  groups: readonly { title: string; note?: string; items: readonly string[] }[];
}) => (
  <div className="mt-4 grid gap-3 md:grid-cols-2">
    {groups.map((group) => (
      <div
        key={group.title}
        className="rounded-xl border p-4"
        style={{ borderColor: "rgba(6,106,156,0.12)", background: "rgba(6,106,156,0.035)" }}
      >
        <h4 className="text-[13.5px] font-extrabold text-slate-800">{group.title}</h4>
        {group.note && <p className="mt-1 text-[11.5px] leading-5 text-slate-500">{group.note}</p>}
        <ul className="mt-2 list-disc space-y-1 pl-4 text-[12.5px] leading-5 text-gray-600">
          {group.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export const LegalLeadList = ({ points }: { points: readonly { lead: string; text: string }[] }) => (
  <ul className="space-y-2.5">
    {points.map((point) => (
      <li key={point.lead} className="flex items-start gap-2">
        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--brand-teal)" />
        <span>
          <strong className="font-bold text-slate-800">{point.lead}</strong>{" "}
          {point.text}
        </span>
      </li>
    ))}
  </ul>
);

export const LegalGlanceCards = ({
  cards,
}: {
  cards: readonly { label: string; text: string; href: string; cta?: string }[];
}) => (
  <div className="mt-8 grid gap-3 sm:grid-cols-3">
    {cards.map((card) => (
      <a
        key={card.label}
        href={card.href}
        className="group rounded-2xl border p-4 transition hover:border-(--brand-teal) hover:bg-(--brand-teal-14)"
        style={{ borderColor: "rgba(6,106,156,0.14)" }}
      >
        <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-(--brand-navy)">
          {card.label}
        </p>
        <p className="mt-2 text-[13px] leading-6 text-gray-600">{card.text}</p>
        <span className="mt-3 inline-block text-[11.5px] font-bold text-(--brand-teal) group-hover:underline">
          {card.cta ?? "Read more"} →
        </span>
      </a>
    ))}
  </div>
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
