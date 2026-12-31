import { InfoRow, ReportSection } from "./ReportSection";
import { formatReportAmount, show } from "./reportDetailsUi";
import type { ReportSummaryGroup } from "./report/reportTypes";

interface ReportAccountSummarySectionProps {
  groups: readonly ReportSummaryGroup[];
}

/** Account counts and totals reported by the bureau (CRIF accounts summary). */
const ReportAccountSummarySection = ({ groups }: ReportAccountSummarySectionProps) => {
  if (groups.length === 0) return null;
  return (
    <ReportSection title="Account Summary">
      <div className="space-y-4">
        {groups.map((group) => (
          <div key={group.title} className="min-w-0">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">
              {group.title}
            </p>
            <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {group.fields.map((field) => (
                <InfoRow
                  key={field.label}
                  label={field.label}
                  value={field.kind === "amount" ? formatReportAmount(field.value) : show(field.value)}
                />
              ))}
            </dl>
          </div>
        ))}
      </div>
    </ReportSection>
  );
};

export default ReportAccountSummarySection;
