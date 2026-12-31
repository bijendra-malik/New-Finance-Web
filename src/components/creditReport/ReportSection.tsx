import type { ReactNode } from "react";

interface ReportSectionProps {
  title: string;
  children: ReactNode;
}

export const ReportSection = ({ title, children }: ReportSectionProps) => (
  <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
    <h3 className="wrap-break-word text-sm font-extrabold tracking-tight text-slate-900">{title}</h3>
    <div className="mt-4">{children}</div>
  </section>
);

interface InfoRowProps {
  label: string;
  value: ReactNode;
}

export const InfoRow = ({ label, value }: InfoRowProps) => (
  <div className="min-w-0 rounded-xl border border-slate-100 bg-slate-50/70 px-2.5 py-2 sm:px-3.5 sm:py-2.5">
    <p className="wrap-break-word text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
    <p className="mt-1 wrap-break-word text-[13px] font-bold leading-snug text-slate-800">{value}</p>
  </div>
);
