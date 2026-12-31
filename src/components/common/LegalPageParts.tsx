import type { ReactNode } from "react";

export const LegalSection = ({ id, title, children }: { id?: string; title: string; children: ReactNode }) => (
  <section id={id} className="mt-8 scroll-mt-24 border-t border-slate-200 pt-5 sm:mt-10 sm:scroll-mt-28 sm:pt-6">
    <h3 className="mb-3 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">{title}</h3>
    <div className="space-y-3 wrap-break-word text-sm leading-6 text-gray-600 sm:leading-7 md:text-[15px]">{children}</div>
  </section>
);

export const LegalSubHeading = ({ children }: { children: ReactNode }) => (
  <h4 className="pt-2 text-base font-bold text-slate-800">{children}</h4>
);

export const LegalBullets = ({ items }: { items: readonly string[] }) => (
  <ul className="grid list-disc grid-cols-1 gap-x-8 gap-y-2.5 pl-5 md:grid-cols-2">
    {items.map((item, index) => {
      const spanFull = items.length % 2 === 1 && index === items.length - 1;
      return (
        <li key={index} className={`min-w-0 wrap-break-word${spanFull ? " md:col-span-2" : ""}`}>
          {item}
        </li>
      );
    })}
  </ul>
);

export const LegalInfoGroups = ({
  groups,
}: {
  groups: readonly { title: string; note?: string; items: readonly string[] }[];
}) => (
  <div className="mt-4 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
    {groups.map((group, groupIndex) => {
      const spanFull = groups.length % 2 === 1 && groupIndex === groups.length - 1;
      return (
        <div
          key={group.title}
          className={`min-w-0 wrap-break-word rounded-xl border p-3.5 sm:p-4 md:p-5${spanFull ? " md:col-span-2" : ""}`}
          style={{ borderColor: "rgba(6,106,156,0.12)", background: "rgba(6,106,156,0.035)" }}
        >
          <h4 className="text-[13px] font-extrabold text-slate-800 sm:text-[13.5px]">{group.title}</h4>
          {group.note && <p className="mt-1 text-[11.5px] leading-5 text-slate-500">{group.note}</p>}
          <ul className="mt-2 list-disc space-y-1 pl-4 text-[12.5px] leading-5 text-gray-600 sm:pl-5 sm:text-[13px] sm:leading-6">
            {group.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      );
    })}
  </div>
);

export const LegalLeadList = ({ points }: { points: readonly { lead: string; text: string }[] }) => (
  <ul className="grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">
    {points.map((point, index) => {
      const spanFull = points.length % 2 === 1 && index === points.length - 1;
      return (
        <li key={point.lead} className={`flex min-w-0 items-start gap-2${spanFull ? " md:col-span-2" : ""}`}>
          <span aria-hidden="true" className="flex h-6 shrink-0 items-center sm:h-7">
            <span className="h-1.5 w-1.5 rounded-full bg-(--brand-teal)" />
          </span>
          <span className="min-w-0 flex-1 wrap-break-word">
            <strong className="font-bold text-slate-800">{point.lead}</strong>{" "}
            {point.text}
          </span>
        </li>
      );
    })}
  </ul>
);

export const LegalGlanceCards = ({
  cards,
}: {
  cards: readonly { label: string; text: string; href: string; cta?: string }[];
}) => (
  <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
    {cards.map((card, cardIndex) => {
      const spanTablet = cards.length % 2 === 1 && cardIndex === cards.length - 1;
      return (
        <a
          key={card.label}
          href={card.href}
          className={`group flex min-w-0 flex-col rounded-2xl border p-4 transition hover:border-(--brand-teal) hover:bg-(--brand-teal-14)${spanTablet ? " sm:col-span-2 lg:col-span-1" : ""}`}
          style={{ borderColor: "rgba(6,106,156,0.14)" }}
        >
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-(--brand-navy)">
            {card.label}
          </p>
          <p className="mt-2 flex-1 wrap-break-word text-[13px] leading-6 text-gray-600">{card.text}</p>
          <span className="mt-3 inline-block text-[11.5px] font-bold text-(--brand-teal) group-hover:underline">
            {card.cta ?? "Read more"} →
          </span>
        </a>
      );
    })}
  </div>
);

export const LegalContactTable = ({ items }: { items: readonly (readonly [string, string])[] }) => (
  <dl className="mt-2 overflow-hidden rounded-2xl" style={{ border: "1px solid rgba(6,106,156,0.12)" }}>
    {items.map(([label, value]) => (
      <div
        key={label}
        className="grid grid-cols-1 gap-1 border-b border-slate-100 p-3.5 last:border-b-0 sm:grid-cols-[180px_1fr] sm:gap-4 sm:px-5 sm:py-3.5 md:grid-cols-[200px_1fr]"
      >
        <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-(--brand-navy)">{label}</dt>
        <dd className="min-w-0 wrap-break-word text-sm leading-6 text-gray-600">{value}</dd>
      </div>
    ))}
  </dl>
);
