import { Landmark, Search } from "lucide-react";
import { ReportSection } from "./ReportSection";
import { formatReportAmount, formatReportDate, show } from "./reportDetailsUi";
import type { ReportInquiry } from "./creditReportDetails";

interface ReportEnquiriesSectionProps {
  inquiries: readonly ReportInquiry[];
}

/** Credit enquiries made by lenders, as listed by the bureau. */
const ReportEnquiriesSection = ({ inquiries }: ReportEnquiriesSectionProps) => (
  <ReportSection title={`Credit Enquiries (${inquiries.length})`}>
    {inquiries.length === 0 ? (
      <p className="text-[13px] text-slate-500">No credit enquiries are listed in this report.</p>
    ) : (
      <ul className="space-y-2">
        {inquiries.map((inquiry, index) => (
          <li
            key={`${inquiry.subscriberName}-${inquiry.date}-${index}`}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
          >
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[13px] font-extrabold text-slate-800">
                <Landmark className="h-4 w-4 shrink-0 text-(--brand-navy)" aria-hidden="true" />
                {show(inquiry.subscriberName)}
              </p>
              <p className="mt-0.5 font-mono text-[10.5px] text-slate-500">
                {[
                  inquiry.controlNumber && `Control no. ${inquiry.controlNumber}`,
                  inquiry.inquiryType && `Purpose code ${inquiry.inquiryType}`,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <div className="flex items-center gap-3 text-[12px] font-bold text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <Search className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {formatReportDate(inquiry.date)}
              </span>
              <span>{formatReportAmount(inquiry.amount)}</span>
            </div>
          </li>
        ))}
      </ul>
    )}
  </ReportSection>
);

export default ReportEnquiriesSection;
