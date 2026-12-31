import type { CreditReportDetails } from "./report/reportTypes";
import ReportAccountSummarySection from "./ReportAccountSummarySection";
import ReportAccountsSection from "./ReportAccountsSection";
import ReportDocumentsSection from "./ReportDocumentsSection";
import ReportEmploymentSection from "./ReportEmploymentSection";
import ReportEnquiriesSection from "./ReportEnquiriesSection";
import ReportFactorsSection from "./ReportFactorsSection";
import ReportInformationSection from "./ReportInformationSection";
import ReportScoreHistorySection from "./ReportScoreHistorySection";

interface CreditReportDetailsViewProps {
  details: CreditReportDetails;
  reportUrl?: string;
}

const CreditReportDetailsView = ({ details, reportUrl }: CreditReportDetailsViewProps) => (
  <div className="space-y-4">
    <ReportEmploymentSection details={details} />
    <ReportScoreHistorySection points={details.scoreHistory ?? []} />
    <ReportFactorsSection factors={details.factors} />
    <ReportAccountSummarySection groups={details.accountSummary ?? []} />
    <ReportAccountsSection accounts={details.tradeLines} />
    <ReportEnquiriesSection inquiries={details.inquiries} generatedAt={details.generatedAt} />
    <ReportInformationSection
      reportId={details.reportId}
      batchId={details.batchId}
      reportStatus={details.reportStatus}
      requestedOn={details.requestedOn}
      issuedOn={details.issuedOn}
      reportExpiresOn={details.reportExpiresOn}
      populationRank={details.populationRank}
      transactionId={details.transactionId}
    />
    <ReportDocumentsSection
      reportUrl={reportUrl}
      htmlUrl={details.htmlUrl}
      pdfLink={details.pdfLink}
    />
  </div>
);

export default CreditReportDetailsView;
