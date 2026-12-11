import { formatMoney } from "../../utils/formatters";

export const formatInr = (amount?: number | null): string | undefined =>
  formatMoney(amount, { maximumFractionDigits: 0 });

export interface StatusTone {
  label: string;
  className: string;
}

const TONES = {
  positive: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  negative: "bg-red-50 text-red-700 ring-1 ring-red-200",
  waiting: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  neutral: "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
} as const;

export const statusTone = (raw?: string | null): StatusTone => {
  const label = raw?.trim() || "Status unavailable";
  const key = label.toLowerCase();

  if (/(approv|active|verif|disburs|sanction|complete|success|paid|issued)/.test(key)) {
    return { label, className: TONES.positive };
  }
  if (/(reject|declin|fail|cancel|suspend|expired|closed)/.test(key)) {
    return { label, className: TONES.negative };
  }
  if (/(pending|review|process|progress|submitted|await|hold|applied)/.test(key)) {
    return { label, className: TONES.waiting };
  }
  return { label, className: TONES.neutral };
};

export interface StatusPalette {
  bg: string;
  border: string;
  text: string;
  dot: string;
}

/** Inline colour palette for the franchise status pill. */
export const statusPalette = (status?: string): StatusPalette => {
  const normalized = (status ?? "").trim().toLowerCase().replace(/[_-]+/g, " ");

  if (/disburs|sanction|approv|complete|closed|active|success/.test(normalized)) {
    return { bg: "#e9f7f2", border: "#bde6d8", text: "#0f766e", dot: "#26ae90" };
  }
  if (/reject|declin|cancel|fail|expired/.test(normalized)) {
    return { bg: "#fef2f2", border: "#f5c6c6", text: "#b3261e", dot: "#ef4444" };
  }
  if (/pending|submit|review|process|progress|new|hold|await/.test(normalized)) {
    return { bg: "#fff8e6", border: "#f2e2b6", text: "#8a5a00", dot: "#e0a800" };
  }
  return { bg: "var(--brand-navy-14)", border: "var(--brand-navy-22)", text: "var(--brand-navy)", dot: "var(--brand-navy)" };
};

export const titleCase = (value?: string | null): string => {
  if (!value) return "";
  return value
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
};
