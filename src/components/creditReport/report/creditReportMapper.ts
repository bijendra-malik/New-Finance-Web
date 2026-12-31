import type { CreditReportDetails } from "./reportTypes";
import { mapCibilReport } from "./cibilReportMapper";
import { isCrifReport, mapCrifReport } from "./crifReportMapper";

export type {
  CreditReportDetails,
  ReportAddress,
  ReportFactor,
  ReportInquiry,
  ReportPaymentMonth,
  ReportScorePoint,
  ReportSummaryGroup,
  ReportTradeLine,
} from "./reportTypes";

export const extractCreditReportDetails = (reportData: unknown): CreditReportDetails | null => {
  if (reportData === null || typeof reportData !== "object") return null;
  if (isCrifReport(reportData)) return mapCrifReport(reportData);
  return mapCibilReport(reportData);
};
