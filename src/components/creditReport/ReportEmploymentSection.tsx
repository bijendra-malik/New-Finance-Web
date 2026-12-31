import { Briefcase } from "lucide-react";
import { InfoRow, ReportSection } from "./ReportSection";
import { formatReportDate, show } from "./reportDetailsUi";
import type { CreditReportDetails } from "./creditReportDetails";

interface ReportEmploymentSectionProps {
  details: CreditReportDetails;
}

/** Occupation and employer details from the bureau report. */
const ReportEmploymentSection = ({ details }: ReportEmploymentSectionProps) => (
  <ReportSection title="Employment">
    <div className="grid gap-2.5 sm:grid-cols-3">
      <InfoRow
        label="Occupation"
        value={
          <span className="inline-flex min-w-0 flex-wrap items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            {show(details.occupation)}
            {details.occupationCode && (
              <span className="ml-0.5 font-mono text-[11px] font-semibold text-slate-500">
                ({details.occupationCode})
              </span>
            )}
          </span>
        }
      />
      <InfoRow label="Employer" value={show(details.employerName)} />
      <InfoRow label="Reported on" value={formatReportDate(details.employmentReportedDate)} />
    </div>
  </ReportSection>
);

export default ReportEmploymentSection;
