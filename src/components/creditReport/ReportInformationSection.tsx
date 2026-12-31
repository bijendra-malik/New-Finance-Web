import { InfoRow, ReportSection } from "./ReportSection";
import { formatReportDate, show } from "./reportDetailsUi";

interface ReportInformationSectionProps {
  reportId?: string;
  batchId?: string;
  reportStatus?: string;
  requestedOn?: string;
  issuedOn?: string;
  reportExpiresOn?: string;
  populationRank?: string;
  transactionId?: string;
}

/** Report identifiers and dates from the bureau header. */
const ReportInformationSection = ({
  reportId,
  batchId,
  reportStatus,
  requestedOn,
  issuedOn,
  reportExpiresOn,
  populationRank,
  transactionId,
}: ReportInformationSectionProps) => {
  const fields: { label: string; value: string }[] = [];
  if (reportId) fields.push({ label: "Report ID", value: reportId });
  if (batchId) fields.push({ label: "Batch ID", value: batchId });
  if (reportStatus) fields.push({ label: "Status", value: reportStatus });
  if (populationRank) fields.push({ label: "Population rank", value: populationRank });
  if (requestedOn) fields.push({ label: "Requested on", value: formatReportDate(requestedOn) });
  if (issuedOn) fields.push({ label: "Issued on", value: formatReportDate(issuedOn) });
  if (reportExpiresOn) fields.push({ label: "Expires on", value: formatReportDate(reportExpiresOn) });
  if (transactionId) fields.push({ label: "Transaction ID", value: transactionId });
  if (fields.length === 0) return null;

  return (
    <ReportSection title="Report Information">
      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {fields.map((field) => (
          <InfoRow key={field.label} label={field.label} value={show(field.value)} />
        ))}
      </dl>
    </ReportSection>
  );
};

export default ReportInformationSection;
