import { AlertTriangle } from "lucide-react";
import { ReportSection } from "./ReportSection";
import type { ReportFactor } from "./report/reportTypes";

interface ReportFactorsSectionProps {
  factors: readonly ReportFactor[];
}

/** Credit score factors reported by the bureau. */
const ReportFactorsSection = ({ factors }: ReportFactorsSectionProps) => {
  if (factors.length === 0) return null;
  return (
    <ReportSection title="Credit Score Factors">
      <ol className="space-y-2.5">
        {factors.map((factor, index) => (
          <li
            key={`${factor.title}-${index}`}
            className="rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-3"
          >
            <p className="flex items-start gap-2 text-[12px] font-extrabold text-slate-800">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
              <span className="min-w-0 wrap-break-word">{factor.title}</span>
            </p>
            {factor.detail && (
              <p className="mt-1.5 wrap-break-word text-[12.5px] leading-5 text-slate-600">{factor.detail}</p>
            )}
          </li>
        ))}
      </ol>
    </ReportSection>
  );
};

export default ReportFactorsSection;
