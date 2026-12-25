import { ShareSplitBar } from "./ShareSplit";
import { INDEXIA_SHARE, PARTNER_SHARE } from "./franchiseData";
import { formatINR } from "../../utils/formatters";

interface WorkedExampleProps {
  total: number;
}

const WorkedExample = ({ total }: WorkedExampleProps) => {
  const partnerAmount = (total * PARTNER_SHARE) / 100;
  const indexiaAmount = (total * INDEXIA_SHARE) / 100;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-col items-start gap-2 border-b border-slate-200 bg-(--surface-muted) px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <span className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-(--brand-navy) sm:text-[11px] sm:tracking-[0.14em]">
          If an eligible case pays out {formatINR(total)}
        </span>
        <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 ring-1 ring-slate-200 sm:py-1 sm:text-[10.5px]">
          Illustrative
        </span>
      </div>
      <div
        className="flex flex-1 flex-col justify-center gap-1 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4 sm:py-3.5"
        style={{ background: "var(--brand-teal-14)" }}
      >
        <span className="flex min-w-0 items-center gap-2 text-[13px] font-semibold text-slate-700 sm:text-[13.5px]">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: "var(--brand-teal)" }} />
          <span>Franchise Partner — {PARTNER_SHARE}%</span>
        </span>
        <span
          className="pl-4.5 text-[19px] font-extrabold tabular-nums sm:pl-0 sm:shrink-0 sm:whitespace-nowrap sm:text-xl"
          style={{ color: "var(--brand-teal-deep)" }}
        >
          {formatINR(partnerAmount)}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-1 border-t border-dashed border-slate-200 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4 sm:py-3.5">
        <span className="flex min-w-0 items-center gap-2 text-[13px] font-semibold text-slate-700 sm:text-[13.5px]">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: "var(--brand-navy)" }} />
          <span>Indexia Finance — {INDEXIA_SHARE}%</span>
        </span>
        <span
          className="pl-4.5 text-[19px] font-extrabold tabular-nums sm:pl-0 sm:shrink-0 sm:whitespace-nowrap sm:text-xl"
          style={{ color: "var(--brand-navy)" }}
        >
          {formatINR(indexiaAmount)}
        </span>
      </div>
    </div>
  );
};

interface PayoutShareVizProps {
  exampleTotal?: number;
  className?: string;
}

const PayoutShareViz = ({ exampleTotal = 100000, className = "" }: PayoutShareVizProps) => (
  <div className={className}>
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:items-stretch lg:gap-8">
      <section className="flex min-w-0 flex-col justify-between">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-(--brand-navy)">
            Who Gets What
          </span>
          <h3 className="mt-2 grid grid-cols-2 gap-3 text-slate-900 sm:flex sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4 sm:gap-y-1">
            <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5 sm:whitespace-nowrap">
              <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-slate-500 sm:text-[22px] sm:font-extrabold sm:normal-case sm:tracking-tight sm:text-slate-900 md:text-[26px]">
                Your share
              </span>
              <span
                className="text-[26px] font-extrabold leading-none tracking-tight tabular-nums sm:text-[22px] md:text-[26px] lg:text-[28px]"
                style={{ color: "var(--brand-teal-deep)" }}
              >
                {PARTNER_SHARE}%
              </span>
            </span>
            <span className="flex flex-col border-l border-slate-200 pl-3 text-left sm:flex-row sm:items-baseline sm:gap-1.5 sm:border-l-0 sm:pl-0 sm:whitespace-nowrap">
              <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-slate-500 sm:text-[22px] sm:font-extrabold sm:normal-case sm:tracking-tight sm:text-slate-900 md:text-[26px]">
                Indexia share
              </span>
              <span
                className="text-[26px] font-extrabold leading-none tracking-tight tabular-nums sm:text-[22px] md:text-[26px] lg:text-[28px]"
                style={{ color: "var(--brand-navy)" }}
              >
                {INDEXIA_SHARE}%
              </span>
            </span>
          </h3>
        </div>
        <ShareSplitBar className="mt-4 sm:mt-5" />
      </section>

      <section className="flex min-w-0 flex-col border-t border-slate-200 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        <WorkedExample total={exampleTotal} />
      </section>
    </div>
    <p className="mt-4 text-[11.5px] leading-relaxed text-slate-500 sm:mt-5 sm:text-xs">
      Illustrative example only. Actual payouts vary by lender, product, loan amount, customer profile and
      applicable terms.
    </p>
  </div>
);

export { WorkedExample };
export default PayoutShareViz;
