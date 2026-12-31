import { formatINR } from "../../utils/formatters";

export const dash = "—";

export const show = (value: string): string => (value && value.trim() ? value.trim() : dash);

export const formatReportDate = (value: string): string => {
  if (!value) return dash;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export const formatReportAmount = (value: string): string => {
  if (!value) return dash;
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric < 0) return dash;
  return formatINR(numeric);
};
