import type { CreditReportDetails } from "./creditReportDetails";
import ReportAccountsSection from "./ReportAccountsSection";
import ReportDocumentsSection from "./ReportDocumentsSection";
import ReportEmploymentSection from "./ReportEmploymentSection";
import ReportEnquiriesSection from "./ReportEnquiriesSection";
import ReportFactorsSection from "./ReportFactorsSection";

interface CreditReportDetailsViewProps {
  details: CreditReportDetails;
  reportUrl?: string;
}

const CreditReportDetailsView = ({ details, reportUrl }: CreditReportDetailsViewProps) => (
  <div className="space-y-4">
    <ReportEmploymentSection details={details} />
    <ReportFactorsSection factors={details.factors} />
    <ReportAccountsSection accounts={details.tradeLines} />
    <ReportEnquiriesSection inquiries={details.inquiries} generatedAt={details.generatedAt} />
    <ReportDocumentsSection
      reportUrl={reportUrl}
      htmlUrl={details.htmlUrl}
      pdfLink={details.pdfLink}
    />
  </div>
);

export default CreditReportDetailsView;
