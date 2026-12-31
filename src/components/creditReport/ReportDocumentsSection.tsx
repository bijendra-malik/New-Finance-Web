import { Download, ExternalLink } from "lucide-react";
import { ReportSection } from "./ReportSection";

interface ReportDocumentsSectionProps {
  reportUrl?: string;
  htmlUrl: string;
  pdfLink: string;
}

/** Links to the bureau PDF, HTML report and report copy. */
const ReportDocumentsSection = ({ reportUrl, htmlUrl, pdfLink }: ReportDocumentsSectionProps) => {
  if (!reportUrl && !htmlUrl && !pdfLink) return null;
  return (
    <ReportSection title="Report Documents">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
        {reportUrl && (
          <a
            href={reportUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 w-full max-w-full items-center justify-center gap-1.5 rounded-xl bg-(--brand-navy) px-4 py-2 text-center text-xs font-bold text-white transition hover:brightness-110 sm:w-auto"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download bureau PDF report
          </a>
        )}
        {htmlUrl && (
          <a
            href={htmlUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 w-full max-w-full items-center justify-center gap-1.5 rounded-xl border border-(--brand-teal) bg-white px-4 py-2 text-center text-xs font-bold text-(--brand-navy) transition hover:bg-(--brand-teal-14) sm:w-auto"
          >
            Open HTML report
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
        {pdfLink && (
          <a
            href={pdfLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 w-full max-w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-center text-xs font-bold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
          >
            Download report copy
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </ReportSection>
  );
};

export default ReportDocumentsSection;
