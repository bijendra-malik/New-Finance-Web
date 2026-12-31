import { formatINR } from "../../utils/formatters";

export const dash = "—";

export const show = (value: string): string => (value && value.trim() ? value.trim() : dash);

export const parseReportDate = (value: string): Date | null => {
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})(?:[+T ]|$)/.exec(value);
  if (dateOnly) {
    return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]));
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

export const formatReportDate = (value: string): string => {
  if (!value) return dash;
  const parsed = parseReportDate(value);
  if (!parsed) return value;
  return parsed.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export const formatReportMonth = (value: string): string => {
  if (!value) return dash;
  const parsed = parseReportDate(value);
  if (!parsed) return value;
  return parsed.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
};

export const formatReportAmount = (value: string): string => {
  if (!value) return dash;
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric < 0) return dash;
  return formatINR(numeric);
};
