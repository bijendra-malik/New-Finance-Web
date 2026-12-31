import type { CreditReportDetails } from "./creditReportDetails";
import ReportAccountsSection from "./ReportAccountsSection";
import ReportDocumentsSection from "./ReportDocumentsSection";
import ReportEmploymentSection from "./ReportEmploymentSection";
import ReportEnquiriesSection from "./ReportEnquiriesSection";
import ReportFactorsSection from "./ReportFactorsSection";
import ReportPersonalSection from "./ReportPersonalSection";

interface CreditReportDetailsViewProps {
  details: CreditReportDetails;
  reportUrl?: string;
}

/** Full bureau report view: composed of one focused section per data group. */
const CreditReportDetailsView = ({ details, reportUrl }: CreditReportDetailsViewProps) => (
  <div className="space-y-4 px-5 pb-7 sm:px-7">
    <ReportDocumentsSection
      reportUrl={reportUrl}
      htmlUrl={details.htmlUrl}
      pdfLink={details.pdfLink}
    />
    <ReportPersonalSection details={details} />
    <ReportEmploymentSection details={details} />
    <ReportFactorsSection factors={details.factors} />
    <ReportAccountsSection accounts={details.tradeLines} />
    <ReportEnquiriesSection inquiries={details.inquiries} />
  </div>
);

export default CreditReportDetailsView;
