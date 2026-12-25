import { PARTNER_SHARE, INDEXIA_SHARE } from "./franchiseData";
import { formatINR } from "../../utils/formatters";

interface ShareSplitProps {
  partner?: number;
  indexia?: number;
  partnerAmount?: number;
  indexiaAmount?: number;
  compact?: boolean;
  className?: string;
}

export const ShareSplitBar = ({
  partner = PARTNER_SHARE,
  indexia = INDEXIA_SHARE,
  partnerAmount,
  indexiaAmount,
  compact = false,
  className = "",
}: ShareSplitProps) => {
  const total = partner + indexia || 1;
  const sharePercent = (value: number) => Math.round((value / total) * 100);
  const rows = [
    { key: "partner", label: "Franchise Partner", value: partner, amount: partnerAmount, color: "var(--brand-teal)" },
    { key: "indexia", label: "Indexia Finance", value: indexia, amount: indexiaAmount, color: "var(--brand-navy)" },
  ];

  return (
    <div className={className}>
      <div
        className="flex h-6 w-full overflow-hidden rounded-full bg-slate-100 sm:h-5"
        role="img"
        aria-label={`Payout split: franchise partner ${sharePercent(partner)} percent, Indexia Finance ${sharePercent(indexia)} percent`}
      >
        {rows.map((r) => (
          <div
            key={r.key}
            className="flex h-full items-center justify-center overflow-hidden whitespace-nowrap text-[11px] font-extrabold tracking-wide text-white transition-all duration-500 sm:text-[10.5px]"
            style={{ width: `${(r.value / total) * 100}%`, background: r.color }}
          >
            {sharePercent(r.value)}%
          </div>
        ))}
      </div>

      {!compact && (
        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:mt-4 sm:grid-cols-2 sm:gap-3">
          {rows.map((r) => (
            <div
              key={r.key}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 sm:block sm:px-4 sm:py-3"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: r.color }} />
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">{r.label}</span>
              </div>
              <p className="shrink-0 text-lg font-extrabold tracking-tight text-slate-900 tabular-nums sm:mt-1 sm:text-xl">
                {sharePercent(r.value)}%
                {r.amount !== undefined && (
                  <span className="ml-2 text-sm font-semibold text-slate-400">({formatINR(r.amount)})</span>
                )}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
