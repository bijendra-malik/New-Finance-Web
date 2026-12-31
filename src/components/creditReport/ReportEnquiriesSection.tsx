import { Landmark } from "lucide-react";
import { InfoRow, ReportSection } from "./ReportSection";
import { dash, formatReportAmount, formatReportDate, parseReportDate, show } from "./reportDetailsUi";
import type { ReportInquiry } from "./creditReportDetails";

interface ReportEnquiriesSectionProps {
  inquiries: readonly ReportInquiry[];
  generatedAt: string;
}

interface EnquirySummary {
  total: number;
  past30Days: string;
  past12Months: string;
  past24Months: string;
  recentDate: string;
}

const countOrDash = (count: number): string => (count > 0 ? String(count) : dash);

const summarizeEnquiries = (
  inquiries: readonly ReportInquiry[],
  generatedAt: string,
): EnquirySummary => {
  const reportDate = parseReportDate(generatedAt) ?? new Date();
  const startOfToday = new Date(reportDate.getFullYear(), reportDate.getMonth(), reportDate.getDate());
  const daysAgo = new Date(startOfToday);
  daysAgo.setDate(daysAgo.getDate() - 30);
  const monthsAgo = (months: number): Date =>
    new Date(startOfToday.getFullYear(), startOfToday.getMonth() - months, startOfToday.getDate());
  const past12Months = monthsAgo(12);
  const past24Months = monthsAgo(24);

  let recentDate = "";
  let recentTime = Number.NEGATIVE_INFINITY;
  let past30Count = 0;
  let past12Count = 0;
  let past24Count = 0;

  for (const inquiry of inquiries) {
    const parsed = parseReportDate(inquiry.date);
    if (!parsed) continue;
    const time = parsed.getTime();
    if (time >= daysAgo.getTime() && time <= startOfToday.getTime()) past30Count += 1;
    if (time >= past12Months.getTime() && time <= startOfToday.getTime()) past12Count += 1;
    if (time >= past24Months.getTime() && time <= startOfToday.getTime()) past24Count += 1;
    if (time > recentTime) {
      recentTime = time;
      recentDate = inquiry.date;
    }
  }

  return {
    total: inquiries.length,
    past30Days: countOrDash(past30Count),
    past12Months: countOrDash(past12Count),
    past24Months: countOrDash(past24Count),
    recentDate: recentDate ? formatReportDate(recentDate) : dash,
  };
};

const ReportEnquiriesSection = ({ inquiries, generatedAt }: ReportEnquiriesSectionProps) => {
  const summary = summarizeEnquiries(inquiries, generatedAt);

  return (
    <ReportSection title={`Credit Enquiries (${inquiries.length})`}>
      {inquiries.length === 0 ? (
        <p className="text-[13px] text-slate-500">No credit enquiries are listed in this report.</p>
      ) : (
        <>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">
            Enquiry Summary
          </p>
          <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            <InfoRow label="Total Enquiries" value={String(summary.total)} />
            <InfoRow label="Past 30 Days" value={summary.past30Days} />
            <InfoRow label="Past 12 Months" value={summary.past12Months} />
            <InfoRow label="Past 24 Months" value={summary.past24Months} />
            <InfoRow label="Recent Enquiry Date" value={summary.recentDate} />
          </dl>

          <p className="mt-4 text-[12px] text-slate-500">
            The purpose shows the value the bank gave when you applied for a credit facility.
          </p>

          <div className="mt-3 min-w-0 overflow-hidden rounded-2xl border border-slate-200">
            <div className="hidden border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-slate-600 md:grid md:grid-cols-[1.2fr_1fr_1.2fr_1fr] md:gap-3">
              <span>Member Name</span>
              <span>Enquiry Date</span>
              <span>Enquiry Purpose</span>
              <span className="text-right">Enquiry Amount</span>
            </div>

            <ul className="divide-y divide-slate-100">
              {inquiries.map((inquiry, index) => (
                <li
                  key={`${inquiry.subscriberName}-${inquiry.date}-${index}`}
                  className="grid grid-cols-1 gap-x-3 gap-y-2 px-3 py-3.5 sm:px-4 md:grid-cols-[1.2fr_1fr_1.2fr_1fr] md:items-center md:gap-3"
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 md:hidden">
                      Member Name
                    </span>
                    <span className="flex min-w-0 items-center gap-2 wrap-break-word text-[13px] font-extrabold text-slate-900">
                      <Landmark className="h-4 w-4 shrink-0 text-(--brand-navy)" aria-hidden="true" />
                      {show(inquiry.subscriberName)}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 md:hidden">
                      Enquiry Date
                    </span>
                    <span className="block text-[13px] font-semibold text-slate-700">
                      {formatReportDate(inquiry.date)}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 md:hidden">
                      Enquiry Purpose
                    </span>
                    <span className="block wrap-break-word text-[13px] font-semibold text-slate-700">
                      {inquiry.purpose || (inquiry.purposeCode ? `Purpose code ${inquiry.purposeCode}` : dash)}
                      {inquiry.purpose && inquiry.purposeCode && (
                        <span className="ml-1 font-mono text-[11px] font-semibold text-slate-500">
                          ({inquiry.purposeCode})
                        </span>
                      )}
                    </span>
                  </div>

                  <div className="min-w-0 md:text-right">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 md:hidden">
                      Enquiry Amount
                    </span>
                    <span className="block text-[13px] font-semibold text-slate-700">
                      {formatReportAmount(inquiry.amount)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </ReportSection>
  );
};

export default ReportEnquiriesSection;
