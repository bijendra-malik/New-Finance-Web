import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  Banknote,
  Calculator,
  Clock,
  FileCheck2,
  FileText,
  Gauge,
  GraduationCap,
  Home,
  Layers,
  Package,
  Percent,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { ActionCardBody, IconBadge, actionCardClass } from "./sectionPrimitives";
import type { SectionBlock } from "./sectionTypes";

type TableData = Extract<SectionBlock, { table: unknown }>["table"];
type ToolCardData = Extract<SectionBlock, { toolCards: unknown }>["toolCards"];
type FormulaData = Extract<SectionBlock, { formula: unknown }>["formula"];
type StatCardsData = Extract<SectionBlock, { statCards: unknown }>["statCards"];
type DocCalloutData = Extract<SectionBlock, { docCallout: unknown }>["docCallout"];

const STAT_ICONS = [Wallet, Banknote, Percent, Clock];

const formulaVarIcon = (symbol: string): LucideIcon => {
  const key = symbol.toLowerCase();
  if (/fee|tuition|course/.test(key)) return GraduationCap;
  if (/living|hostel|home/.test(key)) return Home;
  if (/other|misc/.test(key)) return Layers;
  if (/grant|scholar|award/.test(key)) return Award;
  if (/stock|inventory/.test(key)) return Package;
  if (/receiv|invoice|debtor/.test(key)) return FileText;
  if (/margin|rate|interest|percent/.test(key)) return Percent;
  if (/utili|used|amount/.test(key)) return Wallet;
  if (/day|period|tenure/.test(key)) return Clock;
  return Calculator;
};

export const renderTableBlock = ({ headers, rows }: TableData): ReactNode => (
  <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)]">
    <div
      role="region"
      aria-label={`${headers.join(" and ")} table`}
      tabIndex={0}
      className="overflow-x-auto overscroll-x-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-navy)"
    >
      <table className="w-full min-w-xl border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/90">
            {headers.map((heading) => (
              <th
                key={heading}
                scope="col"
                className="px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 first:pl-5 last:pr-5 md:px-5"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200/70">
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={`transition-colors hover:bg-sky-50/50 ${rowIndex % 2 === 1 ? "bg-slate-50/40" : "bg-white"}`}
            >
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th
                    key={cellIndex}
                    scope="row"
                    className="whitespace-nowrap px-4 py-4 align-top text-[13px] font-semibold text-(--brand-navy) first:pl-5 md:px-5"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={cellIndex}
                    className="px-4 py-4 align-top text-[13.5px] leading-relaxed text-slate-600 last:pr-5 md:px-5"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l from-white via-white/70 to-transparent md:hidden"
    />
  </div>
);

export const renderToolCardsBlock = (toolCards: ToolCardData, wide: boolean): ReactNode => (
  <div
    className={`grid gap-4 md:grid-cols-2 ${
      wide && toolCards.length > 1 ? "lg:grid-cols-1 xl:grid-cols-2" : "lg:grid-cols-1"
    }`}
  >
    {toolCards.map((card) => {
      const Icon = card.icon === "eligibility" ? Gauge : Calculator;

      return (
        <Link key={card.to} to={card.to} className={actionCardClass}>
          <ActionCardBody
            icon={Icon}
            title={card.title}
            description={card.description}
            label="Open tool"
          />
        </Link>
      );
    })}
  </div>
);

export const renderFormulaBlock = ({ label, expr, vars }: FormulaData): ReactNode => (
  <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)]">
    <div className="flex items-center gap-3 border-b border-slate-200/70 bg-slate-50/70 px-4 py-3 sm:px-5">
      <IconBadge icon={Calculator} size="sm" />
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{label}</p>
    </div>
    <div className="px-4 py-4 sm:px-5">
      <div className="rounded-xl border border-(--brand-navy)/15 bg-white px-4 py-3 shadow-[0_8px_20px_-18px_rgba(6,43,70,0.5)]">
        <code className="wrap-break-word font-mono text-sm font-semibold leading-relaxed text-(--brand-navy) md:text-[15px]">
          {expr}
        </code>
      </div>
      {vars && vars.length > 0 ? (
        <dl className="mt-4 flex flex-wrap gap-2.5">
          {vars.map(([symbol, meaning]) => {
            const VarIcon = formulaVarIcon(symbol);
            return (
              <div
                key={symbol}
                className="flex min-w-48 flex-1 items-center gap-2.5 rounded-xl border border-slate-200/70 bg-slate-50/60 px-3 py-2.5"
              >
                <dt
                  title={symbol}
                  className="grid size-7 shrink-0 place-items-center rounded-lg bg-(--brand-teal)/12 text-(--brand-teal-deep)"
                >
                  <VarIcon size={15} strokeWidth={2.1} aria-hidden="true" />
                  <span className="sr-only">{symbol}</span>
                </dt>
                <dd className="min-w-0 text-xs leading-snug text-slate-600">{meaning}</dd>
              </div>
            );
          })}
        </dl>
      ) : null}
    </div>
  </div>
);

export const renderStatCardsBlock = ({ title, items, note }: StatCardsData): ReactNode => (
  <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_14px_34px_-28px_rgba(6,43,70,0.45)] sm:p-5">
    <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
      <TrendingUp size={16} strokeWidth={2.2} className="shrink-0 text-(--brand-teal)" aria-hidden="true" />
      {title}
    </p>
    <div className="mt-4 flex flex-wrap justify-center gap-3">
      {items.map((item, statIndex) => {
        const Icon = STAT_ICONS[statIndex % STAT_ICONS.length];
        return (
          <div key={item.label} className="w-full sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)]">
            <div className="flex h-full flex-col justify-center rounded-xl border border-slate-200/70 bg-slate-50/70 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <span className="grid size-6 shrink-0 place-items-center rounded-md bg-(--brand-teal)/15 text-(--brand-teal-deep)">
                  <Icon size={14} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
              </div>
              <p className="mt-2 text-lg font-extrabold tracking-tight text-slate-900 md:text-xl">{item.value}</p>
            </div>
          </div>
        );
      })}
    </div>
    {note ? <p className="mt-3 text-xs leading-relaxed text-slate-500">{note}</p> : null}
  </div>
);

export const renderDocCalloutBlock = ({ text, covers, to, label }: DocCalloutData): ReactNode => (
  <div className="flex flex-col gap-4 rounded-2xl border border-(--brand-navy)/12 bg-sky-50/60 p-4 sm:p-5 md:flex-row md:items-center">
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-(--brand-navy)/10 text-(--brand-navy)">
      <FileCheck2 size={22} strokeWidth={1.9} aria-hidden="true" />
    </span>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-semibold leading-relaxed text-slate-800 md:text-[15px]">{text}</p>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">
        The full list covers {covers}.
      </p>
    </div>
    <Link
      to={to}
      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-(--brand-navy) px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--brand-navy-deep) hover:shadow-md active:translate-y-0 active:scale-[0.98] active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-navy) focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
    >
      <span className="capitalize">View {label}</span>
      <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
    </Link>
  </div>
);
