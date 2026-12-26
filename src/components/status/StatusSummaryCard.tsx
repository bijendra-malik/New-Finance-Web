import type { ReactNode } from "react";
import type { StatusTone } from "./statusFormat";

interface StatusSummaryItem {
  label: string;
  value: ReactNode;
}

interface StatusSummaryCardProps {
  eyebrow: string;
  title: string;
  tone: StatusTone;
  items: StatusSummaryItem[];
  message?: string;
  children?: ReactNode;
}

const StatusSummaryCard = ({ eyebrow, title, tone, items, message, children }: StatusSummaryCardProps) => (
  <div className="rounded-2xl border border-(--brand-teal)/25 bg-(--brand-teal-14) p-4 sm:p-5">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500">{eyebrow}</p>
        <h3 className="mt-1 text-xl font-extrabold tracking-tight text-(--brand-navy)">{title}</h3>
      </div>
      <span className={`rounded-full px-3 py-1 text-xs font-bold ${tone.className}`}>{tone.label}</span>
    </div>

    <dl className="mt-4 grid gap-2.5 border-t border-slate-200/70 pt-4 text-sm sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="rounded-lg bg-white/80 px-3.5 py-2.5 ring-1 ring-slate-200/70">
          <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{item.label}</dt>
          <dd className="mt-0.5 font-semibold text-slate-800">{item.value}</dd>
        </div>
      ))}
    </dl>

    {message && <p className="mt-3 text-sm leading-6 text-slate-600">{message}</p>}

    {children}
  </div>
);

export default StatusSummaryCard;
