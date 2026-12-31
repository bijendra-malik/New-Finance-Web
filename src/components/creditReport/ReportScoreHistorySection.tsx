import { ReportSection } from "./ReportSection";
import { formatReportDate, show } from "./reportDetailsUi";
import type { ReportScorePoint } from "./report/reportTypes";

interface ReportScoreHistorySectionProps {
  points: readonly ReportScorePoint[];
}

/** Past score values reported by the bureau. */
const ReportScoreHistorySection = ({ points }: ReportScoreHistorySectionProps) => {
  if (points.length === 0) return null;
  return (
    <ReportSection title="Score History">
      <ul className="flex flex-wrap gap-1.5 sm:gap-2">
        {points.map((point) => (
          <li
            key={`${point.date}-${point.value}`}
            className="min-w-24 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-center"
          >
            <p className="text-[10px] font-bold text-slate-500">{formatReportDate(point.date)}</p>
            <p className="mt-0.5 text-sm font-extrabold text-slate-800">{show(point.value)}</p>
          </li>
        ))}
      </ul>
    </ReportSection>
  );
};

export default ReportScoreHistorySection;
